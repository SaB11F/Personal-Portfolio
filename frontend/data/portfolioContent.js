const portfolioContent = {
  hero: {
    name: "Rene Kolednik",
    title: "Full-Stack Software Engineer",
    subtitle: "Taking AI agents from prototype to production for real business problems.",
    location: "Videm pri Ptuju, Slovenia",
    availability: "Open to software engineering opportunities",
    summary:
      "I build AI agents and the software around them. At Databox I work on Genie, an AI analyst for company data. At HiProject I build the brain of a humanoid robot. I also co-founded CertMore, an AI study app for AWS certifications and the Matura exam.",
    ctas: [
      { label: "Email me", href: "mailto:rene.kolednik@gmail.com" },
      // E.164 drops the national leading zero: 070 244 070 -> +386 70 244 070
      { label: "Call me", href: "tel:+38670244070" },
      { label: "GitHub", href: "https://github.com/SaB11F" },
    ],
    metrics: [
      { label: "AI assistant users", value: "1000+" },
      { label: "Patent secured", value: "#26655" },
      { label: "Top awards", value: "6x+" },
    ],
  },
  spotlight: [
    {
      eyebrow: "Current edge",
      title: "AI agents in production",
      text:
        "I work on Databox's AI analyst, a humanoid robot's reasoning core, and CertMore, the study app I co-founded.",
    },
    {
      eyebrow: "What I build best",
      title: "Interfaces with backend muscle",
      text:
        "From interactive frontends to production REST APIs and database-backed workflows, I focus on systems that are actually usable.",
    },
  ],
  skills: [
    {
      group: "Full Stack",
      summary:
        "React and React Native apps, Node.js, FastAPI and Rust APIs, and database-backed product workflows.",
      items: ["React", "React Native", "Node.js", "Express", "FastAPI", "Rust", "MongoDB", "PostgreSQL"],
    },
    {
      group: "AI Systems",
      summary:
        "AI agents, MCP integrations, RAG pipelines, embeddings, and vector search.",
      items: ["AI agents", "LangGraph", "MCP", "OpenAI API", "LangChain", "RAG", "pgVector", "Pinecone"],
    },
    {
      group: "Embedded",
      summary:
        "Robotics with ROS 2, Raspberry Pi integration, computer vision, and hardware control.",
      items: ["ROS 2", "Reinforcement learning", "Raspberry Pi", "OpenCV", "Computer vision", "Sensors", "Control logic"],
    },
    {
      group: "Deployment",
      summary:
        "CI/CD, Cloudflare Workers, Docker, Render hosting, and release-based deploys.",
      items: ["CI/CD", "Cloudflare Workers", "Docker", "Render", "System integration", "Hardware control"],
    },
  ],
  experience: [
    {
      company: "Databox",
      role: "AI Engineer",
      period: "Apr 2026 - Present",
      meta: "Contract",
      impact:
        "Developing Genie, Databox's AI analyst, which answers questions about a company's live data in plain language and builds metrics, dashboards, and reports from a single prompt. Built the tools that let users connect data sources by asking the agent and let Genie ask for missing information instead of guessing, and helped build its MCP client for external tools and data.",
    },
    {
      company: "HiProject - Industrial Innovations",
      role: "AI & Robotics Engineer",
      period: "May 2026 - Present",
      meta: "Contract",
      impact:
        "Designing and building the reasoning core of a humanoid robot: a LangGraph agent that turns a plain-language task into speech, vision, and motion. Built its interruptible voice conversation and face recognition, and train its movement with reinforcement learning. ROS 2 adapters connect the AI brain to the hardware.",
    },
    {
      company: "CertMore",
      role: "Co-founder & CTO",
      period: "Feb 2026 - Present",
      meta: "Startup",
      impact:
        "Leading technology for an AI study app for AWS certifications and the Matura exam, and owning the backend, infrastructure, and releases. Architecting the Matura app's API in Rust on Cloudflare Workers, and built the RAG backend behind the AWS quizzes with FastAPI, MongoDB Atlas Vector Search, and OpenAI.",
    },
    {
      company: "Šopkomat (Startup)",
      role: "Software Developer",
      period: "Mar 2025 - Jan 2026",
      meta: "Part-time · Ptuj, Slovenia · Hybrid",
      impact:
        "Contributed to development of a smart vending machine platform for automated bouquet sales, architecting a full-stack MERN solution and integrating backend systems with Raspberry Pi hardware for real-time device management.",
    },
    {
      company: "Keski-Uudenmaan koulutuskuntayhtymä Keuda",
      role: "IT Support Intern",
      period: "Aug 2024 - Oct 2024",
      meta: "Internship · Järvenpää, Uusimaa, Finland · On-site",
      impact:
        "Supported IT operations at a vocational education provider, helping manage 10,000+ devices across its campuses. Maintained network infrastructure, configured systems, and set up devices for staff and students.",
    },
    {
      company: "3Quite",
      role: "Junior Developer",
      period: "Jul 2023 - Apr 2024",
      meta: "Part-time · Ptuj, Slovenia · Hybrid",
      impact:
        "Developed a RAG system for a municipality that lets staff search its documents in plain language. Designed embedding pipelines with the OpenAI API and LangChain, implemented semantic search on PostgreSQL with pgvector, and built REST APIs that brought the search into the municipality's existing tools.",
    },
    {
      company: "Multimedija Ptuj",
      role: "Network Installation Assistant",
      period: "Jun 2022 - Aug 2022",
      meta: "Part-time · On-site",
      impact:
        "Assisted in deployment of optical fiber infrastructure, antenna installation, and network configuration during a summer engagement, contributing to on-site connectivity setup and technical implementation.",
    },
  ],
  projects: [
    {
      slug: "rag-assistant",
      title: "ERŠko",
      year: "2026",
      tag: "1000+ users",
      summary:
        "A mobile app for students of the Ptuj school of electrical and computer engineering, built with a classmate in React Native and Expo. It reached 1000+ users.",
      stack: ["React Native", "Expo", "RAG"],
      outcome:
        "Reached 1000+ users.",
      accent: "purple",
    },
    {
      slug: "fogponic-system",
      title: "Fogponic Greenhouse",
      year: "Patent",
      tag: "Patented system",
      summary:
        "A patented modular system that grows plants in nutrient mist instead of soil, without fans or complex mechanics. It won a silver award for innovation at the 2026 GZS Podravje Innovation Awards.",
      stack: ["Embedded control", "Systems design", "Automation"],
      outcome:
        "Patent secured under number 26655 for the modular system and control concept.",
      accent: "pink",
    },
    {
      slug: "sopkomat",
      title: "Šopkomat",
      year: "MERN",
      tag: "Live vending machine",
      summary:
        "A smart bouquet vending machine built for real automated flower sales and pickup. It connected a MERN management app with Raspberry Pi hardware for live control, stock handling, and real-world operation.",
      stack: ["MongoDB", "Express", "React", "Node.js", "Raspberry Pi"],
      outcome:
        "Connected software workflows with live hardware control and real-world retail operations.",
      accent: "navy",
    },
    {
      slug: "speed-bump",
      title: "Smart Traffic",
      year: "CV + hardware",
      tag: "Vision-controlled",
      summary:
        "A vision-controlled traffic concept designed to detect approaching vehicles, measure speed, and trigger a responsive road obstacle. It brought together computer vision, sensing hardware, and physical actuation into one practical smart-street proof of concept.",
      stack: ["OpenCV", "Computer vision", "Embedded systems"],
      outcome:
        "Applied systems thinking across computer vision, backend logic, and physical response.",
      accent: "purple",
    },
    {
      slug: "esa-cansat",
      title: "ESA CanSat",
      year: "ESA",
      tag: "1st place ESA",
      summary:
        "Engineered a compact CanSat mission prototype with onboard sensing, telemetry, and real-time systems integration for the national ESA competition. After winning the Slovenian nationals, we advanced further to the European stage with the project.",
      stack: ["Embedded systems", "Telemetry", "Sensors", "Mission design"],
      outcome:
        "1st place in ESA CanSat Slovenia with a flight-ready concept and end-to-end mission execution.",
      accent: "navy",
    },
    {
      slug: "certmore",
      title: "CertMore",
      year: "2026",
      tag: "Co-founder & CTO",
      summary:
        "An AI study app that helps people prepare for AWS certifications and students prepare for their Matura exam.",
      stack: ["Rust", "Cloudflare Workers", "FastAPI", "MongoDB Atlas", "OpenAI API"],
      outcome:
        "RAG-backed AWS certification quizzes and a Matura app API in Rust on Cloudflare Workers.",
      accent: "purple",
    },
    {
      slug: "lecture-notes-skill",
      title: "Lecture Notes Skill",
      year: "2026",
      tag: "Open source",
      summary:
        "An open-source Claude skill that turns one lecture's slides into a print-ready study workbook with explained notes, definitions, diagrams, and worked solutions.",
      stack: ["AI agents", "Prompt engineering"],
      outcome:
        "176 slides of Matematika 1 became a 33-page workbook with 22 solved exercises.",
      githubUrl: "https://github.com/SaB11F/lecture-notes-skill",
      accent: "pink",
    },
    {
      slug: "radar",
      title: "Computer Vision Radar",
      year: "CV + hardware",
      tag: "Raspberry Pi",
      summary:
        "A Raspberry Pi radar that sweeps the room with a servo, detects objects with computer vision, and shows them live in a mobile app.",
      stack: ["Raspberry Pi", "Computer vision"],
      outcome: "Live object detection from hardware to a mobile app.",
      accent: "navy",
    },
  ],
  achievements: [
    "Silver Award - GZS Podravje Innovation Awards 2026",
    "Silver Award for Innovation and Research - Elektro Maribor 2026",
    "Patent number 26655",
    "1st Place - ESA CanSat Slovenia",
    "1st Place - RoboCup Junior Soccer",
    "1st Place - Climate Detectives (ESA Program)",
    "2x Gold Award - National Young Researchers",
    "2x Gold Cankar Award - National Competition",
    "Silver Vegovo Award - National Competition",
  ],
  education: [
    {
      phase: "Phase I",
      school: "Osnovna šola Videm",
      program: "Early curiosity and first technical instincts.",
      period: "Elementary School",
      note:
        "This was where curiosity first took shape through computers, problem-solving, and the first real drive to understand how technology works.",
      tag: "Early Curiosity",
      icon: "lightbulb-on-outline",
      accent: "purple",
    },
    {
      phase: "Phase II",
      school: "Elektro in računalniška šola Ptuj",
      program: "Technical foundation in engineering and software.",
      period: "2022 - 2026",
      note:
        "Computer engineering technician program, Sep 2022 - Jun 2026. Finished with honours at the top of the class and received the Elektro Maribor silver award for innovation and research.",
      tag: "Technical Foundation",
      icon: "source-branch",
      accent: "navy",
    },
    {
      phase: "Phase III",
      school: "University of Novo mesto, Faculty of Information Studies",
      program: "Bachelor's Degree, Computer Science and Web Technologies",
      period: "2026 - 2029",
      note:
        "Studying for a bachelor's degree in Computer Science and Web Technologies, Oct 2026 - Sep 2029, alongside work on AI agents and robotics.",
      tag: "Current Studies",
      icon: "school-outline",
      accent: "pink",
    },
  ],
  languages: [
    { name: "Slovenian", level: "Native" },
    { name: "English", level: "Professional" },
  ],
  contact: {
    email: "rene.kolednik@gmail.com",
    phone: "+386 70 244 070",
    phoneHref: "tel:+38670244070",
    location: "Videm pri Ptuju, Slovenia",
  },
};

export default portfolioContent;
