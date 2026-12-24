/* ============================================================
   Cloud Architecture — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "mental-model-cloud-shared-responsibility", file: "lessons/0001-mental-model-cloud-shared-responsibility.html", title: "The Mental Model of Cloud: Elasticity and Shared Responsibility", topic: "Cloud Foundations", anim: "Generic" },
  { n: 2, id: "virtual-private-clouds-subnets-routing", file: "lessons/0002-virtual-private-clouds-subnets-routing.html", title: "Virtual Private Clouds (VPC): Subnets, Gateways, and Route Tables", topic: "VPC Networking", anim: "Generic" },
  { n: 3, id: "compute-paradigms-vms-serverless-k8s", file: "lessons/0003-compute-paradigms-vms-serverless-k8s.html", title: "Compute Paradigms: Virtual Machines, Serverless, and Kubernetes", topic: "Compute Paradigms", anim: "Generic" },
  { n: 4, id: "cloud-storage-hierarchy-s3-ebs-efs", file: "lessons/0004-cloud-storage-hierarchy-s3-ebs-efs.html", title: "Cloud Storage Hierarchy: Object, Block, and File Storage", topic: "Storage Hierarchy", anim: "Generic" },
  { n: 5, id: "enterprise-iam-identity-federation", file: "lessons/0005-enterprise-iam-identity-federation.html", title: "IAM and Identity Federation at Enterprise Scale", topic: "Enterprise IAM", anim: "Generic" },
  { n: 6, id: "global-traffic-management-cdn-dns-alb", file: "lessons/0006-global-traffic-management-cdn-dns-alb.html", title: "Global Traffic Management: CDN, Anycast DNS, and Load Balancers", topic: "Global Traffic", anim: "Generic" },
  { n: 7, id: "disaster-recovery-rpo-rto-multi-region", file: "lessons/0007-disaster-recovery-rpo-rto-multi-region.html", title: "Disaster Recovery, Multi-Region Replication, and RPO/RTO", topic: "Disaster Recovery", anim: "Generic" },
  { n: 8, id: "architecting-highly-available-cloud", file: "lessons/0008-architecting-highly-available-cloud.html", title: "Architecting a Highly Available, Fault-Tolerant Cloud Infrastructure", topic: "Cloud Architecture", anim: "Generic" }
];

/* ============================================================
   Cloud Architecture — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "cloud-foundations", title: "Foundations & VPC",
    terms: [
      { term: "Shared Responsibility Model", def: "The split in which the provider secures the cloud itself and the customer secures what they put in it, such as data and access.", lesson: 1, tags: ["cloud","security"] },
      { term: "Virtual Private Cloud", def: "An isolated virtual network for your account, with an address range you choose.", lesson: 2, tags: ["networking","vpc"] },
      { term: "NAT Gateway", def: "A managed service that lets private resources start outbound connections while outside services cannot start connections to them.", lesson: 2, tags: ["networking","nat"] }
    ]
  },
  {
    id: "compute-storage", title: "Compute & Storage",
    terms: [
      { term: "Serverless function", def: "Code the provider runs when an event arrives, with no server for you to manage.", lesson: 3, tags: ["compute","serverless"] },
      { term: "Amazon S3", def: "An object storage service: data and metadata kept in buckets, each object found by its key.", lesson: 4, tags: ["storage","s3"] },
      { term: "Amazon EBS", def: "Block storage volumes attached to virtual machines; by default each lives in one availability zone.", lesson: 4, tags: ["storage","ebs"] }
    ]
  },
  {
    id: "iam-traffic", title: "IAM & Global Traffic",
    terms: [
      { term: "Service Control Policy", def: "An AWS Organizations guardrail that sets the maximum permissions in member accounts and grants nothing itself.", as: ["service control policies"], lesson: 5, tags: ["iam","governance"] },
      { term: "Content Delivery Network", def: "Edge locations that keep copies of content near visitors and fetch from the origin on a miss.", lesson: 6, tags: ["networking","cdn"] },
      { term: "Application Load Balancer", def: "A load balancer working at the HTTP level that routes requests to targets and checks their health.", lesson: 6, tags: ["networking","alb"] }
    ]
  },
  {
    id: "dr-resilience", title: "Disaster Recovery",
    terms: [
      { term: "RPO", def: "Recovery Point Objective: the maximum acceptable time since the last data recovery point.", lesson: 7, tags: ["dr","metrics"] },
      { term: "RTO", def: "Recovery Time Objective: the maximum acceptable delay between interruption of service and its restoration.", lesson: 7, tags: ["dr","metrics"] },
      { term: "Multi-AZ Deployment", def: "Running redundant parts in more than one availability zone of a region, so one zone failing does not stop the system.", as: ["zone"], lesson: 8, tags: ["architecture","resilience"] }
    ]
  }
];
