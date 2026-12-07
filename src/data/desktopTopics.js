export const DESKTOP_TOPICS = [
  { id: 'about', label: 'About Me', path: '/about', summary: 'Bio and skills' },
  { id: 'projects', label: 'Projects', path: '/projects', summary: 'Course, team and hackathon projects' },
  { id: 'experience', label: 'Experience', path: '/experience', summary: 'Internships, leadership, teaching' },
  { id: 'hobbies', label: 'Hobbies', path: '/hobbies', summary: 'Art, Legos, travel photos, word games' },
  { id: 'contact', label: 'Contact', path: '/contact', summary: 'Send me a message' },
];

export const getTopicByPath = (path) => DESKTOP_TOPICS.find((t) => t.path === path);
