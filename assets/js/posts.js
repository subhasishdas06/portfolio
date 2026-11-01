/* =========================================================
   BLOG POST INDEX  —  edit this file to add a new post
   ---------------------------------------------------------
   1. Duplicate  blog/post-template.html  -> blog/your-slug.html
   2. Add one entry below (newest first).
   status: "published" -> card links to blog/<slug>.html
           "upcoming"  -> card shows a "Coming soon" badge, not clickable
   Optional: cover: "assets/images/blog/my-cover.jpg"
   ========================================================= */
window.POSTS = [
  {
    title: "Welcome to my blog",
    slug: "welcome",
    date: "2026-11-01",
    category: "Announcements",
    readTime: "2 min read",
    excerpt: "Why I am starting this blog, what I plan to write about, and how it connects to my research and teaching.",
    status: "published"
  },
  {
    title: "UAV path planning, explained simply",
    slug: "uav-path-planning-explained",
    category: "Research Notes",
    excerpt: "A plain-language introduction to how an unmanned aerial system finds a safe, efficient route through a 3D environment.",
    status: "upcoming"
  },
  {
    title: "Why smooth paths matter: B-splines for UAV trajectories",
    slug: "bsplines-for-uav-trajectories",
    category: "Research Notes",
    excerpt: "Raw waypoints are rarely flyable. A short look at how spline smoothing turns a path into a trajectory.",
    status: "upcoming"
  },
  {
    title: "A simple IoT monitoring pipeline with Raspberry Pi Pico W and Firebase",
    slug: "pico-w-firebase-monitoring",
    category: "IoT & Embedded",
    excerpt: "From sensor reading to live dashboard — a practical walkthrough for students and makers.",
    status: "upcoming"
  },
  {
    title: "Teaching metaheuristics: lessons from the classroom",
    slug: "teaching-metaheuristics",
    category: "Teaching",
    excerpt: "What helps students grasp swarm intelligence and optimisation — and what does not.",
    status: "upcoming"
  }
];
