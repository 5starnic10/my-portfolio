export const projects = [
  {
    id: 'fafsa',
    title: 'FAFSA Friends',
    description:
      'A mobile app that simplifies the FAFSA process for first-gen and low-income students using React Native and Streamlit. Integrated Google Cloud Vision and Firebase for secure authentication and data handling. Built at PearlHacks 2025.',
    technologies: ['React Native', 'Streamlit', 'Firebase', 'Google Cloud Vision'],
    github: 'https://github.com/sandra2j/pearlhacks2025',
    figma:
      'https://www.figma.com/proto/X0l8IHIX9e5cZAQiezgNIT/pearlhacks2025?node-id=44-101&p=f&t=vZKlBFdIpU370oDc-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=44%3A101',
    image: '/fafsafriends.png',
    date: 'Mar 2025',
  },
  {
    id: 'ecoquest',
    title: 'EcoQuest',
    description:
      'An iOS app to help users plan efficient, sustainable routes by combining walking, biking, and bus travel. Built with Swift, MapKit, and CoreLocation at Hack NC State 2025.',
    technologies: ['Swift', 'MapKit', 'CoreLocation', 'Figma'],
    github: 'https://github.com/sohini1728/EcoQuest',
    figma:
      'https://www.figma.com/proto/mGEfkPLVQURDbH6kKgtBgu/EcoQuest?node-id=3-4&p=f&t=ljCrA7TZnyOHkrGi-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A4',
    image: '/Ecoquest.png',
    date: 'Apr 2025',
  },
  {
    id: 'secure',
    title: 'Project Secure',
    description:
      'A discreet, customizable safety app that looks like a food ordering service but lets users quietly get help. Java command-line simulation for core features. Built at HackNC 2024.',
    technologies: ['Java', 'Figma'],
    github: 'https://github.com/spanja05/HackNC24',
    figma:
      'https://www.figma.com/proto/ydH8MV2CRbsh9ANxqeuujk/Project-Secure?node-id=22-55&p=f&t=CrHr8v0ZyGzeX9D9-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A32',
    image: '/projectsecure.png',
    date: 'Oct 2024',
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
