import profileRaw from "../../perfil.md?raw";
import projectsRaw from "../../proyectos.md?raw";
import skillsRaw from "../../habilidades.md?raw";
import certificationsRaw from "../../certificaciones.md?raw";
import roadmapRaw from "../../roadmap.md?raw";
import contactRaw from "../../contacto.md?raw";
import educationRaw from "../../educacion.md?raw";

const listAfter = (source: string, heading: string) => {
  const start = source.indexOf(heading);
  if (start === -1) return [];
  const slice = source.slice(start + heading.length);
  const nextHeading = slice.search(/\n## |\n### /);
  const section = nextHeading === -1 ? slice : slice.slice(0, nextHeading);
  return section
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("- "))
    .map((line) => line.replace("- ", "").trim());
};

const projectSection = (title: string) => {
  const start = projectsRaw.indexOf(`## ${title}`);
  if (start === -1) return "";
  const next = projectsRaw.indexOf("\n---", start);
  return next === -1 ? projectsRaw.slice(start) : projectsRaw.slice(start, next);
};

export const profile = {
  name: "David Carreño",
  role: "Junior Java Backend Developer",
  location: "Bogotá, Colombia",
  tagline:
    "Building backend systems with Java, Spring Boot, PostgreSQL, and a strong interest in scalable software architecture.",
  summary:
    "Systems Engineering student in the eighth semester, focused on backend development with Java and Spring Boot. I have practical experience building REST APIs with relational databases, authentication, authorization, Flyway migrations, Docker Compose, and Swagger/OpenAPI documentation.",
  goal:
    "I am looking for internships, junior backend roles, and technical projects where I can learn, contribute, and grow as a backend developer.",
  source: profileRaw
};

export const links = {
  github: "https://github.com/David26044",
  linkedin: "https://www.linkedin.com/in/david-carreño-b58545271",
  email: "davidcarreno767@gmail.com",
  cv: "/documents/david-carreno-cv.pdf"
};

const mediTourism = projectSection("MediTourism — Medical Tourism Backend Platform");

export const featuredProject = {
  name: "MediTourism",
  fullName: "MediTourism — Medical Tourism Backend Platform",
  label: "Featured backend project",
  description:
    "REST backend for a medical tourism platform. It manages users, authentication, email verification, clinics, treatments, reviews, comments, reports, community rules, blocked users, notifications, and contact forms.",
  positioning:
    "This is my main portfolio project. I am evolving it step by step from a functional monolithic backend into a stronger, production-oriented system.",
  repository: "https://github.com/David26044/meditourism",
  technologies: listAfter(mediTourism, "### Technologies"),
  features: listAfter(mediTourism, "### Main Features").slice(0, 12),
  roadmap: listAfter(mediTourism, "### Technical Evolution Roadmap"),
  source: mediTourism
};

export const secondaryProjects = [
  {
    name: "Real-Time Chat with Java Sockets",
    description:
      "Client-server chat application built with Java TCP sockets. It demonstrates basic network communication, real-time message exchange, and MVC architecture.",
    technologies: ["Java", "TCP Sockets", "MVC architecture"],
    highlights: ["Client-server communication", "Real-time messages", "Java networking fundamentals"],
    repository: "https://github.com/David26044/PYChat"
  },
  {
    name: "Binary Search Tree in Java",
    description:
      "Binary Search Tree implementation from scratch in Java. It shows object-oriented programming, node-based logic, recursion, and data structure fundamentals.",
    technologies: ["Java", "Object-Oriented Programming", "Data Structures"],
    highlights: ["Insertion", "Search", "Deletion", "Tree traversals"],
    repository: "https://github.com/David26044/BST"
  }
];

export const skills = [
  { title: "Main Language", items: listAfter(skillsRaw, "## Main Language") },
  { title: "Backend", items: listAfter(skillsRaw, "## Backend") },
  { title: "Databases", items: listAfter(skillsRaw, "## Databases") },
  { title: "Tools", items: listAfter(skillsRaw, "## Tools") },
  { title: "Architecture and Concepts", items: listAfter(skillsRaw, "## Architecture and Concepts") },
  { title: "Basic Frontend Knowledge", items: listAfter(skillsRaw, "## Basic Frontend Knowledge") },
  { title: "Currently Learning", items: listAfter(skillsRaw, "## Currently Learning") }
];

export const certifications = [
  {
    title: "Oracle Next Education — ONE",
    issuer: "Oracle + Alura Latam",
    completed: "March 2026",
    workload: "326 estimated hours",
    paths: "7 learning paths completed",
    description:
      "Completed the Oracle Next Education program, focused on programming foundations, Java, Spring Framework, object-oriented programming, agility, entrepreneurship, and professional development.",
    highlights: [
      "1411 activities completed",
      "Java and Spring Framework learning path",
      "Object-oriented Java",
      "Professional and agile skills"
    ],
    learningPaths: listAfter(certificationsRaw, "### Learning Paths").map((item) => item.replace(/\.$/, "")),
    document: {
      title: "View Oracle ONE Certificate",
      href: "/documents/oracle-one-complete-certificate.pdf",
      description: "Complete two-page certificate"
    }
  },
  {
    title: "Software Design Patterns",
    issuer: "Universidad Piloto de Colombia",
    completed: "November 2024",
    workload: "48 hours",
    paths: "Continuing education certificate",
    description:
      "Certification focused on software design principles, design patterns, concurrency techniques, and communicating software solutions with modeling language.",
    highlights: [
      "Coupling and cohesion",
      "Separation of concerns",
      "Design pattern context",
      "Software modeling communication"
    ],
    learningPaths: [
      "Software design principles",
      "Pattern-oriented design",
      "Concurrency foundations",
      "UML and solution modeling"
    ],
    document: {
      title: "View Design Patterns Certificate",
      href: "/documents/design-patterns-certificate.pdf",
      description: "48-hour certificate PDF"
    }
  }
];

export const certificationDocuments = [
    {
      title: "Oracle ONE Complete Certificate",
      href: "/documents/oracle-one-complete-certificate.pdf",
      description: "Unified front and back PDF"
    },
    {
      title: "Design Patterns Certificate",
      href: "/documents/design-patterns-certificate.pdf",
      description: "Universidad Piloto de Colombia"
    }
  ];

export const roadmap = [
  {
    title: "Strong Backend Foundations",
    items: listAfter(roadmapRaw, "### Stage 1 — Strong Backend Foundations")
  },
  {
    title: "Professional Code Quality",
    items: listAfter(roadmapRaw, "### Stage 2 — Professional Code Quality")
  },
  {
    title: "Production Readiness",
    items: listAfter(roadmapRaw, "### Stage 3 — Production Readiness")
  },
  {
    title: "Architecture and Scalability",
    items: listAfter(roadmapRaw, "### Stage 4 — Architecture and Scalability")
  }
];

export const education = {
  title: "Systems Engineering",
  institution: "Universidad Piloto de Colombia",
  period: "2022 - Present",
  semester: "Eighth semester",
  focus: listAfter(educationRaw, "### Academic Focus")
};

export const contact = {
  source: contactRaw,
  location: profile.location,
  email: links.email,
  github: links.github,
  linkedin: links.linkedin
};
