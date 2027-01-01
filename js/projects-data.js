/**
 * Project Data Store for Philopateer Waheed's Portfolio
 * Contains full details for interactive modals and dynamic project cards.
 */

const projectsData = [
  {
    id: "cleanarch-ecommerce",
    title: "CleanArch E-Commerce",
    category: "Enterprise Web Application (.NET)",
    shortDescription: "Production-ready E-Commerce web application built with ASP.NET Core 8 MVC, EF Core, SQL Server, Identity, and Clean Architecture.",
    fullDescription: "A complete, enterprise-grade E-Commerce platform strictly adhering to Clean Architecture principles across Domain, Application, Infrastructure, and Presentation layers. Business logic is encapsulated in services with thin controllers, strong DTO/ViewModel typing, async execution, server-side pricing validation, and xUnit automated test coverage.",
    image: "assets/images/project-ecommerce.svg",
    technologies: ["C#", "ASP.NET Core 8", "EF Core", "SQL Server", "Identity", "xUnit", "Bootstrap 5"],
    features: [
      "Clean Architecture (Domain, Application, Infrastructure, Web)",
      "Role-Based Access Control (Admin & Customer) via ASP.NET Core Identity",
      "AJAX Cart, Wishlist & Live Search Autocomplete",
      "Admin Dashboard Analytics with Chart.js",
      "Server-Side Price Calculation, Coupons & Reviews",
      "Unit & Integration Tests using xUnit with In-Memory EF Core"
    ],
    github: "https://github.com/Philo25Waheed/CleanArch-Ecommerce",
    demo: null,
    status: "Completed / Production-Ready"
  },
  {
    id: "foodbridge",
    title: "FoodBridge Platform",
    category: "Backend & Social Impact (.NET 10)",
    shortDescription: "Food surplus management and charity redistribution system built with .NET 10, C# 13, EF Core, and Clean Architecture (DEPI Project).",
    fullDescription: "FoodBridge connects food donors with charities to reduce waste and redistribute surplus food efficiently. Engineered with .NET 10, C# 13, Entity Framework Core 10, SQL Server, and Clean Architecture for maintainability, scalability, and clean separation of concerns.",
    image: "assets/images/project-erp.svg",
    technologies: ["C# 13", ".NET 10", "EF Core 10", "SQL Server", "Clean Architecture"],
    features: [
      "Surplus Food Listing & Donation Matching Workflows",
      "Clean Architecture Layered Solution Structure",
      "Entity Framework Core 10 Data Access & Migrations",
      "Role-Based Dashboards for Donors, Charities & Admins",
      "Built as a Capstone Project for the DEPI Program"
    ],
    github: "https://github.com/Philo25Waheed/Food-Bridge_DEPI-Project",
    demo: null,
    status: "Completed / Featured"
  },
  {
    id: "bible-school-elearning",
    title: "St. Timothy Bible School & E-Learning",
    category: "Web Application & E-Learning",
    shortDescription: "Full-stack Bible School management and e-learning platform built with Laravel, PHP, MySQL, and JavaScript.",
    fullDescription: "The St. Timothy Bible School Management & E-Learning System is a specialized full-featured platform engineered to streamline administrative workflows and digital learning. Built with Laravel, PHP, and MySQL, it empowers servants and administrators to manage student attendance, deliver educational content, track progress via an interactive points (Taio) system, broadcast announcements, and coordinate class schedules.",
    image: "img/bibleschool.png",
    technologies: ["Laravel", "PHP", "MySQL", "Blade", "JavaScript"],
    features: [
      "Multi-Role Dashboards (Admin, Servant, Student, Parent)",
      "Role-Based Access Control & Secure Authentication",
      "Automated Attendance Tracking & Absence Alerts",
      "Points / Taio System for Student Rewards",
      "E-Learning Modules & Interactive Q&A System",
      "Class Schedule & Curriculum Management",
      "Real-Time Notifications & Announcements"
    ],
    github: "https://github.com/Philo25Waheed/St-Timothy-Bible-School",
    demo: "https://bible-school.gt.tc/",
    status: "Live / Production-Ready"
  },
  {
    id: "deacons-school-system",
    title: "Deacons School Management System",
    category: "Educational & Community Platform",
    shortDescription: "Full-stack church school ecosystem with Laravel 10, PHP 8, Capacitor Android app, real-time Reverb updates, and QR attendance.",
    fullDescription: "The Deacons School Management System is a production-grade educational and community platform engineered with Laravel 10, PHP 8.2, MySQL, and Capacitor for Android. It features 4 role-based portals, smart camera-based QR code attendance scanning, liturgy roster automation, bulk printable ID cards, certificates, Web Push notifications, and Laravel Reverb real-time updates.",
    image: "img/deacons-school.png",
    technologies: ["Laravel 10", "PHP 8", "MySQL", "Capacitor Android", "Laravel Reverb", "Web Push"],
    features: [
      "4 Role-Based Portals (Admin, Servant, Student, Parent)",
      "Smart Camera QR Code Attendance Scanner & Bulk ID Badges",
      "Liturgy Roster Distribution & Certificates Generation",
      "Courses, Books, Exams & Automated Grading",
      "Real-Time Events with Laravel Reverb & Web Push Notifications",
      "Packaged as a Mobile Android App with Capacitor"
    ],
    github: "https://github.com/Philo25Waheed/Deacons-School-System",
    demo: "https://deacons-school-system.vercel.app",
    status: "Live / Production-Ready"
  },
  {
    id: "govbalance",
    title: "GovBalance Monitoring System",
    category: "Full-Stack & Data Analytics",
    shortDescription: "Government services and regional equality monitoring platform implemented in C#/.NET and Frappe/ERPNext.",
    fullDescription: "GovBalance is a centralized government services monitoring and statistical analysis platform designed to measure, monitor, and compare the availability, performance, and quality of public services across Egyptian governorates. Available in both a full-stack C#/.NET implementation and a custom Frappe/ERPNext Python app with complete ERD and database normalization documentation.",
    image: "assets/images/hero-visual.svg",
    technologies: ["C#", ".NET", "SQL", "Python", "ERPNext / Frappe", "ERD"],
    features: [
      "Cross-Governorate Public Services Equality Analytics",
      "18 Domain DocTypes across 7 ERPNext Modules",
      "Full Relational Schema, ERD Diagrams & Normalization Docs",
      "Healthcare, Education, Police & Ambulance Performance Tracking",
      "Statistical Dashboards & Performance Metrics"
    ],
    github: "https://github.com/Philo25Waheed/GovBalance",
    demo: null,
    status: "Completed / Dual Stack"
  },
  {
    id: "sptm",
    title: "Smart Project Task Management (SPTM)",
    category: "Software Engineering & Full-Stack",
    shortDescription: "Full-stack task management system with ASP.NET Core backend, frontend, complete UML diagrams (ArgoUML), and Jira docs.",
    fullDescription: "Smart Project Task Management combines a full-stack ASP.NET Core backend API and web frontend with full software engineering design artifacts including Use Case, Class, Activity, and Sequence UML diagrams (ArgoUML), Jira tracking screenshots, and comprehensive project reports.",
    image: "assets/images/project-deacons.svg",
    technologies: ["C#", "ASP.NET Core", "HTML5", "CSS3", "JavaScript", "UML", "Jira"],
    features: [
      "ASP.NET Core REST API Backend with Controllers, Data & Services",
      "Web Frontend for Project & Task Tracking",
      "Complete UML Suite (Use Case, Class, Activity, Sequence Diagrams)",
      "Jira Sprint Tracking Screenshots & Final PDF Reports"
    ],
    github: "https://github.com/Philo25Waheed/Smart-Project-Task-Management",
    demo: null,
    status: "Completed"
  },
  {
    id: "pc-builder",
    title: "PC Builder & E-Commerce",
    category: "Web Application & E-Commerce",
    shortDescription: "Laravel 12 custom PC building and e-commerce platform with compatibility checks, FPS estimation, and PDF quotations.",
    fullDescription: "An intelligent e-commerce and custom PC building platform built with Laravel 12, PHP, and MySQL. It features real-time hardware compatibility validation, CPU/GPU bottleneck analytics, game FPS estimation, electricity cost calculator, BNPL installments, PDF quotations with QR codes, and social banner export.",
    image: "img/pc-builder.png",
    technologies: ["Laravel 12", "PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
    features: [
      "Real-Time Component Compatibility Validation",
      "CPU/GPU Bottleneck Analytics & Game FPS Estimation",
      "Electricity Cost & BNPL Installment Calculator",
      "PDF Quotations with Embedded QR Code",
      "Full Shopping Cart & E-Commerce Order Flow"
    ],
    github: "https://github.com/Philo25Waheed/PC-Builder",
    demo: null,
    status: "Completed / Production-Ready"
  },
  {
    id: "erp-system",
    title: "ERP & E-Commerce System",
    category: "Backend & Web System",
    shortDescription: "Comprehensive Laravel 12 ERP and e-commerce suite covering inventory, sales, accounting, HR, and detailed reporting.",
    fullDescription: "This Enterprise Resource Planning (ERP) and e-commerce platform built with Laravel 12 provides a unified web interface to manage essential business operations including inventory tracking, sales workflows, accounting, human resources, and detailed business reports backed by MySQL.",
    image: "img/ERP-system.png",
    technologies: ["Laravel 12", "PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
    features: [
      "Centralized Business Data Dashboard",
      "Inventory & Stock Management",
      "Sales, Accounting & Transaction Logging",
      "HR & Department Workflow Organization",
      "Structured Report Generation"
    ],
    github: "https://github.com/Philo25Waheed/ERP_System",
    demo: null,
    status: "Active Repository"
  },
  {
    id: "fitzone",
    title: "FitZone System",
    category: "Health & Fitness",
    shortDescription: "Multi-page fitness and nutrition web platform with workout streak tracking, calorie calculator, and PHP/SQLite APIs.",
    fullDescription: "FitZone is a multi-page fitness and nutrition platform combining a modern neon-cyberpunk interface with PHP backend APIs and SQLite database support. Features workout streak tracking, calorie calculator, exercise and meal catalogs, user profiles, and progress tracking.",
    image: "img/fitzone.png",
    technologies: ["PHP", "SQLite", "HTML5", "CSS3", "JavaScript"],
    features: [
      "Workout Streak Tracking & Calorie Calculator",
      "Exercises, Training Plans & Meals Catalogs",
      "PHP REST Endpoints for Auth, Progress & Profile",
      "Responsive Neon-Cyberpunk UI Design"
    ],
    github: "https://github.com/Philo25Waheed/FitZone-System",
    demo: "https://fit-zone-system.vercel.app",
    status: "Live Demo"
  },
  {
    id: "ai-search-game-agents",
    title: "AI Search & Game Agents",
    category: "Artificial Intelligence (Python)",
    shortDescription: "Python AI suite featuring Maze Search (BFS vs A*), Chess with Minimax AI & GUI, and Pacman AI with benchmarks & tests.",
    fullDescription: "A curated collection of Python artificial intelligence projects exploring graph search algorithms, adversarial game-playing agents, automated benchmarking, and unit testing. Includes BFS vs A* maze pathfinding, an interactive Chess engine powered by Minimax AI, and a Pacman AI benchmark suite with unit tests.",
    image: "img/ai-chess.png",
    technologies: ["Python", "BFS", "A*", "Minimax", "Jupyter", "Pytest"],
    features: [
      "Maze Pathfinding comparing BFS vs A* with visual solution comparisons",
      "Interactive Chess Game with custom engine & Minimax AI opponent",
      "Pacman AI Agents with automated benchmarking & CSV/Markdown reports",
      "Unit test suite covering AI algorithm correctness"
    ],
    github: "https://github.com/Philo25Waheed/AI-Search-and-Game-Agents",
    demo: null,
    status: "Completed"
  },
  {
    id: "blacksite-fallen",
    title: "BLACKSITE: FALLEN (2042)",
    category: "Game Development (Python / Pygame)",
    shortDescription: "2D tactical action, run & gun, and stealth shooter built with Python 3 and Pygame-ce featuring 5 weapons and a story campaign.",
    fullDescription: "Set in 2042 inside a quarantined underground military facility, BLACKSITE: FALLEN is a 2D tactical action and stealth shooter built with Python 3 and Pygame-ce. Features delta-time movement, stamina-governed sprinting, crouching, 5 distinct weapons, AI perception & state machines, 5 story missions, a boss fight, save system, and unit tests.",
    image: "assets/images/project-racegame.svg",
    technologies: ["Python 3", "Pygame-ce", "AI State Machine", "Game Dev", "Pytest"],
    features: [
      "5 Fully Functional Weapons with unique recoil and noise footprints",
      "Stealth & Combat AI with Perception & State Machines",
      "5 Campaign Missions, Dialogue System & Boss Encounter",
      "Save/Load System, Custom Audio Generator & Windows Build Script"
    ],
    github: "https://github.com/Philo25Waheed/BLACKSITE-FALLEN",
    demo: null,
    status: "Completed"
  },
  {
    id: "gb-corp-race-game",
    title: "GB Corp Race Game",
    category: "Gamified Corporate Web Platform",
    shortDescription: "Interactive gamified corporate car racing and challenge web app for team competitions, real-time quizzes, and live leaderboards.",
    fullDescription: "GB Corp Race Game is an interactive gamified web platform developed for corporate team engagement. Built with PHP, MySQL, and modular JavaScript, it features a real-time multi-lane highway racing simulation, anti-cheat quiz engine, 10s TTL micro-caching, admin dashboard with bulk Excel import, and live department podiums.",
    image: "img/gb-race-game.png",
    technologies: ["PHP", "MySQL", "JavaScript ES6+", "HTML5 Canvas", "CSS3"],
    features: [
      "Dynamic Multi-Lane Highway Racing Engine",
      "Live Department Leaderboards & Podium Rankings",
      "Interactive Quiz Engine with Anti-Cheat Validation",
      "File Micro-Caching (10s TTL) & Admin Dashboard",
      "Dual Language Support (Arabic & English)"
    ],
    github: "https://github.com/Philo25Waheed/GB-Corp_Race_Game",
    demo: null,
    status: "Completed / Production-Ready"
  },
  {
    id: "orbit-defender",
    title: "Orbit Defender & Pulse Shift",
    category: "Game Development (Python / Pygame)",
    shortDescription: "Arcade games built with Python and Pygame featuring clean state management, custom sound effects, reports, and screenshots.",
    fullDescription: "A Python/Pygame arcade games repository containing Orbit Defender and Pulse Shift. Both feature modular game loops (`main.py`, `gameplay.py`, `drawing.py`, `ui_and_states.py`, `sounds.py`), custom sound effects, gameplay screenshots, and full PDF/Markdown documentation reports.",
    image: "img/orbit-defender.png",
    technologies: ["Python", "Pygame", "Arcade Game", "Game States", "Audio"],
    features: [
      "Two Complete Arcade Games: Orbit Defender & Pulse Shift",
      "Clean Separation of Gameplay, Drawing, UI States & Audio",
      "Custom Sound Effects & Visual Feedback",
      "Complete Project Documentation Reports (MD & PDF)"
    ],
    github: "https://github.com/Philo25Waheed/Orbit-Defender",
    demo: null,
    status: "Completed"
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = projectsData;
}
