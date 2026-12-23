import { RxGithubLogo, RxInstagramLogo, RxLinkedinLogo } from "react-icons/rx";
import { SiLeetcode } from "react-icons/si";

export const PROFILE = {
  name: "Vishal K",
  headline: "Java Spring Boot Developer | AWS Cloud Engineer | 2027 Graduate",
  phone: "+91 9361628026",
  email: "vishalkumart2x@gmail.com",
  location: "Tiruchirappalli, TN (Open to relocate)",
  summary:
    "B.E. Computer Science Engineering graduate (2027) with hands-on AWS experience from an on-site Cloud Engineer internship, managing EC2 instances, Docker containers, Linux servers and GitHub Actions CI/CD pipelines. Built and deployed three Java Spring Boot applications with REST APIs, JWT authentication, MySQL and AWS EC2/S3. Strong in Data Structures and Algorithms (80+ LeetCode problems).",
  seeking:
    "Seeking an entry-level Software Engineer, Graduate Engineer Trainee, Java Full Stack Developer or AWS Cloud Engineer role.",
  leetcodeSolved: "80+ LeetCode problems",
  resume: "/resume/Vishal-K-Resume.pdf",
  resumeFileName: "Vishal-K-Resume.pdf",
} as const;

export const SKILL_DATA = [
  {
    skill_name: "Docker",
    image: "docker.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "MySQL",
    image: "mysql.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Firebase",
    image: "firebase.png",
    width: 55,
    height: 55,
  },
  {
    skill_name: "HTML",
    image: "html.png",
    width: 75,
    height: 75,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 75,
    height: 75,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
  {
    skill_name: "Figma",
    image: "figma.png",
    width: 50,
    height: 50,
  },
] as const;

export const SKILL_CATEGORIES = [
  {
    category: "Programming Languages",
    items: ["Java", "SQL"],
  },
  {
    category: "Backend Development",
    items: [
      "Spring Boot",
      "REST APIs",
      "MVC Architecture",
      "JPA/Hibernate",
      "JDBC",
      "JWT Authentication",
    ],
  },
  {
    category: "Cloud (AWS)",
    items: [
      "EC2",
      "S3",
      "IAM",
      "VPC",
      "DynamoDB",
      "CloudFront",
      "CloudWatch",
      "Lambda",
    ],
  },
  {
    category: "DevOps & Tools",
    items: [
      "Docker",
      "Linux",
      "Git",
      "GitHub",
      "GitHub Actions (CI/CD)",
      "Nginx",
      "systemd",
    ],
  },
  {
    category: "Databases",
    items: ["MySQL", "H2", "DBMS"],
  },
  {
    category: "Core Concepts",
    items: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "Role-Based Access Control",
    ],
  },
] as const;

export const SOCIALS = [
  {
    name: "GitHub",
    icon: RxGithubLogo,
    link: "https://github.com/VishalKumar2104",
  },
  {
    name: "LinkedIn",
    icon: RxLinkedinLogo,
    link: "https://www.linkedin.com/in/vishal-k-a2493441b",
  },
  {
    name: "LeetCode",
    icon: SiLeetcode,
    link: "https://leetcode.com/u/vishal242006",
  },
  {
    name: "Instagram",
    icon: RxInstagramLogo,
    link: "https://www.instagram.com/vxshal_._official?lqvp=MWYxYjU4b3J6cnNjaA==",
  },
] as const;

export const EXPERIENCE = [
  {
    role: "AWS Cloud Engineer Intern",
    company: "V Dart (On-site)",
    duration: "Aug 2026 – Sep 2026",
    highlights: [
      "Monitored and managed 5 AWS EC2 instances supporting application hosting and day-to-day cloud infrastructure operations.",
      "Containerized applications using Docker and administered Linux servers to maintain stable deployment environments.",
      "Automated build and deployment workflows by contributing to CI/CD pipelines using GitHub Actions.",
    ],
  },
] as const;

export const PROJECTS = [
  {
    title: "Hire Hub",
    stack: "Java · Spring Boot · MySQL · JPA/Hibernate · AWS EC2/S3",
    description:
      "Built a full-stack job and recruitment portal with 20 REST API endpoints covering authentication, jobs, applications, users, and companies. Designed a 4-table MySQL schema (User, Company, Job, Application) using JPA/Hibernate supporting 2 user roles (Job Seeker, Recruiter), JWT authentication, and a layered Controller-Service-Repository-Entity architecture deployed on AWS EC2 with S3 storage.",
    image: "/projects/hire-hub-preview.jpg",
    link: "https://github.com/VishalKumar2104/Hire-Hub",
  },
  {
    title: "Secure Vault",
    stack: "Java · Spring Boot · MySQL/H2 · AWS EC2/S3",
    description:
      "Developed a secure file and document management system with JWT authentication and role-based access control (USER, ADMIN). Implemented BCrypt password hashing, SHA-256 file-integrity checksums, and Firebase Admin SDK-based OTP/email verification. Deployed on AWS EC2 (Amazon Linux 2023) behind Nginx, managed with systemd, supporting file uploads up to 50 MB with AWS S3-ready storage.",
    image: "/projects/secure-vault-preview.jpg",
    link: "https://github.com/VishalKumar2104/secure-vault",
  },
  {
    title: "Gym Management System",
    stack: "Java · Spring Boot · MySQL",
    description:
      "Developed a full-stack web application to manage gym members, subscriptions, and administrative operations. Designed REST APIs using Spring Boot for member registration, subscription management, and backend processing. Integrated MySQL with MVC architecture and built an admin dashboard for streamlined member management.",
    image: "/projects/gym-management.webp",
    link: "https://github.com/VishalKumar2104/gym-project",
  },
] as const;

export const EDUCATION = [
  {
    degree: "Bachelor of Engineering, Computer Science Engineering",
    period: "2023 – 2027",
    institution: "J.J. College of Engineering and Technology, Tiruchirappalli",
    score: "CGPA: 7.5",
  },
  {
    degree: "Higher Secondary (HSC), Computer Science",
    period: "2022",
    institution: "St. James Matriculation Higher Secondary School",
    score: "76%",
  },
  {
    degree: "SSLC",
    period: "2020",
    institution: "St. James Matriculation Higher Secondary School",
    score: "",
  },
] as const;

export const CERTIFICATIONS = [
  "Fundamentals of DevOps on AWS, Simplilearn",
  "Java Programming (Core), T4TEQ Software Solutions",
  "Claude Code Course Completion Certificate",
  "User Experience Designer, IT-ITeS Sector Skill Council | UI/UX Design MasterClass, NoviTech R&D Pvt Ltd",
] as const;

export const FOOTER_DATA = [
  {
    title: "Profiles",
    data: [
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: "https://github.com/VishalKumar2104",
      },
      {
        name: "LinkedIn",
        icon: RxLinkedinLogo,
        link: "https://www.linkedin.com/in/vishal-k-a2493441b",
      },
      {
        name: "LeetCode",
        icon: SiLeetcode,
        link: "https://leetcode.com/u/vishal242006",
      },
      {
        name: "Instagram",
        icon: RxInstagramLogo,
        link: "https://www.instagram.com/vxshal_._official?lqvp=MWYxYjU4b3J6cnNjaA==",
      },
    ],
  },
  {
    title: "Navigation",
    data: [
      {
        name: "About me",
        icon: null,
        link: "#about-me",
      },
      {
        name: "Skills",
        icon: null,
        link: "#skills",
      },
      {
        name: "Experience",
        icon: null,
        link: "#experience",
      },
      {
        name: "Projects",
        icon: null,
        link: "#projects",
      },
      {
        name: "Education",
        icon: null,
        link: "#education",
      },
      {
        name: "Contact",
        icon: null,
        link: "#contact",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  {
    title: "About",
    link: "#about-me",
  },
  {
    title: "Skills",
    link: "#skills",
  },
  {
    title: "Experience",
    link: "#experience",
  },
  {
    title: "Projects",
    link: "#projects",
  },
  {
    title: "Education",
    link: "#education",
  },
  {
    title: "Contact",
    link: "#contact",
  },
] as const;

export const LINKS = {
  github: "https://github.com/VishalKumar2104",
  linkedin: "https://www.linkedin.com/in/vishal-k-a2493441b",
  leetcode: "https://leetcode.com/u/vishal242006",
  instagram:
    "https://www.instagram.com/vxshal_._official?lqvp=MWYxYjU4b3J6cnNjaA==",
  email: "mailto:vishalkumart2x@gmail.com",
} as const;
