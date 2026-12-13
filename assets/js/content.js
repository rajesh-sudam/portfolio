/* ============================================================
   RAJESH SUDAM — PORTFOLIO CONTENT
   ------------------------------------------------------------
   This is the only file you need to edit to update the site.
   Change text between the quote marks, keep the commas and
   brackets where they are, then refresh the page.
   ============================================================ */

const PROFILE = {
  meta: {
    name: "Rajesh Sudam",
    initials: "R/S",
    title: "Rajesh Sudam — AI, Data, Software & Security",
    description:
      "Rajesh Sudam is an AI, data and software professional based in Limerick, Ireland. MSc in Computer Science (AI & Cybersecurity), AICS 2025 researcher, National AI Challenge 2026 winner.",
    location: "Limerick, Ireland",
    email: "rajeshsudam21@gmail.com",
    github: "https://github.com/rajesh-sudam",
    linkedin: "https://www.linkedin.com/in/rajesh-sudam/",
    cv: "assets/Rajesh_Sudam_CV.pdf",
    lastUpdated: "December 2026"
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" }
  ],

  hero: {
    status: "Open to permanent roles",
    kicker: "AI · DATA · SOFTWARE · SECURITY",
    title: ["I make complex", "things work.", "Then I explain", "them simply."],
    intro:
      "I'm Rajesh, an AI and software professional in Limerick. Since 2022 I've built backend services, checked the quality of AI training data and researched how to compress text with large language models. Today I teach software engineering at the University of Limerick while looking for my next permanent role.",
    primaryCta: { label: "See my work", href: "#projects" },
    secondaryCta: { label: "Download CV", href: "assets/Rajesh_Sudam_CV.pdf", download: true },
    facts: ["Based in Limerick", "Stamp 1G — full right to work", "MSc First Class"]
  },

  terminal: {
    user: "rajesh@limerick",
    path: "~/portfolio",
    lines: [
      { command: "whoami", output: "rajesh_sudam" },
      { command: "cat focus.txt", output: "AI / data / software / security" },
      { command: "cat approach.txt", output: "\"Understand the problem. Build the simplest thing that works. Explain it clearly.\"" },
      { command: "status --work", output: "Stamp 1G · full right to work · open to permanent roles" }
    ]
  },

  ticker: [
    "OPEN TO PERMANENT ROLES",
    "LIMERICK · IRELAND",
    "STAMP 1G — FULL RIGHT TO WORK",
    "AI · DATA · SOFTWARE · SECURITY",
    "MSc FIRST CLASS HONOURS",
    "AICS 2025 PUBLISHED"
  ],

  stats: [
    { value: "2022", label: "Building since", note: "industry + research" },
    { value: "1st", label: "MSc result", note: "AI & Cybersecurity, University of Galway" },
    { value: "AICS 2025", label: "Peer-reviewed", note: "NLP research paper" },
    { value: "2026", label: "National winner", note: "AI Challenge, TechIreland" }
  ],

  about: {
    eyebrow: "01 / About",
    heading: "A builder who explains the work.",
    lead:
      "I like problems that need both careful thinking and working code — and I like explaining the result to people who don't live in code.",
    paragraphs: [
      "My background mixes industry and research. I've written Java and Spring Boot services at Hitachi Vantara, measured the quality of image and video datasets at GlobalLogic, and published NLP research at AICS 2025 while completing my MSc at the University of Galway.",
      "Now I'm a Teaching Assistant in Immersive Software Engineering at the University of Limerick. I support labs, review student code and keep the teaching systems and hardware running. That work has made me better at the part most technical people skip: saying what I did, why it matters and what I'd do next."
    ],
    cards: [
      {
        glyph: "[AI]",
        title: "AI & machine learning",
        text:
          "I build and test models that work with language — including a compression method that uses GPT-2 to decide what to keep. I care about measuring whether a model actually works, not just whether it runs."
      },
      {
        glyph: "[DATA]",
        title: "Data analysis",
        text:
          "I clean, explore and visualise data so people can see what is really going on. I've analysed customer churn, streaming catalogues and annotation quality, and turned each into a report someone could act on."
      },
      {
        glyph: "[DEV]",
        title: "Software engineering",
        text:
          "I build the parts behind a product: REST APIs, databases, dashboards and full-stack apps. I write tests, use version control and try to leave code easier to change than I found it."
      },
      {
        glyph: "[SEC]",
        title: "Security mindset",
        text:
          "My MSc specialises in AI and cybersecurity. I've practised on TryHackMe and studied OWASP, SIEM and network fundamentals — so I think about how a system fails, not only how it works."
      }
    ]
  },

  experience: {
    eyebrow: "02 / Experience",
    heading: "Where I've worked.",
    note: "Five roles across teaching, research, data quality and software engineering.",
    jobs: [
      {
        role: "Research/Teaching Assistant, Immersive Software Engineering (ISE)",
        org: "University of Limerick",
        location: "Limerick, Ireland",
        start: "Aug 2026",
        end: "Present",
        summary:
          "I support the day-to-day teaching of software engineering, from labs and code reviews to the systems students use.",
        bullets: [
          "Support 50+ undergraduates in AI and software engineering labs, reviewing code, experiments and project work.",
          "Help design experiments and write up applied AI teaching and research with faculty.",
          "Keep lab systems, software and datasets ready for scheduled practicals.",
          "Handle student and staff IT tickets with UL ITD, including Brightspace access and setup issues.",
          "Track ISE hardware inventory and allocation for modules such as Embeddings and ECE, keeping equipment in working order."
        ],
        tags: ["Teaching", "AI labs", "IT support", "Inventory"]
      },
      {
        role: "Graduate Teaching Assistant (PT)",
        org: "University of Galway",
        location: "Galway, Ireland",
        start: "Jan 2025",
        end: "Apr 2025",
        summary:
          "I ran my own NLP research project and taught programming labs alongside it.",
        bullets: [
          "Designed and ran experiments on lossy text compression using genetic algorithms and GPT-2; the results were published at AICS 2025.",
          "Evaluated output with Sentence-BERT semantic similarity, bits-per-character and a 100-segment human check.",
          "Ran weekly programming labs and code reviews for undergraduates, and helped prepare course content."
        ],
        tags: ["NLP research", "Python", "Teaching", "Evaluation"]
      },
      {
        role: "Associate Analyst — AI Data Quality",
        org: "GlobalLogic",
        location: "India",
        start: "Sep 2023",
        end: "Dec 2023",
        summary:
          "I helped make sure the data behind AI models was accurate, consistent and ready to use.",
        bullets: [
          "Analysed annotation-quality data and built visualisations showing defect trends and throughput to stakeholders.",
          "Inspected and labelled image and video datasets for AI/ML teams against strict annotation standards.",
          "Investigated data non-conformances through root-cause analysis and wrote defect reports with corrective actions to SLA.",
          "Worked through internal tickets with cross-functional teams to close issues."
        ],
        tags: ["Data quality", "Annotation", "pandas", "Root-cause analysis"]
      },
      {
        role: "Software Developer",
        org: "Hitachi Vantara",
        location: "India",
        start: "Jan 2023",
        end: "Aug 2023",
        summary:
          "I built backend services for enterprise applications as part of an Agile team.",
        bullets: [
          "Developed Java and Spring Boot REST APIs and backend modules, applying object-oriented design.",
          "Wrote unit tests, debugged releases across Windows and Linux, and used Git for version control.",
          "Integrated AWS S3 and EC2, and contributed to CI/CD pipelines and Terraform infrastructure-as-code."
        ],
        tags: ["Java", "Spring Boot", "AWS", "CI/CD", "Terraform"]
      },
      {
        role: "Frontend Developer (Intern)",
        org: "Progression Technology",
        location: "India",
        start: "Mar 2022",
        end: "Jun 2022",
        summary:
          "I built front-end components and connected them to backend APIs.",
        bullets: [
          "Developed front-end components and integrated REST APIs with backend developers.",
          "Ran usability walkthroughs with end users and teammates, feeding findings back into fixes.",
          "Used Git for version control in an Agile workflow."
        ],
        tags: ["JavaScript", "REST APIs", "Usability", "Git"]
      }
    ]
  },

  projects: {
    eyebrow: "03 / Projects",
    heading: "Things I've built.",
    note: "Research and software work, described by the problem it solved — not by the framework list.",
    items: [
      {
        id: "01",
        status: "Peer-reviewed",
        statusType: "research",
        title: "Lossy Text Compression with Genetic Algorithms",
        subtitle: "AICS 2025 · research paper",
        problem: "Text is getting bigger, but not every word matters equally.",
        built:
          "A framework that combines a genetic algorithm with GPT-2-guided token substitution and deletion, then measures what meaning survives.",
        result:
          "Cut text from 8.000 to 1.767 bits per character — 77.9% smaller — on a 1 MB benchmark while Sentence-BERT similarity stayed at 0.95. In a 100-segment human check, 85% of outputs were rated equivalent or near-equivalent.",
        tags: ["Python", "GPT-2", "Genetic algorithms", "Sentence-BERT"],
        link: "https://doi.org/10.5281/zenodo.19136061",
        linkLabel: "View Publication"
      },
      {
        id: "02",
        status: "Data analysis",
        statusType: "data",
        title: "Telco Customer Churn Analysis",
        subtitle: "Python · pandas · Matplotlib",
        problem: "Which customers are most likely to leave, and what do they have in common?",
        built:
          "A repeatable pipeline that cleans the data, explores contract type, tenure and service usage, and produces a visual report of the customer segments most at risk.",
        result:
          "A clear, reusable analysis that can be re-run when new data arrives instead of rebuilt from scratch.",
        tags: ["Python", "pandas", "EDA", "Visualisation"],
        link: "https://github.com/rajesh-sudam/telco_data_analysis",
        linkLabel: "View the code"
      },
      {
        id: "03",
        status: "Data analysis",
        statusType: "data",
        title: "Netflix Content Analysis",
        subtitle: "Python · pandas · data cleaning",
        problem: "What does a catalogue of thousands of titles actually contain?",
        built:
          "Cleaned and transformed the catalogue, then explored trends by genre, country and release year in a structured, reproducible project.",
        result:
          "A visual report that makes the catalogue easy to understand and gives a reusable base for further questions.",
        tags: ["Python", "pandas", "Data cleaning", "Reporting"],
        link: "https://github.com/rajesh-sudam/netflix_data_analysis",
        linkLabel: "View the code"
      },
      {
        id: "04",
        status: "Full-stack",
        statusType: "build",
        title: "Employee Details",
        subtitle: "Spring Boot 3.1 · Java 17 · PostgreSQL · Angular",
        problem: "Managing employee records in a spreadsheet does not scale.",
        built:
          "A Spring Boot REST API with a layered controller, repository and entity design, PostgreSQL storage and an Angular client.",
        result:
          "A working full-stack application with clean separation of concerns and a structure that is easy to extend.",
        tags: ["Java", "Spring Boot", "PostgreSQL", "Angular"],
        link: "https://github.com/rajesh-sudam/Employee-Details",
        linkLabel: "View the code"
      },
      // {
      //   id: "05",
      //   status: "CyberSecurity",
      //   statusType: "build",
      //   title: "ML-Based Intrusion Detection System",
      //   subtitle: "Spring Boot 3.1 · Java 17 · PostgreSQL · Angular",
      //   problem: "Managing employee records in a spreadsheet does not scale.",
      //   built:
      //     "A Spring Boot REST API with a layered controller, repository and entity design, PostgreSQL storage and an Angular client.",
      //   result:
      //     "A working full-stack application with clean separation of concerns and a structure that is easy to extend.",
      //   tags: ["Java", "Spring Boot", "PostgreSQL", "Angular"],
      //   link: "https://github.com/rajesh-sudam/Employee-Details",
      //   linkLabel: "View the code"
      // }
    ],
    concept: {
      label: "On the workbench · concept, not finished",
      title: "AI SOC triage agent",
      text:
        "A security assistant that reads alerts from tools like Splunk, checks them against MITRE ATT&CK and drafts a triage summary for an analyst to approve. It is at the design and prototyping stage — I list it here because it shows the direction I am working towards, not because it is a finished product.",
      tags: ["Python", "LLM tool use", "MITRE ATT&CK", "Human-in-the-loop"]
    }
  },

  skills: {
    eyebrow: "04 / Skills",
    heading: "What I work with.",
    note: "Grouped by what the tools are for, with a plain-English explanation of each group.",
    groups: [
      {
        no: "01",
        title: "Programming",
        plain: "The languages I reach for most.",
        items: ["Python", "SQL", "Java", "JavaScript"]
      },
      {
        no: "02",
        title: "AI & NLP",
        plain: "Building models — and, just as importantly, testing them.",
        items: [
          "Supervised & unsupervised learning",
          "Model evaluation",
          "Hyperparameter tuning",
          "Hugging Face Transformers",
          "Sentence-BERT",
          "GPT-2",
          "Embeddings & semantic search"
        ]
      },
      {
        no: "03",
        title: "Generative AI",
        plain: "Getting useful, grounded output from large language models.",
        items: [
          "LLM-guided text processing",
          "Prompt engineering",
          "Retrieval-augmented generation (RAG)",
          "Evaluation & guardrails"
        ]
      },
      {
        no: "04",
        title: "Data",
        plain: "Turning raw, messy data into something clear and usable.",
        items: [
          "Exploratory data analysis",
          "Data cleaning",
          "Data quality assurance",
          "Annotation quality",
          "PostgreSQL",
          "MySQL"
        ]
      },
      {
        no: "05",
        title: "Software & cloud",
        plain: "The engineering around the model.",
        items: [
          "REST APIs",
          "Spring Boot",
          "Docker",
          "Git / GitHub",
          "CI/CD (GitHub Actions)",
          "Linux",
          "AWS (S3, EC2)",
          "Terraform"
        ]
      },
      {
        no: "06",
        title: "Security",
        plain: "Thinking about how systems fail, not only how they work.",
        items: [
          "Splunk",
          "ELK",
          "MITRE ATT&CK",
          "SIEM & SOAR",
          "OWASP Top 10",
          "TCP/IP networking",
          "Governance & compliance"
        ]
      },
      {
        no: "07",
        title: "Communication",
        plain: "Explaining the work to people who don't live in code.",
        items: [
          "Technical writing",
          "Peer-reviewed publication",
          "Teaching & lab delivery",
          "Stakeholder presentations"
        ]
      }
    ]
  },

  education: {
    eyebrow: "05 / Education & credentials",
    heading: "Proof, not just claims.",
    degrees: [
      {
        title: "MSc Computer Science (AI & Cybersecurity)",
        org: "University of Galway",
        dates: "2024 – 2025",
        result: "First Class Honours"
      },
      {
        title: "B.Tech Information Technology",
        org: "CMR Technical Campus, Hyderabad",
        dates: "Hyderabad, India",
        result: "First Class"
      }
    ],
    certifications: [
      "ISC2 Certified in Cybersecurity (CC)",
      "Microsoft SC-900: Security, Compliance & Identity Fundamentals",
      "TryHackMe SOC Level 1",
      "TryHackMe Security Engineer",
      "TryHackMe Cyber Security 101",
      "IBM zSystems Cybersecurity Insights",
      "HackerRank SQL Intermediate"
    ],
    achievements: [
      {
        title: "Winner — National AI Challenge 2026",
        text: "Built and pitched an AI solution at the national final with a multidisciplinary team (TechIreland)."
      },
      {
        title: "Peer-reviewed publication — AICS 2025",
        text: "Lossy Text Compression Using Genetic Algorithms with LLM-Guided Operators."
      },
      {
        title: "President's Award",
        text: "Received the President's Award for Innovation and Entrepreneurship through IdeasLab."
      },
      {
        title: "Event Coordinator — Cybersecurity Society",
        text: "University of Galway, October 2024 – May 2025."
      }
    ]
  },

  services: {
    eyebrow: "06 / Freelance",
    heading: "Ways I can help.",
    note: "Available for a small number of freelance projects alongside my job search.",
    items: [
      {
        no: "01",
        title: "AI / ML prototypes",
        text: "Turn an idea into a focused proof of concept using Python, NLP, RAG or generative AI — with a clear evaluation of whether it works."
      },
      {
        no: "02",
        title: "Data analysis & visualisation",
        text: "Clean, explore and explain your data with useful visualisations, quality checks and a report you can act on."
      },
      {
        no: "03",
        title: "Web apps & APIs",
        text: "Build reliable full-stack features, dashboards, REST APIs and internal tools that are ready to iterate."
      },
      {
        no: "04",
        title: "Technical support & tutoring",
        text: "Hands-on help with programming, debugging, project structure, code reviews or learning a new technical skill."
      }
    ],
    cta: { label: "Tell me what you're building", href: "mailto:rajeshsudam21@gmail.com?subject=Freelance%20project%20enquiry" }
  },

  contact: {
    eyebrow: "07 / Contact",
    heading: "Have a role, a project or a problem worth solving?",
    text:
      "Send me the rough version. I'll reply with questions, an honest view of whether I'm the right fit, and a clear next step.",
    emailLabel: "rajeshsudam21@gmail.com",
    note:
      "Based in Limerick, Ireland. Open to permanent roles and hybrid or on-site work across Ireland. Stamp 1G gives me full right to work while I apply for sponsored roles.",
    links: [
      { label: "Email", value: "rajeshsudam21@gmail.com", href: "mailto:rajeshsudam21@gmail.com" },
      { label: "GitHub", value: "github.com/rajesh-sudam", href: "https://github.com/rajesh-sudam" },
      { label: "LinkedIn", value: "linkedin.com/in/rajesh-sudam", href: "https://www.linkedin.com/in/rajesh-sudam/" },
      { label: "CV", value: "Rajesh-Sudam-CV.pdf", href: "assets/Rajesh-Sudam-CV.pdf", download: true }
    ]
  },

  footer: {
    line: "Built by hand. No trackers, no frameworks, no nonsense.",
    status: "STATUS: open to work"
  }
};
