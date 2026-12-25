/* Courses that were merged or retired, so that old links and progress still count.
   After a change here, run node tools/build-moved.js. It writes the pages at the old addresses.

     "old-course-id": {
       title: "Old Course",       the name learners knew
       to: "new-course-id",       "" for a retired course: its pages lead to all courses
       lessons: {                 every old lesson file, and the lesson that replaces it
         "0001-old-name.html": "0004-new-name.html",
         "0002-old-name.html": ""  no single lesson replaces it: leads to the new course's map
       }
     }

   A merged course needs an id that no old course had. Progress is saved by course id,
   so with an old id, finished old lessons would count as finished new ones. */
window.MOVED = {
};
