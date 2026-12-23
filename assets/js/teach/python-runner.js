/* ============================================================
   Concept Lab — Python runner for labs
   ------------------------------------------------------------
   Runs real Python (Pyodide) in a background worker, so a long
   or endless program never freezes the page.

     PythonRunner.run({ code, files, tests }, {
       onStatus: function (text) {},   // "Loading Python…"
       onOutput: function (text) {}    // printed text, as it comes
     }).then(function (r) {
       r.error    // the Python traceback, or a plain message
       r.results  // [{ ok, message }], one per test
     });
     PythonRunner.stop();

   widgets.js loads this file the first time someone presses Run.
   Pyodide (about 6 MB) then comes from the jsDelivr CDN and is
   cached by the browser. To update it, change VERSION and both
   fingerprints: openssl dgst -sha384 -binary FILE | base64
   ============================================================ */
(function (global) {
  "use strict";

  var VERSION = "314.0.8";
  var FINGERPRINTS = {
    "pyodide.mjs": "sha384-VR+eYp8LZKGhhQ7Nql3TONJIMizM0VRxz87k6V7IyuQHElicjy7ULmkOuB2LFR3b",
    "pyodide.asm.mjs": "sha384-zZV4ZBUhsbFzcmaHqwfipWI/BS8YH7Duesu1Rrtyx1HRqFAyz+Mt/HRiMtNyWdwU"
  };
  var TIME_LIMIT = 10; // seconds, not counting the time Python takes to load

  /* Runs one program. Output is sent straight away at first, then in batches,
     so an endless print loop cannot flood the page. */
  var DRIVER = [
    "import builtins, io, linecache, sys, time, traceback, types",
    "",
    "class _Out(io.TextIOBase):",
    "    LIMIT = 50_000",
    "    def __init__(self, send):",
    "        self.send, self.all, self.waiting = send, '', ''",
    "        self.sent, self.last = 0, 0",
    "    def writable(self):",
    "        return True",
    "    def write(self, text):",
    "        room = self.LIMIT - len(self.all)",
    "        if room > 0:",
    "            self.all += text[:room]",
    "            self.waiting += text[:room]",
    "            if len(text) >= room:",
    "                self.waiting += '\\n(output cut: too long)'",
    "            if self.sent < 200 or time.monotonic() - self.last > 0.1:",
    "                self.flush()",
    "        return len(text)",
    "    def flush(self):",
    "        if self.waiting:",
    "            self.send(self.waiting)",
    "            self.waiting, self.last = '', time.monotonic()",
    "            self.sent += 1",
    "",
    "def _no_input(prompt=''):",
    "    raise RuntimeError('input() does not work in this lab. Put the value in the code instead.')",
    "",
    "def _lab_run(source, files, tests, send):",
    "    for name, text in files.items():",
    "        with open(name, 'w') as f:",
    "            f.write(text)",
    "        sys.modules.pop(name.removesuffix('.py'), None)",
    "    linecache.cache['lab.py'] = (len(source), None, [line + '\\n' for line in source.split('\\n')], 'lab.py')",
    "    main = sys.modules['__main__'] = types.ModuleType('__main__')",
    "    builtins.input = _no_input",
    "    out = sys.stdout = sys.stderr = _Out(send)",
    "    try:",
    "        exec(compile(source, 'lab.py', 'exec'), main.__dict__)",
    "    except SystemExit:",
    "        pass",
    "    except BaseException as e:",
    "        tb = e.__traceback__.tb_next",
    "        return [''.join(traceback.format_exception(type(e), e, tb)), []]",
    "    finally:",
    "        out.flush()",
    "    main.output, main.source = out.all, source",
    "    results = []",
    "    for code, message in tests:",
    "        sys.stdout = io.StringIO()",
    "        try:",
    "            exec(code, main.__dict__)",
    "            results.append([True, message])",
    "        except AssertionError:",
    "            results.append([False, message])",
    "        except BaseException as e:",
    "            results.append([False, f'{message} ({type(e).__name__}: {e})'])",
    "    return ['', results]"
  ].join("\n");

  /* This function is turned into text and runs inside the worker. A page opened from
     disk may not use module workers or importScripts, so the two scripts are fetched,
     checked against their fingerprints and imported from memory. */
  function workerMain(base, fingerprints, driver) {
    self.importScripts = undefined;

    function load(file) {
      return fetch(base + file, { integrity: fingerprints[file] })
        .then(function (r) {
          if (!r.ok) throw new Error(file + " " + r.status);
          return r.text();
        })
        .then(function (text) {
          return import(URL.createObjectURL(new Blob([text], { type: "text/javascript" })));
        });
    }

    Promise.all([load("pyodide.mjs"), load("pyodide.asm.mjs")]).then(function (m) {
      return m[0].loadPyodide({ indexURL: base, createPyodideModule: m[1].default });
    }).then(function (py) {
      py.runPython(driver);
      var run = py.globals.get("_lab_run");
      self.onmessage = function (e) {
        var job = e.data;
        var send = function (text) { postMessage({ type: "out", text: text }); };
        try {
          var result = run(job.code, py.toPy(job.files), py.toPy(job.tests), send).toJs();
          postMessage({ type: "done", error: result[0], results: result[1] });
        } catch (err) {
          /* Python itself broke, for example from very deep recursion */
          postMessage({ type: "broken", error: String(err.message || err) });
        }
      };
      postMessage({ type: "ready" });
    }).catch(function (err) {
      postMessage({ type: "no-python", error: String(err) });
    });
  }

  var worker = null;
  var ready = false;
  var finish = null; // ends the run in progress

  function drop() {
    if (worker) worker.terminate();
    worker = null;
    ready = false;
  }

  function stop() {
    if (!finish) return;
    drop();
    finish({ error: "Stopped.", results: [] });
  }

  function run(job, on) {
    stop();
    return new Promise(function (resolve) {
      var timer = 0;

      finish = function (result) {
        clearTimeout(timer);
        finish = null;
        resolve(result);
      };

      function start() {
        on.onStatus("Running…");
        timer = setTimeout(function () {
          drop();
          finish({
            error: "Stopped after " + TIME_LIMIT + " seconds. Is there a loop that never ends?",
            results: []
          });
        }, TIME_LIMIT * 1000);
        worker.postMessage({
          code: job.code,
          files: job.files || {},
          tests: (job.tests || []).map(function (t) { return [t.code, t.message]; })
        });
      }

      if (!worker) {
        var src = "(" + workerMain + ")(" + [
          "https://cdn.jsdelivr.net/npm/pyodide@" + VERSION + "/", FINGERPRINTS, DRIVER
        ].map(function (x) { return JSON.stringify(x); }).join(",") + ")";
        var url = URL.createObjectURL(new Blob([src], { type: "text/javascript" }));
        worker = new Worker(url);
        URL.revokeObjectURL(url);
      }

      worker.onmessage = function (e) {
        var m = e.data;
        if (m.type === "ready") {
          ready = true;
          start();
        } else if (m.type === "out") {
          on.onOutput(m.text);
        } else if (m.type === "done") {
          finish({
            error: m.error,
            results: m.results.map(function (r) { return { ok: r[0], message: r[1] }; })
          });
        } else {
          drop();
          finish({
            error: m.type === "broken" ? "Python stopped working: " + m.error
              : "Python could not be loaded. The first run needs an internet connection. Check it and press Run again.",
            results: []
          });
        }
      };

      if (ready) start();
      else on.onStatus("Loading Python… the first time takes a few seconds.");
    });
  }

  global.PythonRunner = { run: run, stop: stop };
})(window);
