export const profile = {
  name: "Priyanka Panda",
  role: "Backend Developer",
  tagline: "Node.js · APIs · Cloud",
  summary:
    "Backend developer specializing in Node.js, TypeScript, and scalable REST APIs. I build the systems behind the screen — JWT-secured auth, real-time game backends, and AI-integrated platforms — from data model to production deploy.",
  location: "Bengaluru, India",
  email: "priyanka.panda.dev@gmail.com",
  phone: "+91 62893 31314",
  resumeFile: "/Priyanka_Panda_Resume.pdf",
};

export const socials = {
  github: "https://github.com/priyankapanda19",
  linkedin: "https://www.linkedin.com/in/priyanka19panda",
};

export const stats = [
  { value: "4+", label: "Years of Experience" },
  { value: "6+", label: "Backend Systems Built" },
  { value: "4", label: "Production Databases" },
  { value: "100%", label: "Backend Focused" },
];

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
}

export const experience: ExperienceItem[] = [
  {
    company: "Terralogic Software Solutions",
    role: "Software Engineer I",
    period: "Mar 2025 — Present",
    location: "Bengaluru",
    points: [
      "Building the backend for Smart Learn, an e-learning platform, with TypeScript and Node.js",
      "Designing and integrating Strapi-powered APIs for content and course delivery",
      "Developing real-time messaging with Socket.io and working with MongoDB for complex queries and aggregation pipelines",
      "Working across Express.js, SQL, and AWS to ship and maintain production services",
    ],
  },
  {
    company: "Revenge Game Studios",
    role: "Backend Developer",
    period: "Oct 2024 — Nov 2024",
    location: "Bengaluru",
    points: [
      "Developed the backend for Disco Fever and Big Bass Splash — real-money slot games",
      "Built game-logic and transaction APIs with TypeScript, Node.js, and Express.js",
      "Managed game state and persistence on SQL with AWS-hosted infrastructure",
    ],
  },
  {
    company: "Instrive Softlabs",
    role: "Backend Developer",
    period: "Feb 2023 — Sep 2024",
    location: "Chennai",
    points: [
      "Built backends for Zaven Legal and Clans.AI with Node.js, Express.js, and MongoDB",
      "Implemented JWT-authenticated APIs for protected routes across multiple user roles",
      "Integrated AI models (Groq Mixtral, Llama, GPT-3.5/4.0) and real-time features with Socket.io",
      "Used AWS S3 and Lambda for storage and serverless processing; worked with PostgreSQL",
    ],
  },
  {
    company: "FunctionUp",
    role: "Backend Development Trainee",
    period: "Jan 2022 — Jan 2023",
    location: "Bengaluru",
    points: [
      "Completed hands-on backend training focused on Node.js, JavaScript, TypeScript, Express.js, and MongoDB",
      "Built REST APIs and practiced database operations, debugging, and API integration across five team-based projects",
    ],
  },
];

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  subtitle: string;
  role: string;
  period: string;
  points: string[];
  tags: string[];
  links?: ProjectLink[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    name: "Zaven Legal",
    subtitle: "Legal Services Marketplace",
    role: "Backend Developer",
    period: "Instrive Softlabs",
    featured: true,
    points: [
      "Built the backend connecting corporations with top legal service providers",
      "Implemented role-based APIs with JWT authentication for protected routes",
      "Used AWS for storage and MongoDB for the core data layer",
    ],
    tags: ["Node.js", "Express", "MongoDB", "JWT", "AWS"],
    links: [{ label: "Live", href: "https://zavenlegal.com/" }],
  },
  {
    name: "Clans.AI",
    subtitle: "Team Collaboration Platform",
    role: "Backend Developer",
    period: "Instrive Softlabs",
    featured: true,
    points: [
      "Developed the backend for a collaboration platform for investors and entrepreneurs",
      "Built multiple APIs with JWT authentication and Firebase-backed services",
      "Streamlined communication, task management, and team workflows",
    ],
    tags: ["Node.js", "Express", "Firebase", "JWT", "AI"],
    links: [{ label: "Live", href: "https://clans.ai/" }],
  },
  {
    name: "Smart Learn",
    subtitle: "E-Learning Platform",
    role: "Software Engineer I · Terralogic",
    period: "2025 — Present",
    points: [
      "Backend for an e-learning platform built on TypeScript and Node.js",
      "Strapi-powered content APIs for courses and learning material",
      "Express.js services backed by SQL and deployed on AWS",
    ],
    tags: ["TypeScript", "Node.js", "Strapi", "SQL", "AWS"],
  },
  {
    name: "Slot Game Backends",
    subtitle: "Disco Fever · Big Bass Splash",
    role: "Backend Developer · Revenge Games",
    period: "2024",
    points: [
      "Game-logic and transaction backends for two real-money slot games",
      "Built with TypeScript, Node.js, and Express.js on SQL",
      "Hosted on AWS infrastructure for live play",
    ],
    tags: ["TypeScript", "Node.js", "Express", "SQL", "AWS"],
    links: [
      {
        label: "Disco Fever",
        href: "https://disco-fever.dev.revenge-games.com/?oc=demo&t=o1wkdrnlq3avqfoy079uiaq0&l=en",
      },
      {
        label: "Big Bass Splash",
        href: "https://pp.dev.revenge-games.com/vs10txbigbass/?oc=cl&t=xzzsontzrqa3y1ggfakms198&l=en",
      },
    ],
  },
  {
    name: "E-Commerce REST API",
    subtitle: "Personal Project",
    role: "Backend Developer",
    period: "2022",
    points: [
      "Backend for an e-commerce app with APIs for products, users, carts, and orders",
      "JWT authentication securing protected routes",
      "AWS integration for scalable file storage",
    ],
    tags: ["Node.js", "Express", "MongoDB", "JWT", "AWS"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/priyankapanda19/E-commerce-website/tree/project/productsManagementGroup44",
      },
    ],
  },
];

export interface SkillGroup {
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  { title: "Languages", skills: ["JavaScript", "TypeScript", "SQL"] },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "REST API Development",
      "API Integration",
      "Asynchronous Programming",
      "Socket.io",
      "JWT Authentication",
      "Auth0",
    ],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Redis"],
  },
  {
    title: "Cloud & Services",
    skills: ["AWS S3", "AWS Lambda", "Firebase", "Strapi"],
  },
  {
    title: "AI Integration",
    skills: ["GenAI API Integration"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Postman", "Jira"],
  },
];

export const education = {
  school: "Indira Gandhi National Open University (IGNOU)",
  degree: "Master of Computer Applications (MCA)",
  period: "",
  grade: "",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
