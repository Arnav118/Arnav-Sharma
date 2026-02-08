
import { Project, SkillCategory, Experience, Education } from './types';

export const PROJECTS: Project[] = [
  {
    title: "Cloud-Native E-Commerce Microservices",
    stack: ["Java", "Spring Boot 3", "Kafka", "Docker", "Keycloak"],
    description: [
      "Architected a scalable microservices system using Polyglot Persistence.",
      "Implemented centralized security via Keycloak and Spring Cloud Gateway.",
      "Designed event-driven architecture with Apache Kafka for order processing.",
      "Orchestrated service discovery with Netflix Eureka and Docker Compose."
    ],
    rank: 'S'
  },
  {
    title: "High-Scale Event Booking System",
    stack: ["Spring Boot", "Redis", "PostgreSQL", "Kafka"],
    description: [
      "Engineered backend for concurrent requests with zero double-booking incidents.",
      "Developed distributed locking mechanism using Redis (SETNX) for ACID compliance.",
      "Integrated Kafka for asynchronous payment processing and fault tolerance."
    ],
    rank: 'S'
  },
  {
    title: "DocuCast AI - RAG Platform",
    stack: ["LangChain", "FastAPI", "Vector DB", "WatsonX.ai"],
    description: [
      "Built end-to-end RAG pipeline to convert technical PDFs into podcasts.",
      "Achieved sub-2-second query latency for 50+ page documents using Vector Embeddings.",
      "Integrated IBM WatsonX.ai for high-fidelity text generation."
    ],
    rank: 'A'
  },
  {
    title: "Predictive Maintenance for Wind Turbines",
    stack: ["Python", "Bi-LSTM", "XGBoost", "Kalman Filter"],
    description: [
      "Developed Hybrid Bi-LSTM and XGBoost model for anomaly detection.",
      "Implemented Kalman Filtering for noise reduction in SCADA sensor data."
    ],
    rank: 'A'
  }
];

export const SKILLS: SkillCategory[] = [
  {
    category: "Languages",
    items: ["Java", "Spring Boot", "Python", "SQL"]
  },
  {
    category: "Infrastructure",
    items: ["Microservices", "Kafka", "Redis", "Docker", "Keycloak", "AWS"]
  },
  {
    category: "AI & ML",
    items: ["LangChain", "RAG", "ChromaDB", "CNN", "LSTM", "WatsonX.ai"]
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB"]
  }
];

export const EXPERIENCE: Experience[] = [
  {
    role: "Marketing Team Lead",
    organization: "CloudOps Club, VIT Chennai",
    period: "2023 - 2024",
    points: [
      "Led technical Ideathons and conducted peer workshops on Cloud Computing.",
      "Managed a team of 15+ members to execute large-scale campus events."
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    institution: "Vellore Institute of Technology (VIT)",
    location: "Chennai",
    degree: "B.Tech in Electronics and Communication Engineering",
    period: "Expected 2026",
    extra: "CGPA: 7.89"
  },
  {
    institution: "Greenfields Public School",
    location: "Delhi",
    degree: "Class 12 & 10 CBSE",
    period: "2019 - 2021",
    extra: "12th: 88% | 10th: 95.2%"
  }
];
