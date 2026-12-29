// Everything the site says lives here. Edit this file to swap projects, jobs or links.

export type Block = {
  title: string;
  color: string;
  /** one or two short lines, shown on hover */
  text: string[];
  about?: string;
  year?: string;
  role?: string;
  when?: string;
  stack?: string;
  numbers?: string;
  links?: Record<string, string>;
};

// The top layer. Up to 6 blocks, in this order. Clicking one opens a card.
// text = one or two short lines shown on hover. Leave out stack, numbers or links and that row disappears.
export const PROJECTS: Block[] = [
  {
    title: 'Sunny',
    year: '2026',
    color: '#c2477f',
    text: ['An alarm that won’t stop', 'until you get up.'],
    about:
      'An iPhone alarm that only turns off when you get up and tap a sticker across the room. I co-founded it and took it from an idea to a launch at UCLA.',
    stack: 'Swift, SwiftUI, Core NFC, WidgetKit',
    numbers: '1,000+ downloads, 100+ stickers sold',
    links: {
      'app store': 'https://apps.apple.com/us/app/sunny-good-morning/id6766795815',
      website: 'https://sunnyalarm.app',
      code: 'https://github.com/navyarawal/sunny-good-morning',
    },
  },
  {
    title: 'VEX Event Intelligence',
    year: '2026',
    color: '#5c9a45',
    text: ['Repairs robotics tournament', 'schedules live.'],
    about:
      'An AI agent that helps run VEX robotics tournaments. It pulls in live event data, repairs the schedule when it breaks, and has a tool for each of four roles. I built it on my own.',
    stack: 'Palantir Foundry, AIP, RobotEvents API',
    links: { demo: 'https://youtu.be/m1mBAiaWj4M' },
  },
  {
    title: 'PhosphoBuddy',
    year: '2024–25',
    color: '#c98f27',
    text: ['Cleans wastewater', 'with duckweed.'],
    about:
      'A filter that pulls phosphorus out of wastewater in three layers: duckweed, biochar, and a protein that grabs phosphate. I led the hardware.',
    stack: '3D-printed columns, PstS protein on resin beads, UV/VIS testing',
    numbers: 'About 88% of phosphorus removed, 1st at CCCSEF and at UC Berkeley’s bioengineering competition',
    links: { poster: '/documents/phosphobuddy/research-week-presentation-poster.pdf' },
  },
  {
    title: 'CoTrade',
    year: '2026, ongoing',
    color: '#6b56c4',
    text: ['Scores the stock trades', 'Congress makes.'],
    about:
      'Members of Congress have to disclose their stock trades, but the filings are hard to read. This scores each trade by sentiment. I lead it with UCLA’s AWS Cloud Club.',
    stack: 'React, Amazon Bedrock, AWS',
  },
  {
    title: 'Osteosarcoma CNN',
    year: '2023',
    color: '#3474cc',
    text: ['Reads bone cancer slides.'],
    about:
      'A small neural network that sorts bone cancer slides into tumor, dead tumor, and healthy tissue. The big models kept running out of memory, so I built one that didn’t.',
    stack: 'Python, TensorFlow, Keras, scikit-learn',
    numbers: '82% accuracy, 12 layers, 1,144 images',
    links: {
      paper: '/documents/osteosarcoma-cnn/osteosarcoma-research-paper.pdf',
      code: 'https://github.com/navyarawal/Osteosarcoma_Detection',
    },
  },
  {
    title: 'Rookie Robotics',
    year: '2022–25',
    color: '#1f978d',
    text: ['Robotics programs at', 'four schools in Nepal.'],
    about:
      'Robotics programs for schools in Nepal that had no equipment. I raised the money, wrote the curriculum, trained the teachers and taught the first workshop.',
    stack: 'LEGO SPIKE kits and a curriculum from scratch',
    numbers: '4 schools, 200+ students, $5,000+ raised, Girl Scouts Gold Award',
  },
];
// The bottom layer. Up to 4 blocks; the first is the biggest.
export const WORK: Block[] = [
  {
    title: 'Cisco',
    color: '#b5652e',
    text: ['Embedded software,', 'summer 2027.'],
    role: 'Software engineer intern, embedded systems',
    when: 'June to September 2027',
  },
  {
    title: 'Kyrah.AI',
    color: '#b98a2f',
    text: ['AI and software', 'engineering, 2026.'],
    about:
      'An app for emotional well-being. I built voice-to-text journaling, a button that gives you AI feedback on an entry, and the tests the AI’s answers go through before every release.',
    role: 'AI product and software engineering intern',
    when: 'July to October 2026',
    stack: 'Web Speech API, LLMs, full-stack web',
  },
  {
    title: 'NeuroLeap',
    color: '#a3573d',
    text: ['Backend data', 'engineering, 2026.'],
    about:
      'Neurodevelopmental assessment tools. I built an API that streams health data from devices into a database, then redesigned the database so it stayed fast as it grew.',
    role: 'Backend data engineering intern',
    when: 'January to June 2026',
    stack: 'Go, REST APIs, Oracle',
  },
  {
    title: 'Amplify Analytix',
    color: '#94753f',
    text: ['Analytics consulting,', '2023–24.'],
    about:
      'Data consulting. I dug through large client datasets, built dashboards and models of what drives revenue, and explained it all to people who don’t work with data.',
    role: 'Analytics consulting intern',
    when: 'June 2023 to June 2024',
    stack: 'SQL, dashboards, predictive models',
  },
];
// datasheet only
export const ALSO = [
  ['Matson Logistics Analysis', '2026'],
  ['BioBark & MethanBotics', '2024–25'],
  ['Forest Health CNN', '2023–24'],
];
export const ALSOWORK = [
  ['Tri-Valley Robotics', 'Director of operations and partnerships'],
  ['Magikid Robotics', 'Program operations lead'],
];
// the first two lines are your majors, the last is the two-word bit
export const ABOUT = ['Electrical Engineering &', 'Computer Science @ UCLA', 'entrepreneurial & hands-on'];
export const CONTACT = [
  ['navyarawal@g.ucla.edu', 'mailto:navyarawal@g.ucla.edu'],
  ['linkedin', 'https://www.linkedin.com/in/navya-rawal/'],
  ['(650) 709-9042', 'tel:+16507099042'],
];
export const RESUME = '/resume/navya-rawal-resume.pdf';
// printed on the lid
export const ETCH = ['NAVYA RAWAL']; // up to 3 lines

/** the bit after the # in a card's address, e.g. "sunny" */
export const slug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z]+/g, '-')
    .replace(/-$/, '');
