export const DESKTOP_TOPICS = [
  { id: 'about', label: 'About Me', path: '/about', dateModified: '5/20/2026 3:15 PM' },
  { id: 'projects', label: 'Projects', path: '/projects', dateModified: '5/18/2026 8:42 PM' },
  { id: 'experience', label: 'Experience', path: '/experience', dateModified: '5/15/2026 1:30 PM' },
  { id: 'hobbies', label: 'Hobbies', path: '/hobbies', dateModified: '5/22/2026 4:00 PM' },
  { id: 'contact', label: 'Contact', path: '/contact', dateModified: '5/10/2026 9:00 AM' },
];

export const getTopicByPath = (path) => DESKTOP_TOPICS.find((t) => t.path === path);
