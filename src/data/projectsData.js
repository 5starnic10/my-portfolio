export const projects = [
  {
    id: 'coffeemaker-cicd',
    title: 'CoffeeMaker CI/CD Pipeline',
    context: 'DevOps course project · Team of 3',
    description:
      'A release pipeline for the CoffeeMaker API: every pull request is linted and tested, releases are tagged automatically, and production uses blue/green Docker deploys. I owned the staging environment.',
    bullets: [
      'Wrote the Ansible playbook that provisions the staging server end to end (Node.js, npm ci from the lockfile, PM2 restart on crash and reboot), so the environment rebuilds identically every time.',
      'Kept credentials out of the repo by injecting the API key from GitHub Secrets at deploy time, with no_log so it never shows up in Ansible output.',
      'Teammates built the PR checks (ESLint, Jest, ansible-lint), the release trigger, and the blue/green Docker deploy.',
    ],
    technologies: ['Ansible', 'GitHub Actions', 'Docker', 'Node.js'],
    date: 'Dec 2026',
    caseStudy: '/case-study/coffeemaker-cicd',
  },
  {
    id: 'wolfcafe',
    title: 'WolfCafe Ordering System',
    context: 'Software Engineering course project · Team of 5',
    description:
      'A full-stack café ordering system where customers browse the menu and place orders, and staff and admins manage the menu, orders and users.',
    bullets: [
      'Built the customer ordering flow in React (browse menu, add items to an order, place it) and the order-history page showing current and past orders, connected to Spring Boot REST APIs with JWT role-based login.',
      'Set up automated frontend testing from scratch with React Testing Library, writing the first test suites for login, navigation, and the app shell so the team could run UI tests with one command.',
      "Wrote design documents (UML class diagrams, wireframes, REST endpoint designs) and the Users' Guide; worked in iterations with GitHub Issues, pull-request reviews, and code inspections.",
    ],
    technologies: ['Java', 'Spring Boot', 'React', 'MySQL', 'JWT'],
    date: 'Nov 2025',
  },
  {
    id: 'coffeemaker',
    title: 'CoffeeMaker Web App',
    context: 'Software Engineering course project · Individual',
    description: 'Bug fixes and a new feature for an existing Spring Boot + React recipe and inventory app.',
    bullets: [
      'Diagnosed and fixed 4 defects in an existing Spring Boot app, including recipes saving as NULL in the database and brewing subtracting the wrong ingredient from inventory.',
      'Implemented the "make recipe" feature end to end: service, controller, and JUnit tests on the backend (23 files) and the matching React page on the frontend.',
    ],
    technologies: ['Java', 'Spring Boot', 'React', 'JUnit'],
    date: 'Oct 2025',
  },
  {
    id: 'fafsa',
    title: 'FAFSA Friends',
    context: 'PearlHacks 2025 · Built in 24 hours',
    description:
      'A cross-platform app that walks first-gen and low-income students through the FAFSA step by step, with Firebase Authentication and a Gemini-powered chatbot for financial aid questions. Tested with 20 users.',
    technologies: ['React Native', 'TypeScript', 'Firebase', 'Gemini API'],
    github: 'https://github.com/sandra2j/pearlhacks2025',
    figma:
      'https://www.figma.com/proto/X0l8IHIX9e5cZAQiezgNIT/pearlhacks2025?node-id=44-101&p=f&t=vZKlBFdIpU370oDc-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=44%3A101',
    image: '/fafsafriends.png',
    date: 'Feb 2025',
  },
  {
    id: 'ecoquest',
    title: 'EcoQuest',
    context: 'Hack NC State 2025 · Team of 4',
    description:
      'An iOS app to help users plan efficient, sustainable routes by combining walking, biking, and bus travel. Built with Swift, MapKit, and CoreLocation.',
    technologies: ['Swift', 'MapKit', 'CoreLocation', 'Figma'],
    github: 'https://github.com/sohini1728/EcoQuest',
    figma:
      'https://www.figma.com/proto/mGEfkPLVQURDbH6kKgtBgu/EcoQuest?node-id=3-4&p=f&t=ljCrA7TZnyOHkrGi-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A4',
    image: '/Ecoquest.png',
    date: 'Feb 2025',
  },
  {
    id: 'secure',
    title: 'Project Secure',
    context: 'HackNC 2024 · Team of 4',
    description:
      'A discreet, customizable safety app that looks like a food ordering service but lets users quietly get help. Java command-line simulation for core features.',
    technologies: ['Java', 'Figma'],
    github: 'https://github.com/spanja05/HackNC24',
    figma:
      'https://www.figma.com/proto/ydH8MV2CRbsh9ANxqeuujk/Project-Secure?node-id=22-55&p=f&t=CrHr8v0ZyGzeX9D9-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A32',
    image: '/projectsecure.png',
    date: 'Nov 2024',
  },
];

export const projectsExplorerTree = {
  id: 'projects-root',
  name: 'Projects',
  type: 'folder',
  children: projects.map((p) => ({
    id: p.id,
    name: `${p.title}.project`,
    type: 'file',
    fileType: 'Project file',
    date: p.date,
    data: p,
  })),
};
