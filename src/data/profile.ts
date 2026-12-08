export interface Role {
  title: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface ExperienceItem {
  company: string;
  roles: Role[];
}

export interface ProjectItem {
  name: string;
  summary: string;
  tech: string[];
  url?: string;
  repo?: string;
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
}

export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}

export const profile = {
  name: "Dev Bhartra",
  headline: "Applied Agentic AI @ Tesla",
  jobTitle: "Senior Data Engineer",
  location: "San Francisco Bay Area",
  description:
    "Dev Bhartra — Senior Data Engineer at Tesla building applied agentic AI infrastructure, full-stack applications, and large-scale data pipelines.",
  about: [
    "I'm a Senior Data Engineer at Tesla in the San Francisco Bay Area, specializing in end-to-end applied agentic AI infrastructure, full-stack software engineering, and large-scale data pipelines.",
    "I hold an M.S. in Computer Science from Northeastern University (Khoury College) and a B.Tech. in Computer Science from PES University, with published international conference research and hands-on experience across Python, TypeScript, React, Next.js, Java, SQL, and ML systems.",
  ],
  skills: [
    "Agentic Workflows",
    "Conversational AI",
    "Python",
    "TypeScript",
    "React / Next.js",
    "FastAPI",
    "SQL & Data Pipelines",
    "Spark / Airflow / Kubernetes",
  ],
  experience: [
    {
      company: "Tesla",
      roles: [
        {
          title: "Senior Data Engineer",
          period: "Aug 2026 – Present",
          location: "San Francisco Bay Area",
          highlights: [
            "End-to-end applied agentic AI infrastructure and implementation, full-stack software engineering, and large-scale data manipulation.",
          ],
        },
        {
          title: "Data Engineer 2",
          period: "Jun 2024 – Aug 2026",
          location: "San Francisco Bay Area",
          highlights: [
            "Designed and deployed custom AI-driven workflows integrating LLMs (Grok, Gemini) to enable natural-language retrieval and insights across massive internal data sources.",
            "Built full-stack web applications with React, Next.js, TypeScript, FastAPI, and TailwindCSS.",
            "Engineered big data pipelines, large-scale automations, end-to-end analytics, and real-time alerting systems.",
          ],
        },
        {
          title: "Data Engineering & ML Intern",
          period: "Aug 2023 – Dec 2023",
          location: "Nevada, United States",
          highlights: [
            "Worked across data engineering, software development, and machine learning using Python, Docker, Kubernetes, Airflow, Spark, Hadoop, AWS S3, SQL, ETL, and Transformers.",
          ],
        },
      ],
    },
    {
      company: "Northeastern University",
      roles: [
        {
          title: "Graduate Teaching Assistant — CS5200 (Database Management Systems)",
          period: "May 2023 – Aug 2023",
          location: "Boston, MA",
          highlights: [
            "Guided 70+ graduate students in Database Management Systems under Dr. Martin Schedlbauer across R, SQL, SQLite, and MongoDB.",
          ],
        },
      ],
    },
    {
      company: "Blinkit (formerly Grofers)",
      roles: [
        {
          title: "Data Analyst & Developer",
          period: "Jul 2021 – Jul 2022",
          location: "Bengaluru, India",
          highlights: [
            "Built data-gathering pipelines and full-stack analytics supporting supply chain modeling, warehouse operations, and financial analysis.",
          ],
        },
      ],
    },
    {
      company: "Rakuten India",
      roles: [
        {
          title: "Software Engineer Intern",
          period: "Feb 2021 – Jul 2021",
          location: "Bengaluru, India",
          highlights: [
            "Modernized the RPay merchant mobile app (iOS & Android), improving architecture, UI, and API integrations.",
          ],
        },
      ],
    },
    {
      company: "Center for Cloud Computing and Big Data (PES University)",
      roles: [
        {
          title: "Research & Development Intern",
          period: "Jul 2019 – Dec 2019",
          location: "Bengaluru, India",
          highlights: [
            "Researched latency-sensitive task scheduling on Linux clusters using Cgroups, CPU scheduling, C, Java, Spark, and Hadoop.",
          ],
        },
      ],
    },
  ] satisfies ExperienceItem[],
  projects: [
    {
      name: "devbhartra.dev",
      summary:
        "This personal portfolio—built from scratch with zero-JS-by-default static HTML, strict CSP security headers, structured SEO, and custom cookieless telemetry.",
      tech: ["Astro", "TypeScript", "Cloudflare Workers", "PostHog"],
      url: "https://devbhartra.dev",
      repo: "https://github.com/dbhartra/personal-site",
    },
    {
      name: "Multilabel Human Protein Classification",
      summary:
        "Classified tens of thousands of microscopic human protein images for a Kaggle competition, achieving Rank 14 internationally using transfer learning (GoogLeNet, ResNet50, OneCycleLR, gradient clipping).",
      tech: ["PyTorch", "Python", "CNNs", "Transfer Learning"],
    },
    {
      name: "RideShare Microservices",
      summary:
        "Containerized cab-booking microservice application with RESTful Flask APIs, MongoDB, Nginx reverse proxy, and an AWS Application Load Balancer routing traffic across EC2 instances.",
      tech: ["Flask", "MongoDB", "Docker", "Nginx", "AWS EC2 / ALB"],
    },
    {
      name: "Mini Compiler for C++",
      summary:
        "Multi-phase C++ subset compiler written in C supporting expressions, conditionals, and loops—covering Lex/Yacc scanning & parsing, AST construction, intermediate code generation, optimizations, and assembly output.",
      tech: ["C", "Lex", "Yacc", "C++", "Python"],
    },
    {
      name: "GPU Producer-Consumer Synchronization Verification",
      summary:
        "Research analysis of warp-specialized GPU kernels using producer-consumer named barriers and formal verification algorithms via the WEFT verification tool.",
      tech: ["GPU Architecture", "WEFT", "Formal Verification"],
    },
  ] satisfies ProjectItem[],
  education: [
    {
      school: "Northeastern University",
      degree: "M.S. in Computer Science",
      period: "Sep 2022 – Apr 2024",
    },
    {
      school: "PES University",
      degree: "B.Tech. in Computer Science",
      period: "2017 – 2021",
    },
  ] satisfies EducationItem[],
  links: [
    { label: "GitHub", href: "https://github.com/devbhartra", external: true },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dev-bhartra/", external: true },
    { label: "X", href: "https://x.com/devb183", external: true },
    { label: "Email", href: "mailto:dbhartra@gmail.com", external: false },
  ] satisfies SocialLink[],
};