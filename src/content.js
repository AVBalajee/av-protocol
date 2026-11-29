export const profile={name:'Balajee A V',role:'Java Product Engineer',location:'Bengaluru, Karnataka, India',company:'Tata Consultancy Services',intro:'Looking for a Java Product Engineer who delivers high-performance, scalable systems? Let’s connect and build something exceptional together.',linkedin:'https://linkedin.com/in/balajeevg-techclog',github:'https://github.com/AVBalajee',email:'balajeevg@gmail.com',medium:'https://medium.com/@balajeevg',resume:'/Balajee_CV.pdf',original:'https://avbalajee.vercel.app/',status:'OPEN_TO_WORK',availability:'IMMEDIATE'};
export const metrics=[['3','YEARS ACTIVE'],['10','FEATURES DELIVERED'],['40%','RESPONSE TIME REDUCTION'],['99%','UPTIME SLA']];
export const experience={period:'AUG 2023 — PRESENT · 3 YEARS',role:'JAVA PRODUCT ENGINEER',company:'TATA CONSULTANCY SERVICES · BENGALURU, INDIA',points:["Led and mentored a team of 6+ backend engineers delivering Core Banking and Trade Finance solutions using Java and Spring Boot.", "Delivered 50+ user stories across Core Banking, Trade Finance, Lending, and Retail Banking modules from design to production deployment.", "Resolved 300+ production defects through root cause analysis, improving system stability and maintaining 99.9% application availability.", "Integrated 10+ Superset analytics dashboards and automated backend workflows, reducing manual operational effort by 20–25%.", "Managed cross-functional collaboration across backend, QA, DevOps, and business teams, reducing production escalations by 15%.", "Recognized with 3000 Gems – JAVA Hackathon (Jan 2026) and Winner – TCS AI Hackathon (Sep 2025).", "Developed and enhanced Core Banking and Trade Finance modules serving 3+ global banking clients handling high-value financial transactions.", "Built 7+ backend features using Java, Struts, REST APIs, and SQL, improving processing efficiency by 20%.", "Optimized SQL queries and backend logic, reducing response time by 25% for critical trade operations.", "Coordinated cross-functional releases across development, testing, and operations teams, ensuring smooth deployments and 99.9% system availability."],stack:['JAVA','SPRING BOOT','JQUERY','ORACLE','JENKINS','STRUTS']};
export const sourceSkills=[
  { icon: '☕', sym: 'JAVA', name: 'JAVA ECOSYSTEM', desc: 'Core Java, Java 8–17 features, OOP, concurrency, collections, JVM optimization, and performance tuning.', pct: 95, chg: '+2.4%', tags: ['JAVA 17', 'STREAMS', 'LAMBDA', 'JVM'] },
  { icon: '🌱', sym: 'SPRG', name: 'SPRING FRAMEWORK', desc: 'Spring Boot, Spring MVC, Spring Security, Spring Data JPA — building scalable REST APIs and microservices.', pct: 90, chg: '+1.8%', tags: ['SPRING BOOT', 'SECURITY', 'JPA', 'REST'] },
  { icon: '🐘', sym: 'DATA', name: 'DATABASES', desc: 'PostgreSQL, MySQL, MongoDB — schema design, query optimization, indexing, and transaction management.', pct: 85, chg: '+1.1%', tags: ['POSTGRESQL', 'MYSQL', 'MONGODB', 'REDIS'] },
  { icon: '⚡', sym: 'MSGQ', name: 'MESSAGING & EVENTS', desc: 'Apache Kafka, RabbitMQ — event-driven architecture, pub/sub patterns, and asynchronous processing.', pct: 80, chg: '-0.5%', red: true, tags: ['KAFKA', 'RABBITMQ', 'EVENT-DRIVEN'] },
  { icon: '🐳', sym: 'CLD', name: 'DEVOPS & CLOUD', desc: 'Docker, Kubernetes, CI/CD pipelines, AWS services — containerization and cloud-native deployment.', pct: 82, chg: '+2.7%', tags: ['DOCKER', 'K8S', 'AWS', 'CI/CD'] },
  { icon: '🔧', sym: 'ARCH', name: 'ARCHITECTURE', desc: 'Microservices design, DDD, clean architecture, SOLID principles, system design patterns.', pct: 88, chg: '+3.2%', tags: ['MICROSERVICES', 'DDD', 'SOLID', 'DESIGN PATTERNS'] },
];
export const skills=sourceSkills.map(s=>[s.name,s.tags]);
export const sourceProjects=[
  { num: '01', tag: 'MICROSERVICES · FINTECH', name: 'PAYMENT GATEWAY ENGINE', desc: 'High-throughput payment processing microservice built with Spring Boot. Handles concurrent transactions with idempotency, retry logic, and distributed tracing via Zipkin.', tags: ['JAVA 17', 'SPRING BOOT', 'KAFKA', 'REDIS', 'POSTGRESQL'] },
  { num: '02', tag: 'BACKEND · E-COMMERCE', name: 'INVENTORY MANAGEMENT SYSTEM', desc: 'Real-time inventory tracking with event sourcing. Integrated with multiple warehouse APIs and provided live stock updates using Server-Sent Events and WebSockets.', tags: ['SPRING BOOT', 'WEBSOCKETS', 'MONGODB', 'DOCKER'] },
  { num: '03', tag: 'API · SECURITY', name: 'UNIFIED AUTH SERVICE', desc: 'Centralized authentication and authorization microservice supporting OAuth2, JWT, RBAC, and multi-tenant isolation. Rate-limited with 99.9% uptime SLA.', tags: ['SPRING SECURITY', 'OAUTH2', 'JWT', 'REDIS'] },
  { num: '04', tag: 'DATA PIPELINE · ANALYTICS', name: 'REAL-TIME DATA AGGREGATOR', desc: 'Stream processing engine consuming Kafka topics, transforming data via Spring Batch, and storing aggregated analytics in PostgreSQL with scheduled reporting.', tags: ['KAFKA STREAMS', 'SPRING BATCH', 'POSTGRESQL', 'AWS S3'] },
];
export const projects=sourceProjects.map(p=>({...p,number:p.num,stack:p.tags,detail:p.desc}));
export const sourceTickers=[
  { sym: 'JAVA', val: '98.40', chg: '+2.4%', red: false },
  { sym: 'SPRING', val: '87.20', chg: '+1.8%', red: false },
  { sym: 'MICROSERVICES', val: '95.60', chg: '+3.2%', red: false },
  { sym: 'KAFKA', val: '76.50', chg: '-0.5%', red: true },
  { sym: 'POSTGRESQL', val: '82.30', chg: '+1.1%', red: false },
  { sym: 'DOCKER', val: '91.10', chg: '+2.7%', red: false },
  { sym: 'KUBERNETES', val: '88.70', chg: '+4.3%', red: false },
  { sym: 'GCP', val: '94.00', chg: '+1.6%', red: false },
  { sym: 'GIT', val: '99.00', chg: '+0.3%', red: false },
  { sym: 'REST_API', val: '96.80', chg: '+2.1%', red: false },
];
export const sourceStatus=[
  { sym: 'BALAJEE.AV', val: '★ TOP ENGINEER', gold: true },
  { sym: 'STATUS', val: 'OPEN_TO_WORK' },
  { sym: 'LOCATION', val: 'BENGALURU' },
  { sym: 'SPECIALTY', val: 'JAVA · SPRING · MICROSERVICES' },
  { sym: 'EXPERIENCE', val: '3 YEARS' },
  { sym: 'AVAILABILITY', val: 'IMMEDIATE', green: true },
];
export const awards=[['JAN 2026','3000 Gems','JAVA Hackathon'],['SEP 2025','Winner','TCS AI Hackathon']];
export const writing=[];
export const blogFeed='https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@balajeevg';
