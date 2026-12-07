export const TRAVEL_COUNTRIES = [
  { id: 'malaysia', name: 'Malaysia' },
  { id: 'singapore', name: 'Singapore' },
  { id: 'japan', name: 'Japan' },
  { id: 'bahamas', name: 'Bahamas' },
  { id: 'france', name: 'France' },
  { id: 'italy', name: 'Italy' },
  { id: 'uk', name: 'UK' },
  { id: 'spain', name: 'Spain' },
  { id: 'canada', name: 'Canada' },
  { id: 'monaco', name: 'Monaco' },
];

export const TRAVEL_PREVIEW = {
  title: 'Travel',
  intro:
    "I've been to 10 countries: Malaysia, Singapore, Japan, Bahamas, France, Italy, UK, Spain, Canada, and Monaco!",
  hint: 'Photos from the UK and France so far.',
};

export const UK_TRAVEL_PHOTOS = [
  {
    id: 'uk-double-decker',
    title: 'Red bus day',
    image: '/travel/uk/london-double-decker.png',
    blurb:
      'My favorite thing in London, aside from the British accents, was the double-decker buses. It was unreal seeing them with my own eyes!',
    date: 'Winter 2024',
  },
  {
    id: 'uk-chinatown',
    title: 'Chinatown at night',
    image: '/travel/uk/london-chinatown.png',
    blurb:
      'It was amazing to see Chinatown and feel familiar culture all around. I had dim sum and it was great, and I even spotted this red telephone booth with Chinatown written on it.',
    date: 'Winter 2024',
  },
  {
    id: 'uk-big-ben',
    title: 'Sunset at Big Ben',
    image: '/travel/uk/london-big-ben.png',
    blurb:
      'I was lucky to get this beautiful picture right at sunset in front of Big Ben. It was incredible seeing it in person.',
    date: 'Winter 2024',
  },
];

export const FRANCE_TRAVEL_PHOTOS = [
  {
    id: 'france-eiffel',
    title: 'Eiffel Tower at night',
    image: '/travel/france/paris-eiffel-tower.png',
    blurb:
      'A magical night in Paris. The Eiffel Tower was glowing gold over the Seine, and I loved watching the lights ripple on the water from the bridge.',
    date: 'Winter 2024',
  },
  {
    id: 'france-rouen',
    title: 'Rouen square',
    image: '/travel/france/rouen-square.png',
    blurb:
      'Sunny afternoon in Rouen. The half-timbered houses and cobblestones looked like a storybook, and the church spire peeking over the rooftops was the perfect backdrop.',
    date: 'Winter 2024',
  },
];

const COUNTRY_PHOTOS = {
  france: FRANCE_TRAVEL_PHOTOS,
  uk: UK_TRAVEL_PHOTOS,
};

const travelPhotoFile = (photo) => ({
  id: photo.id,
  name: `${photo.title}.photo`,
  type: 'file',
  fileType: 'Travel photo',
  date: photo.date,
  data: photo,
});

const countryFolder = ({ id, name, photos = [] }) => ({
  id,
  name,
  type: 'folder',
  ...(photos.length === 0
    ? {
        preview: {
          title: name,
          intro: 'Photos coming soon. Check back for snapshots from this trip.',
        },
      }
    : {}),
  children: photos.map(travelPhotoFile),
});

export const hobbies = [
  {
    id: 'art',
    title: 'Art',
    summary: 'Painting and drawing are my favorite ways to unwind and experiment with color.',
  },
  {
    id: 'legos',
    title: 'Legos',
    summary: 'Building sets is my hands-on break from the keyboard.',
  },
  {
    id: 'word-games',
    title: 'Word Games',
    summary: 'Puzzles and word games keep my brain warm between coding sessions.',
  },
];

const hobbyFile = (h) => ({
  id: h.id,
  name: `${h.title}.hobby`,
  type: 'file',
  fileType: 'Hobby file',
  data: h,
});

// Only countries with photos get a folder; the rest are listed in the Travel note.
const countryFolders = TRAVEL_COUNTRIES.filter((c) => COUNTRY_PHOTOS[c.id]).map((country) =>
  countryFolder({ ...country, photos: COUNTRY_PHOTOS[country.id] }),
);

export const travelFolder = {
  id: 'travel',
  name: 'Travel',
  type: 'folder',
  collapsible: true,
  preview: TRAVEL_PREVIEW,
  children: countryFolders,
};

export const hobbiesExplorerTree = {
  id: 'hobbies-root',
  name: 'Hobbies',
  type: 'folder',
  children: [hobbyFile(hobbies[0]), hobbyFile(hobbies[1]), travelFolder, hobbyFile(hobbies[2])],
};
