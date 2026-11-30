// Enter all your detials in this file
// Logo images
import logogradient from "./assets/logo.svg";
import logo from "./assets/logo2.svg";
// Profile Image
// Tech stack images
import html from "./assets/techstack/html.png";
import css from "./assets/techstack/css.png";
import C from "./assets/techstack/C.png";
import Linux from "./assets/techstack/Linux.png";
import Ubuntu from "./assets/techstack/ubuntu.png";
import Workbench from "./assets/techstack/Workbench.png";
import MUI from "./assets/techstack/MUI.png";
import Node from "./assets/techstack/Node.png";
import Express from "./assets/techstack/Express.png";
import EJS from "./assets/techstack/EJS.png";
import Spring from "./assets/techstack/Spring.png";
import Data from "./assets/techstack/Data.png";
import Object from "./assets/techstack/Object.jpg";
import CPP from "./assets/techstack/C++.png";
import Python from "./assets/techstack/Python.png";
import SQL from "./assets/techstack/SQL.png";
import MySQL from "./assets/techstack/MYSQL.png";
import MongoDB from "./assets/techstack/MongoDB.png";
import java from "./assets/techstack/java-logo-1.png";
import sass from "./assets/techstack/sass.png";
import js from "./assets/techstack/js.png";
import react from "./assets/techstack/react.png";
import redux from "./assets/techstack/redux.png";
import tailwind from "./assets/techstack/tailwind.png";
import bootstrap from "./assets/techstack/bootstrap.png";
import vscode from "./assets/techstack/vscode.png";
import github from "./assets/techstack/github.png";
import git from "./assets/techstack/git.png";
import npm from "./assets/techstack/npm.png";
import postman from "./assets/techstack/postman.png";
import figma from "./assets/techstack/figma.png";
// Porject Images
import projectImage1 from "./assets/projects/EasyShare.jpg";
import projectImage2 from "./assets/projects/weather.png";
import projectImage3 from "./assets/projects/Youtube.jpg";
import projectImage4 from "./assets/projects/atm.jpg";
import projectImage5 from "./assets/projects/BookBazaar.jpg";
import projectImage6 from "./assets/projects/simon game.jpg";
import authifyImage from "./assets/projects/project1.jpg";
import retailBillingImage from "./assets/projects/retail-billing.svg";

// Logos
export const logos = {
  logogradient: logogradient,
  logo: logo,
};

// Enter your Personal Details here
export const personalDetails = {
  name: "Karthik Nayak",
  role: "Associate Engineer II · Cloud, DevOps & Software",
  tagline: "Building reliable cloud platforms and thoughtful software.",
  img: "/karthik-portrait.jpg",
  resume: "https://drive.google.com/drive/folders/1yVo3H-ZbBOf2FcFiFsdFEWny0sXhoCCR",
  about: `Software engineer with 1.5+ years of experience across cloud infrastructure, DevOps, platform engineering, and full-stack development. At United Airlines, I build reusable Terraform modules, automate Harness CI/CD workflows, manage AWS platform services, and strengthen DevSecOps practices. Previously, at EMotorad, I built backend services, REST APIs, telemetry dashboards, and event-driven notifications. I hold a BE in Electronics & Communication Engineering with an 8.8/10 CGPA and enjoy turning complex problems into scalable, dependable solutions.`,
};

// Enter your Social Media URLs here
export const socialMediaUrl = {
  linkedin: "https://www.linkedin.com/in/karthik-nayak-756556222/",
  github: "https://github.com/Karthiknaya",
  leetcode: "https://leetcode.com/Nayakkarthik/",
  geeksforgeeks: "https://www.geeksforgeeks.org/user/nayakkartthik13149/",
  portfolio: "https://karthiknayakportfolio.netlify.app/",
};

// Enter your Work Experience here
export const workDetails = [
  {
    Position: "Associate Engineer II – Software, Cloud & DevOps",
    Company: "United Airlines",
    Location: "Cloud Platform Engineering",
    Type: "Full-time",
    Duration: "Aug 2025 – Present",
    highlights: [
      "Enhanced reusable Terraform modules for EKS, Lambda, DynamoDB, IAM, and VPC with Bottlerocket AMI support, Helm-based EKS add-ons using IRSA, release tagging, and Terragrunt multi-environment deployments—reducing infrastructure provisioning effort by ~40%.",
      "Designed and maintained 20+ Harness CI/CD pipelines and reusable templates for Kubernetes, Lambda, and DynamoDB workloads. Jira-driven release automation helped reduce onboarding effort by ~35% across 20+ application teams.",
      "Managed shared AWS platform services including EKS, Lambda, DynamoDB, JFrog Artifactory, and Dynatrace to support production deployments, artifact lifecycle management, observability, and operational stability.",
      "Built a Python-based Technology Lifecycle Management platform that scans GitHub repositories, Terraform configurations, source code, and pull requests to surface resource versions, EOL technologies, lifecycle risks, remediation health, and technology posture through role-specific dashboards.",
      "Remediated 100+ Wiz security findings and managed Docker image versioning and promotions in Artifactory, strengthening DevSecOps and deployment security.",
      "Partnered with application SPOCs, QA, SRE, and security teams to onboard services, troubleshoot deployments, and improve production release reliability.",
    ],
  },
  {
    Position: "SDE Intern (Full Stack)",
    Company: "EMotorad",
    Location: "Pune, Maharashtra, India",
    Type: "Internship",
    Duration: "Mar 2025 – Aug 2025",
    highlights: [
      "Developed Node.js, Express.js, and MongoDB services and REST APIs with token-based authentication and optimized schemas and queries, improving backend efficiency by 40% and reducing API response time by 30%.",
      "Built React, Next.js, and TypeScript analytics dashboards using WebSockets, MQTT, AWS Glue, and Amazon Athena to process and visualize 1M+ telemetry data points for GPS tracking, diagnostics, battery health, and firmware management.",
      "Created event-driven notification services with Apache Kafka, Firebase Cloud Messaging, and Firebase Functions to enable real-time updates and improve application engagement.",
    ],
  },
];

// Enter your Education Details here
export const eduDetails = [
  {
    Position: "Bachelor of Engineering, Electronics & Communication",
    Company: "Mangalore Institute of Technology & Engineering",
    Location: "Karnataka, India · CGPA: 8.8/10",
    Type: "Education",
    Duration: "Aug 2019 – Jun 2023",
  },
  {
    Position: "12th PCMB · 87%",
    Company: "Karnataka Public School, Muniyal Udupi",
    Location: "Karkala, Karnataka",
    Type: "Education",
    Duration: "Jun 2017 – Mar 2019",
  },
  {
    Position: "SSLC · 92.16%",
    Company: "Government High School, Koodabettu Mala",
    Location: "Karkala, Karnataka",
    Type: "Education",
    Duration: "Jun 2014 – Apr 2017",
  },
];

export const skillGroups = [
  { category: "Languages", skills: ["Java", "JavaScript", "TypeScript", "Python", "C++"] },
  { category: "Cloud & DevOps", skills: ["AWS", "EKS", "EC2", "Lambda", "S3", "DynamoDB", "IAM", "VPC", "Terraform", "Terragrunt", "Docker", "Kubernetes", "Helm", "Harness CI/CD", "JFrog Artifactory", "Dynatrace", "Wiz"] },
  { category: "Backend & Messaging", skills: ["Spring Boot", "Spring Security", "Hibernate", "JPA", "Node.js", "Express.js", "REST APIs", "Apache Kafka"] },
  { category: "Frontend", skills: ["React.js", "Next.js", "Redux", "Tailwind CSS"] },
  { category: "Data & Databases", skills: ["MySQL", "MongoDB", "Firebase", "Amazon Athena", "AWS Glue"] },
  { category: "Scripting & Tools", skills: ["Python scripting", "Bash", "Linux", "Git", "GitHub", "Maven", "Postman", "Jira"] },
];

export const accomplishments = [
  { value: "1,000+", label: "LeetCode problems solved", detail: "1700+ contest rating · 4-star" },
  { value: "500+", label: "GeeksforGeeks problems solved", detail: "Data structures & algorithms" },
  { value: "Winner", label: "AlgoBattle Coding Challenge", detail: "Department of ECE, MITE" },
  { value: "Mentor", label: "DSA Instructor", detail: "Mentored Alpha Batch students in Java" },
];

// Tech Stack and Tools
export const techStackDetails = {
  html: html,
  css: css,
  js: js,
  C:C,
  Data: Data,
  Object: Object,
  CPP: CPP,
  EJS: EJS,
  Workbench: Workbench,
  Linux: Linux,
  Ubuntu: Ubuntu,
  Spring: Spring,
  Node: Node,
  Express: Express,
  MUI: MUI,
  Python: Python,
  SQL:SQL,
  MongoDB:MongoDB,
  MySQL:MySQL,
  react: react,
  redux: redux,
  sass: sass,
  tailwind: tailwind,
  bootstrap: bootstrap,
  java: java,
  vscode: vscode,
  postman: postman,
  npm: npm,
  git: git,
  github: github,
  figma: figma,
};

// Enter your Project Details here
export const projectDetails = [
  {
    title: "Authify — Email Verification & Authentication",
    image: authifyImage,
    description: "A secure authentication platform with JWT-based login, OTP email verification, and password recovery. Built REST APIs with Spring Boot and Spring Security, integrated Brevo SMTP with STARTTLS, and created responsive React workflows for sign-in and account recovery.",
    techstack: "Java, Spring Boot, Spring Security, JWT, React, MySQL, Brevo SMTP",
    previewLink: "",
    githubLink: "https://github.com/Karthiknaya/Email-Notification-Verification-System",
  },
  {
    title: "Retail Billing Software",
    image: retailBillingImage,
    date: "Sep 2024 – Jan 2025",
    description: "Developed a retail billing platform with role-based access for admins and users. The admin dashboard supports product and category management, user administration, cart-based checkout, and Razorpay payments. The user dashboard provides order tracking, today's sales, and printable receipts.",
    techstack: "React.js, Bootstrap 5, Axios, Spring Boot, JPA, MySQL, Maven, Razorpay",
    previewLink: "",
    githubLink: "",
  },
  {
    title: "EASYSHARE",
    image: projectImage1,
    description: `Developed a file-sharing web application to 
    simplify sharing images, PDFs, files, PowerPoint 
    presentations, and documents. Users can 
    upload their files and generate secure links for 
    easy sharing.The application supports various file formats and 
    ensures data privacy with encrypted transfers. It 
    offers a user-friendly interface for seamless 
    navigation and efficient file management. `,
    techstack: "React.js, Node.js, Express.js, MongoDB",
    previewLink: "",
    githubLink: "",
  },
  {
    title: "BookBazaar",
    image: projectImage5,
    description: `Developed a full-stack Book Bazaar app using the MERN stack to manage free and paid books.
Implemented user authentication, book listings, and transaction handling through a RESTful API.
Created a responsive, dynamic front-end with React for seamless user interaction.
Ensured data security and efficient storage with MongoDB, handling user data effectively.`,
    techstack: "MongoDB, Express.js, React.js, Node.js",
    previewLink: "",
    githubLink: "",
  },
  {
    title: "ATM Operations Management",
    image: projectImage4,
    description: ` Developed a secure ATM Management System 
with robust architecture, enabling account 
creation, transactions, and ensuring data integrity. 
Implemented essential features like cash deposit, 
fast withdrawal, balance inquiry, mini statements, 
and PIN change for comprehensive ATM 
operations. Enhanced user experience through 
intuitive interface design and efficient 
functionality.Focused on security measures to protect user 
data and maintain system reliability. Achieved 
seamless, user-friendly ATM services, prioritizing 
both functionality and security.`,
    techstack: "Core Java, Swing+Awt,MySQL",
    previewLink: "",
    githubLink: "https://github.com/Karthiknaya/ATM-Operations-Management",
  },
  {
    title: "TrendTube",
    image: projectImage3,
    description: `Developed a YouTube clone featuring real-time 
video fetching and display. The application 
includes robust search functionality, allowing 
users to find videos quickly.It also boasts a responsive design, ensuring a 
seamless experience across various devices. `,
    techstack: "React.js, Tailwind CSS, Rapid API",
    previewLink: "https://trendtube-app.netlify.app/",
    githubLink: "https://github.com/Karthiknaya/trendtube",
  },
  {
    title: "WeatherWave",
    image: projectImage2,
    description: ` Developed a real-time weather web application 
    that provides up-to-date weather information. 
    Users can access current weather conditions, 
    forecasts, and other meteorological data 
    instantly.The application features a user-friendly 
    interface and ensures accurate and timely 
    updates from reliable weather sources. `,
    techstack: "React.js, OpenWeatherAPI, GeoDB API",
    previewLink: "https://weatherwavewebapp.netlify.app/",
    githubLink: "https://github.com/Karthiknaya/Weather_wave-App",
  },
  {
    title: "Simon Game",
    image: projectImage6,
    description: `Developed an interactive Simon game using HTML for structure, CSS for styling, and JavaScript for game logic and user interaction.
Implemented game features such as color sequence generation, user input validation, and score tracking.
Enhanced user experience with responsive design and smooth animations using CSS transitions and JavaScript event handling.`,
    techstack: "HTML/CSS, JavaScript",
    previewLink: "https://karthiknaya.github.io/Simon_Game/simon.html",
    githubLink: "https://github.com/Karthiknaya/Simon_Game",
  },
];

// Enter your Contact Details here
export const contactDetails = {
  email: "nayakkarthik13149@gmail.com",
  phone: "+91 7411487153",
};
