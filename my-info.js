// ============================================================
//  THIS IS THE ONLY FILE YOU NEED TO EDIT.
//  Change the words between the "quotes". Keep the quotes and commas.
//  Put your pictures in the "images" folder and write their path here.
//  To add another job, project, etc.: copy a whole { ... }, block.
//  To hide a section completely, empty its list, like:  projects: [],
// ============================================================
const MY_INFO = {

  // ---------- The basics ----------
  name: "Saroop Ahmad",
  greeting: "Hello, I'm Saroop Ahmad.",
  tagline: "A Computer science student who's always learning and always growing.",

  // ---------- Logo ----------
  initials: "SA",      // shown inside the hexagon logo
  logoImage: "",       // have your own logo? put it here: "images/logo.png"

  // ---------- Photos ----------
  homePhoto: "images/home-photo.png",    // square, about 500 x 500
  aboutPhoto: "images/about-photo.png",  // square, about 1000 x 1000

  // ---------- Links (leave as "" to hide one) ----------
  email: "you@example.com",   // contact form messages are addressed here
  github: "",                 // "https://github.com/yourusername"
  linkedin: "https://www.linkedin.com/in/saroopahmad/",               // "https://www.linkedin.com/in/yourname/"
  resume: "",                 // "resume.pdf" or a Google Drive share link

  // ---------- About page (one "quoted" paragraph per line) ----------
  about: [
    "I'm a Computer Science student at Wilfrid Laurier University in Waterloo, Ontario, graduating in August 2027.",
    "I got my start at CIBC, helping keep banking apps running, then moved over to building them. Since then I've also done some machine learning research at Laurier.",
    "I really enjoy learning, whether that's a new language, a new tool or just how something works. Lately I've been getting more into cybersecurity.",
  ],

  // ---------- Experience (3 looks best) ----------
  experience: [
    {
      title: "Machine Learning Research Assistant",
      company: "Wilfrid Laurier University",
      dates: "Jan. - Apr. 2026",
      image: "images/experience/e3.png",
      points: [
        "Led end-to-end ML workflows in Python across 2+ research projects, from preprocessing to modeling and evaluation.",
        "Optimized deep learning models in PyTorch and TensorFlow, improving error metrics by 15%+ on financial time-series data.",
        "Built 5+ predictive models with scikit-learn, NumPy, and Matplotlib visualizations, cutting analysis time by 30%.",
        "Debugged and refactored Python pipelines, resolving 150+ errors and environment conflicts for 100% reproducibility.",
      ],
    },
    {
      title: "Software Developer Co-op",
      company: "CIBC",
      dates: "Apr. 2024 - Dec. 2024",
      image: "images/experience/e1.png",
      points: [
        "Developed a full-stack web application with MySQL, Web API and Razor Pages for database access.",
        "Built a high-performance search engine with Angular, C#, and .NET Core, improving trade tracking by 25%.",
        "Optimized trade execution with a custom algorithm, accelerating processing for 5,000+ users.",
        "Automated deployments with CI/CD, reducing manual effort and deployment errors by 15%.",
        "Used Jira for issue tracking, task management, and sprint planning to ensure efficient workflows.",
        "Redesigned the UI with Angular and CSS, enhancing functionality, navigation, and user experience.",
      ],
    },
    {
      title: "Production Application Support Co-op",
      company: "CIBC",
      dates: "Sep. 2023 - Apr. 2024",
      image: "images/experience/e2.png",
      points: [
        "Resolved 3,000+ incidents using ServiceNow, keeping critical banking systems online and minimizing downtime.",
        "Optimized .NET applications with Autosys, driving performance and reliability at scale.",
        "Automated daily log monitoring and file transfers with Shell and Python, improving system efficiency by 25%.",
        "Collaborated on automating 90,000+ CSV to JSON conversions in Java, optimizing high-volume data processing.",
        "Deployed and supported Java applications on WebLogic across Windows, UNIX and Linux, handling change requests, Autosys jobs and data feeds."
      ],
    },
  ],

  // ---------- Projects (featured: true adds a star and moves it to the top) ----------
  projects: [
    {
      title: "Full-Stack E-Commerce Platform",
      image: "images/projects/ecommerce.png",
      link: "",
      githubLink: "",
      tags: ["React.js", "Node.js", "PostgreSQL", "Docker", "GitHub Actions", "Stripe"],
      points: [
        "Built a full-stack e-commerce app with React.js, Node.js, PostgreSQL, Docker, and GitHub Actions CI/CD.",
        "Implemented user authentication, product listings, payments with Stripe, and an admin dashboard.",
        "Developed scalable APIs and automated deployments, showcasing full-stack and DevOps expertise.",
      ],
    },
    {
      title: "AI-Powered Resume Analyzer",
      image: "images/projects/resume-analyzer.png",
      link: "",
      githubLink: "",
      tags: ["Python", "FastAPI", "TensorFlow", "scikit-learn", "React.js", "PostgreSQL"],
      points: [
        "Created an AI-powered tool with Python, FastAPI, TensorFlow, scikit-learn, React.js, and PostgreSQL.",
        "Built an NLP engine to analyze resumes, compare them to job descriptions, and suggest improvements.",
        "Engineered a responsive UI and backend integration, highlighting AI/ML and full-stack skills.",
      ],
    },
    {
      title: "DevOps Monitoring and Alert System",
      image: "images/projects/devops-monitor.png",
      link: "",
      githubLink: "",
      tags: ["Python", "Docker", "Jenkins", "Prometheus", "Grafana"],
      points: [
        "Developed a system with Python, Docker, Jenkins, Prometheus, and Grafana to monitor app health.",
        "Automated alerts for performance metrics (CPU, memory, API latency) with real-time dashboards.",
        "Implemented CI/CD pipelines and deployment automation, demonstrating strong DevOps capabilities.",
      ],
    },
  ],

  // ---------- Community involvement (shown 4 at a time) ----------
  community: [
    // Hidden while empty. To use it, remove the // from the lines below.
    // { name: "Club or Group", role: "Your Role", dates: "2025 - Present", image: "images/community/placeholder.png",
    // points: ["What you did there.", "Another thing you did."] },
  ],

  // ---------- Certifications (shown 3 at a time) ----------
  certifications: [
    // Hidden while empty. To use it, remove the // from the line below.
    // { title: "Certificate Name", image: "images/certificate-placeholder.png", tags: ["Topic", "Topic"], date: "Issued 2026", link: "" },
  ],
};
