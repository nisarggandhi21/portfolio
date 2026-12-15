export type ExperienceProject = {
  name: string;
  stack: string[];
  // Wrap numbers in **double asterisks** to highlight them
  points: string[];
};

export type Experience = {
  id: number;
  company: string;
  // Optional logo in public/logos; a letter badge is shown without one
  logo?: string;
  role: string;
  note?: string;
  // "YYYY-MM"; leave `end` out for a current role
  start: string;
  end?: string;
  location: string;
  projects: ExperienceProject[];
};

export const workExperience: Experience[] = [
  {
    id: 4,
    company: "Vellvette Lifestyle",
    role: "Full Stack Developer",
    start: "2026-06",
    location: "Mumbai, India",
    projects: [
      {
        name: "AI Products",
        stack: ["RAG", "LangChain", "Claude", "pgvector", "AWS Bedrock"],
        points: [
          "Built an AI-powered NL-to-SQL assistant using RAG, LangChain and Claude, with PostgreSQL and pgvector, enabling natural-language querying across **7 business domains** and **4 dashboards**.",
          "Developed an AI-powered support helpdesk on AWS Bedrock (Claude) that answers customer queries using knowledge-base articles and live order data, covering **27 query types**.",
        ],
      },
      {
        name: "Customer & Retail Apps",
        stack: ["React.js", "MediaPipe", "PWA", "AWS EC2"],
        points: [
          "Engineered a virtual try-on with React.js and MediaPipe Tasks Vision (**478-point** face mesh), letting shoppers preview **50 lipstick shades** across **3 product lines** from a selfie, shipped as a production app on AWS EC2.",
          "Launched a retailer rewards PWA for **400+ stores** and **17 area sales managers** with OTP login, tiered targets, payout export and WhatsApp nudges.",
        ],
      },
      {
        name: "Platform & Cloud",
        stack: ["React.js", "AWS Lambda", "GitHub Spec Kit"],
        points: [
          "Redesigned the internal analytics dashboard with GitHub Spec Kit and a shared theme for **30%** faster page loads, added row-level access control, and migrated **5 services** to **20+ AWS Lambda functions**.",
        ],
      },
    ],
  },
  {
    id: 1,
    company: "Withum",
    logo: "/logos/withum.svg",
    role: "Consultant",
    note: "Promoted from Analyst",
    start: "2024-07",
    end: "2026-06",
    location: "Bengaluru, India",
    projects: [
      {
        name: "Analytics Dashboard",
        stack: ["React.js", "Next.js", "Node.js", "GraphQL"],
        points: [
          "Architected a React.js/Next.js analytics dashboard used by **10K users** for US tax auditing workflows, improving data rendering efficiency and reducing code duplication by **30%**.",
          "Implemented GraphQL APIs, decreasing payload size by **35%** and accelerating response time by **20%**.",
        ],
      },
      {
        name: "Auditing Platform",
        stack: ["Angular", "Python"],
        points: [
          "Revamped audit workflows using Angular UI and Python data pipelines, increasing processing throughput by **3x** and reducing manual effort by **40%**.",
          "Guided **2 junior developers** through onboarding and sprint delivery.",
        ],
      },
      {
        name: "API Services & Data Optimization",
        stack: ["Java", "PostgreSQL", "MongoDB"],
        points: [
          "Developed a Java microservice to handle asynchronous report generation, decoupling it from the core platform and improving overall system scalability.",
          "Refined PostgreSQL and MongoDB queries and indexing strategies, cutting execution time by **40%** and lowering load by **25%**.",
        ],
      },
      {
        name: "CI/CD, Testing & Monitoring",
        stack: ["GitHub Actions", "Cypress", "Slack API"],
        points: [
          "Deployed applications to AWS through GitHub Actions CI/CD pipelines and built Slack alerts for pipeline status, eliminating manual monitoring and reducing release downtime by **~50%**.",
          "Wrote Cypress end-to-end tests for critical user flows, catching **30+ bugs** in early regression testing before release.",
        ],
      },
    ],
  },
  {
    id: 2,
    company: "Walnut Folks",
    logo: "/logos/walnut-folks.png",
    role: "Web Development Trainee",
    start: "2024-02",
    end: "2024-05",
    location: "Bengaluru, India",
    projects: [
      {
        name: "Transportation Business Platform",
        stack: ["React.js", "Node.js"],
        points: [
          "Built a full-stack website for a client in the transportation business using React.js and Node.js, raising its Lighthouse score from **75 to 90+**.",
        ],
      },
      {
        name: "Walnut Folks Landing Page",
        stack: ["WordPress", "SEO"],
        points: [
          "Developed the company's landing page on WordPress, raising its Google PageSpeed score from **70 to 90** and improving SEO for better search visibility.",
        ],
      },
    ],
  },
  {
    id: 3,
    company: "Digitopia",
    role: "Web Development Intern",
    start: "2022-02",
    end: "2022-04",
    location: "Remote",
    projects: [
      {
        name: "Client Website Development",
        stack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
        points: [
          "Executed end-to-end development of a client website with **100% ownership**, covering design, responsiveness, and deployment.",
          "Engineered a fully responsive UI supporting **3+ device types**, ensuring consistent user experience across platforms.",
        ],
      },
    ],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "Angular",
      "JavaScript (ES6+)",
      "TypeScript",
      "React Hooks",
      "Redux",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "Java",
      "REST APIs",
      "GraphQL",
      "JWT",
      "OAuth2",
      "Socket.io",
      "Microservices",
    ],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Redis"],
  },
  {
    title: "DevOps & Cloud",
    skills: [
      "AWS (ECS, EC2, Lambda, S3, ALB, Auto Scaling)",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Vercel",
      "Linux",
    ],
  },
  {
    title: "Testing & Tools",
    skills: ["Jest", "Cypress", "Postman", "JMeter", "Git", "Agile/Scrum"],
  },
  {
    title: "Applied AI",
    skills: [
      "LLM APIs",
      "RAG",
      "LangChain",
      "pgvector",
      "Prompt Engineering",
      "Claude Code (Spec-Driven Development)",
    ],
  },
];

export const profile = {
  name: "Nisarg Gandhi",
  location: "Mumbai, India",
  // Set to e.g. "Open to new roles" to show an availability note in the hero
  availability: "",
  email: "nisarggandhi21@gmail.com",
  wakatimeProfile: "https://wakatime.com/@nisarggandhi21",
  links: [
    { label: "GitHub", href: "https://github.com/nisarggandhi21" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nisarggandhi21/" },
    { label: "X", href: "https://x.com/nisarggandhi21" },
  ],
};

export const personalProjects = [
  {
    name: "Taste of Home",
    href: "https://taste-of-home.nisarg-gandhi.com/",
    github: "https://github.com/nisarggandhi21/Taste-of-Home",
    period: "Dec 2023 – Apr 2024",
    stack: ["MERN Stack", "Socket.io", "Stripe", "JWT"],
    description:
      "A hyperlocal food marketplace for home-based food producers, filling a gap left by Swiggy/Zomato's GST mandate. Built on the MERN stack with 7 core features: seller onboarding, product listings, real-time chat (Socket.io), Stripe payments, JWT auth, cart management, and an admin dashboard with RBAC.",
  },
];

export const awards = [
  {
    title: "Gotcha Award (3×)",
    detail:
      "Received from a Withum Partner for consistent performance and delivery.",
  },
  {
    title: "22+ Withum Bucks",
    detail: "Earned at Withum for consistent performance and delivery.",
  },
];

export const education = [
  {
    school: "PES University",
    logo: "/logos/pes-university.png",
    degree: "Master of Computer Applications (MCA)",
    shortDegree: "MCA",
    grade: "CGPA 8.13",
    location: "Bengaluru",
    period: "Oct 2022 – Jun 2024",
  },
  {
    school: "S K Somaiya Degree College",
    logo: "/logos/sk-somaiya.svg",
    degree: "BSc Computer Science",
    shortDegree: "BSc CS",
    grade: "CGPA 8.20",
    location: "Mumbai",
    period: "Jun 2019 – Mar 2022",
  },
];
