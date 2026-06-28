const data = {
  personal: {
    name: "Mahaveer Suthar",
    initials: "MS",
    title: "Associate Software Engineer",
    company: "Tata Consultancy Services",
    email: "mahaveersuthar621@gmail.com",
    phone: "+91 6300657278",
    location: "Hyderabad,Telangana, India",
    github: "https://github.com/mahaveer19s",
    linkedin: "https://linkedin.com/in/mahaveer-suthar",
    resumeUrl: "/data/Mahaveer_Suthar.pdf",
    bio: "Passionate Associate Software Engineer at Tata Consultancy Services with 1.7+ years of hands-on experience building robust backend systems and APIs. I completed my MCA with a CGPA of 8.1 while working full-time — a testament to my commitment to continuous learning and professional growth. I specialize in Java, Spring Boot, REST API development, and Microservices architecture, with a strong foundation in SQL, API testing, and Agile methodologies. I thrive in collaborative, cross-functional environments where I can solve complex problems and deliver high-quality, scalable software solutions.",
    typingRoles: [
      "Java Developer",
      "Backend Developer",
      "Spring Boot Developer",
      "Software Engineer",
      "API Testing Expert",
      "QA Engineer"
    ],
    stats: [
      { value: 1, suffix: ".7+", label: "Years Experience" },
      { value: 5, suffix: "+", label: "Projects Shipped" },
      { value: 4, suffix: "", label: "Certifications" },
      { value: 8.1, suffix: "", label: "MCA CGPA" }
    ]
  },

  experience: [
    {
      id: 1,
      company: "Tata Consultancy Services",
      role: "Associate Software Engineer",
      duration: "December 2024 – Present",
      location: "Hyderabad, India",
      type: "Full-time",
      logo: "TCS",
      color: "#2563EB",
      description: "Working as a backend developer contributing to enterprise-grade software solutions. Responsible for developing and maintaining Java-based microservices, building REST APIs, performing API and manual testing, and supporting production deployments.",
      responsibilities: [
        "Develop and maintain scalable Java-based backend services using Spring Boot framework",
        "Design and implement RESTful APIs consumed by frontend and third-party systems",
        "Perform API testing using Postman and manual testing across functional modules",
        "Write and optimize complex SQL queries for Oracle and PostgreSQL databases",
        "Collaborate in Agile ceremonies — sprint planning, standups, retrospectives",
        "Provide production support, debug critical issues, and implement hotfixes",
        "Review code for quality, security, and adherence to design patterns",
        "Work with Docker for containerization and Git for version control"
      ],
      technologies: ["Java", "Spring Boot", "REST APIs", "SQL", "Git", "Docker", "Postman", "Jira", "Agile"]
    }
  ],

  skills: {
    programming: [
      { name: "Java", level: 90, icon: "java" },
      { name: "JavaScript", level: 72, icon: "js" },
      { name: "SQL", level: 82, icon: "sql" }
    ],
    frontend: [
      { name: "HTML / CSS", level: 80, icon: "html" },
      { name: "React", level: 68, icon: "react" },
      { name: "Bootstrap", level: 75, icon: "bootstrap" },
      { name: "Tailwind CSS", level: 70, icon: "tailwind" }
    ],
    backend: [
      { name: "Spring Boot", level: 88, icon: "spring" },
      { name: "Hibernate / JPA", level: 82, icon: "hibernate" },
      { name: "REST APIs", level: 90, icon: "api" },
      { name: "Microservices", level: 78, icon: "micro" }
    ],
    testing: [
      { name: "Manual Testing", level: 85, icon: "test" },
      { name: "API Testing", level: 88, icon: "api-test" },
      { name: "Postman", level: 90, icon: "postman" },
      { name: "Jira", level: 80, icon: "jira" }
    ],
    database: [
      { name: "Oracle", level: 78, icon: "oracle" },
      { name: "PostgreSQL", level: 75, icon: "postgres" },
      { name: "MySQL", level: 80, icon: "mysql" }
    ],
    tools: [
      { name: "Git / GitHub", level: 88, icon: "git" },
      { name: "Docker", level: 70, icon: "docker" },
      { name: "Maven", level: 80, icon: "maven" },
      { name: "Linux", level: 68, icon: "linux" },
      { name: "Swagger", level: 75, icon: "swagger" }
    ]
  },

  projects: [
    {
      id: 1,
      title: "Employee Management System",
      category: "backend",
      description: "A full-stack enterprise-grade employee management system with role-based access control, JWT authentication, and comprehensive CRUD operations for managing employees, departments, and payroll data.",
      longDescription: "Built a production-ready Employee Management System that handles complex HR workflows. Features include employee onboarding, department management, leave tracking, payroll generation, and role-based access control. The backend is built with Spring Boot and secured using JWT tokens, while the frontend is a responsive React application.",
      technologies: ["Java", "Spring Boot", "JWT", "React", "MySQL", "REST API", "Swagger"],
      github: "https://github.com/mahaveer19s/employee-management",
      demo: "#",
      featured: true,
      highlights: [
        "JWT-based authentication & role-based authorization",
        "RESTful API with 30+ endpoints documented via Swagger",
        "MySQL database with optimized queries and indexing",
        "React frontend with responsive dashboard UI"
      ]
    },
    {
      id: 2,
      title: "Order Management System",
      category: "backend",
      description: "A microservices-based order management platform handling product catalog, inventory, order processing, and payment workflows — containerized with Docker and orchestrated for scalability.",
      longDescription: "Designed and implemented a distributed Order Management System using microservices architecture. Each service (Product, Order, Inventory, Payment) is independently deployable via Docker. Services communicate through REST APIs with circuit breaker patterns for resilience.",
      technologies: ["Spring Boot", "Microservices", "Docker", "PostgreSQL", "REST APIs", "Maven"],
      github: "https://github.com/mahaveer19s/order-management",
      demo: "#",
      featured: true,
      highlights: [
        "Microservices architecture with 4 independent services",
        "Docker Compose for local development orchestration",
        "PostgreSQL with schema-per-service isolation",
        "Circuit breaker pattern for fault tolerance"
      ]
    },
    {
      id: 3,
      title: "API Testing Framework",
      category: "testing",
      description: "A robust automated API testing framework built with Rest Assured and TestNG that validates 100+ API endpoints with data-driven test scenarios, generating detailed HTML reports.",
      longDescription: "Developed a comprehensive automated API testing framework that covers functional, regression, and integration testing of RESTful services. The framework supports data-driven testing via Excel/JSON files, generates Extent Reports, and integrates with CI/CD pipelines via Maven commands.",
      technologies: ["Java", "Rest Assured", "TestNG", "Maven", "Postman", "JSON", "Extent Reports"],
      github: "https://github.com/mahaveer19s/api-testing-framework",
      demo: "#",
      featured: true,
      highlights: [
        "100+ automated test cases covering CRUD operations",
        "Data-driven testing with external JSON datasets",
        "Detailed Extent HTML reports with screenshots",
        "Maven integration for CI/CD pipeline execution"
      ]
    },
    {
      id: 4,
      title: "Task Management System",
      category: "fullstack",
      description: "A collaborative task management application with real-time updates, Kanban board view, priority tagging, user assignments, and deadline tracking — built with React and Spring Boot.",
      longDescription: "A full-featured task management tool inspired by Jira and Trello. Teams can create projects, assign tasks to members, set priorities and deadlines, and track progress through a Kanban board. The backend provides a secure REST API authenticated via JWT, while React delivers a smooth, responsive UI.",
      technologies: ["React", "Spring Boot", "JWT", "MySQL", "Tailwind CSS", "REST API"],
      github: "https://github.com/19s/task-management",
      demo: "#",
      featured: false,
      highlights: [
        "Kanban board with drag-and-drop task management",
        "User roles: Admin, Manager, Developer",
        "Priority levels with deadline notifications",
        "JWT-secured REST API backend"
      ]
    },
    {
      id: 5,
      title: "Personal Portfolio",
      category: "frontend",
      description: "This very portfolio website — a modern, production-ready developer portfolio built with React, Tailwind CSS, and Framer Motion, featuring smooth animations and glassmorphism UI.",
      longDescription: "Designed and developed a premium personal portfolio to showcase professional work and skills. Features glassmorphism UI, smooth Framer Motion animations, responsive design, and SEO optimization. Deployed on Vercel with 95+ Lighthouse scores.",
      technologies: ["React", "Tailwind CSS", "Framer Motion", "Vite", "JavaScript"],
      github: "https://github.com/mahaveer19s/portfolio",
      demo: "https://mahaveersuthar.dev",
      featured: false,
      highlights: [
        "Glassmorphism design with smooth animations",
        "95+ Lighthouse performance score",
        "Fully responsive across all devices",
        "SEO optimized with structured data"
      ]
    }
  ],

  achievements: [
    {
      id: 1,
      title: "Star Team Award",
      organization: "Tata Consultancy Services",
      date: "2025",
      description: "Recognized as part of the Star Team for exceptional contribution to a critical delivery milestone, demonstrating outstanding teamwork, technical excellence, and commitment to project success.",
      icon: "star",
      color: "#F59E0B"
    },
    {
      id: 2,
      title: "Feedback Enabler Certificate",
      organization: "Tata Consultancy Services",
      date: "2025",
      description: "Awarded for actively enabling a culture of constructive feedback within the team, fostering continuous improvement and psychological safety in the engineering team.",
      icon: "feedback",
      color: "#10B981"
    },
    {
      id: 3,
      title: "Feedback Enthusiast Certificate",
      organization: "Tata Consultancy Services",
      date: "2025",
      description: "Recognized for enthusiastically participating in TCS feedback initiatives and demonstrating a growth mindset by actively seeking and incorporating peer feedback.",
      icon: "enthusiasm",
      color: "#06B6D4"
    },
    {
      id: 4,
      title: "TCS AI Spark Appreciation",
      organization: "Tata Consultancy Services",
      date: "2025",
      description: "Received appreciation for active participation in TCS AI Spark initiatives, contributing to the organization's AI adoption journey and demonstrating curiosity for emerging technologies.",
      icon: "ai",
      color: "#7C3AED"
    }
  ],

  certifications: [
    {
      id: 1,
      title: "Responsive Web Design",
      issuer: "freeCodeCamp",
      date: "2023",
      color: "#0A0A23",
      url: "#"
    },
    {
      id: 2,
      title: "Java Programming",
      issuer: "",
      date: "2023",
      color: "#2563EB",
      url: "#"
    },
    {
      id: 3,
      title: "Spring Boot Fundamentals",
      issuer: "",
      date: "2024",
      color: "#6DB33F",
      url: "#"
    },
    {
      id: 4,
      title: "SQL",
      issuer: "",
      date: "2023",
      color: "#F59E0B",
      url: "#"
    },
    {
      id: 5,
      title: "Postman API Fundamentals",
      issuer: "Postman",
      date: "2024",
      color: "#FF6C37",
      url: "#"
    },
    {
      id: 6,
      title: "Docker Essentials",
      issuer: "",
      date: "2024",
      color: "#2496ED",
      url: "#"
    }
  ],

  education: [
    {
      id: 1,
      degree: "Master of Computer Applications (MCA)",
      institution: "M R R COLLEGE OF PHARMACY,NANDIGAMA",
      duration: "2023 – 2025",
      grade: "CGPA: 8.1 / 10",
      description: "Completed MCA while working full-time as an Associate Software Engineer at TCS — demonstrating exceptional time management, dedication, and commitment to academic and professional growth simultaneously.",
      highlights: ["Data Structures & Algorithms", "Software Engineering", "Database Management", "Computer Networks", "Cloud Computing"]
    },
    {
      id: 2,
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "KAKARAPARTI BHAVANARAYANA (KBN) COLLEGE",
      duration: "2018 – 2023",
      grade: "CGPA: 9.13 / 10",
      description: "Built a strong foundation in computer science fundamentals, programming, and software development principles. Developed core skills in Java, databases, and web technologies.",
      highlights: ["Object-Oriented Programming", "Web Technologies", "Database Systems", "Operating Systems", "Mathematics"]
    }
  ]
};

export default data;
