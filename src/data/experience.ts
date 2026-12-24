import type { ImageMetadata } from 'astro';
import certificate2016 from '../assets/images/experience/2016-2021.png';

export type Item = {
  title: string;
  detail?: string;
  tags?: string[];
};

export type Entry = {
  id: string;
  label: string;
  year: string;
  age: number | [number, number];
  part?: string;
  edition?: string;
  items: Item[];
  scores?: { subject: string; percent: number }[];
  recognition?: { prefix: string; highlight: string }[];
  image?: { src: ImageMetadata; alt: string } | 'pending';
};

export const overview = {
  birthYear: 2004,
  startYear: 2016,
  endYear: 2026,
  quote:
    'Where failure collides with success, and success has yet to claim its place in the story. Still, progress keeps moving forward, and I keep growing with every step. The life of a kid driven by many passions,',
  quoteHighlight: 'chasing growth, not perfection',
  quoteEnd: ', and writing a story that is still unfolding.',
};

export const experience: Entry[] = [
  {
    id: 'range2016',
    label: '2016 – 2021',
    year: '2016 – 2021',
    age: [12, 17],
    image: { src: certificate2016, alt: 'My certificate of work experience from 2016 to 2021' },
    items: [
      { title: '5 Years of Corporate Experience' },
      { title: 'Youngest Voluntary Employee' },
      { title: 'Multiple Gained Experience' },
    ],
  },
  {
    id: 'y2016',
    label: '2016',
    year: '2016',
    age: 12,
    items: [
      { title: 'Best in Social Studies' },
      { title: 'Early Bird Award' },
      { title: 'Bug Bounty Hunter for Games' },
      { title: 'Class President', detail: 'Unanimous mandate' },
    ],
  },
  {
    id: 'y2017',
    label: '2017',
    year: '2017',
    age: 13,
    image: 'pending',
    items: [
      { title: 'Joined Basketball Club' },
      { title: 'Junior High PBA All-Star League', detail: 'Player of the game' },
    ],
  },
  {
    id: 'y2018',
    label: '2018',
    year: '2018',
    age: 14,
    items: [{ title: 'Best in Computer literacy' }, { title: 'Chosen for the Info Tech Award' }],
  },
  {
    id: 'y2019',
    label: '2019',
    year: '2019',
    age: 15,
    items: [
      { title: 'Cybersecurity Analyst', detail: 'Helped protect victims from stolen accounts.' },
      { title: 'Crypto Trader', detail: 'Learned trading using cryptocurrency.' },
      { title: '3D Modeler', detail: 'Built hard-surface 3D models' },
      {
        title: 'PLDT Bug Incident Report',
        detail:
          'During the experimentation, I accidentally bypassed the admin and immediately secured the system to ethically protect both sides.',
      },
      { title: 'Became a Club President in Computer Club' },
    ],
  },
  {
    id: 'y2020',
    label: '2020',
    year: '2020',
    age: 16,
    image: 'pending',
    items: [
      { title: 'Game Developer', detail: 'Built a simple game from scratch.' },
      { title: 'Front-End Developer', detail: 'Started my first Web Development career.' },
      { title: 'UI/UX Designer', detail: 'Learned to design web systems and interfaces.' },
      {
        title: 'Junior System Analyst',
        detail:
          'Contributed to an open-source project where my idea was compensated, and the earnings were invested into my personal project.',
      },
    ],
  },
  {
    id: 'y2021',
    label: '2021',
    year: '2021',
    age: 17,
    items: [
      { title: 'Freelancer', detail: 'Worked both locally and internationally.' },
      { title: 'Game Developer', detail: 'Continued improving game development.' },
      { title: 'Technical Writer', detail: 'Wrote documentation to support my projects.' },
      { title: 'Back-End Developer', detail: 'Learned APIs and databases.' },
      { title: 'Dev Support', detail: 'Assisted in system development for a private company.' },
      { title: 'Junior High', detail: 'Rank 1 Student.' },
    ],
  },
  {
    id: 'y2022',
    label: '2022',
    year: '2022',
    age: 18,
    items: [
      { title: 'System Architect', detail: 'Created my own web-based OS architecture.' },
      { title: 'Social Media Developer', detail: 'Built my own social media platform from scratch.' },
      {
        title: 'College Mentor',
        detail: 'Taught IT students to develop their own systems before graduating high school, as a side hustle.',
      },
      {
        title: 'Youngest Prodigy Developer',
        detail: 'Part of the Philippines’ Renowned IT Professional Community.',
      },
    ],
  },
  {
    id: 'y2023',
    label: '2023',
    year: '2023',
    age: 19,
    items: [
      { title: 'Psychology Student', detail: 'Studied human behavior to excel across fields.' },
      { title: 'Science Tech Competitor', detail: 'Competed at the National Science & Technology Fair (SHS).' },
      { title: 'AI Developer', detail: 'Developed an offline educational chatbot.' },
      { title: 'Lead Developer', detail: 'Led tech projects and built innovations in science and education.' },
      {
        title: 'Solo Research Competitor',
        detail: 'Competed in a 3-hour solo research challenge and delivered results under pressure.',
      },
      { title: 'Batangas Hackathon Import', detail: 'Selected as an elite participant in a competitive hackathon.' },
    ],
  },
  {
    id: 'y2024',
    label: '2024',
    year: '2024',
    age: 20,
    image: 'pending',
    items: [
      { title: 'Messenger Platform Creator', detail: 'Created my own messaging app.' },
      { title: 'Science Tech Competitor', detail: 'Returned to National Science & Technology Fair.' },
      { title: 'AI Developer', detail: 'Improved AI chatbot for offline education.' },
      {
        title: 'Hall of Fame Researcher',
        detail: 'Our research set a benchmark and was chosen as Research of the Year.',
      },
      { title: 'IoT Developer', detail: 'Developed smart systems.' },
      { title: 'Robotics Developer', detail: 'Built intelligent robots.' },
      { title: 'Research Platform Developer', detail: 'Built tools to help with research and collaboration.' },
      {
        title: 'BSIT Worldwide Admin & Mentor',
        detail: 'Became a mentor and admin for a global BSIT community with over 1 million+ students.',
      },
    ],
  },
  {
    id: 'y2024b',
    label: '2024 · Senior High',
    year: '2024',
    age: 20,
    part: 'Part II',
    edition: 'Senior High Edition',
    items: [
      { title: 'Graduated with High Honors under the STEM strand.' },
      {
        title: 'Hall of Fame Researcher',
        detail: 'Our research set a benchmark and was chosen as Research of the Year',
      },
    ],
    scores: [
      { subject: 'Work Immersion', percent: 99 },
      { subject: 'Media and Information Literacy', percent: 98 },
      { subject: 'Earth Science', percent: 97 },
    ],
    recognition: [
      { prefix: 'Awarded', highlight: 'Best Speaker' },
      { prefix: 'Recognized as', highlight: 'Best Researcher' },
      { prefix: 'Honored as', highlight: 'Best Presenter' },
      { prefix: 'Featured in the', highlight: 'School Newspaper' },
      { prefix: 'Inducted as', highlight: 'Research Hall of Famer' },
      { prefix: 'Graduated With', highlight: 'High Honors' },
    ],
  },
  {
    id: 'y2025',
    label: '2025',
    year: '2025',
    age: 21,
    image: 'pending',
    items: [
      { title: 'First Formal International Work', detail: 'Started professional journey as Remote Int. W.' },
      { title: 'Data Analyst Student', detail: 'Diving into the world of data.' },
      { title: 'Data Science Student', detail: 'Exploring AI and data-driven development.' },
      { title: 'Computer Vision Creator', detail: 'Built my own AI-powered computer vision system.' },
      {
        title: 'AI Roboticist',
        detail: 'Created my first robot with',
        tags: ['Voice Recognition', 'Software Control', 'Artificial Intelligence'],
      },
    ],
  },
  {
    id: 'y2025b',
    label: '2025 · Part II',
    year: '2025',
    age: 21,
    part: 'Part II',
    image: 'pending',
    items: [
      { title: 'Passed', detail: 'Initial and Final Interview.' },
      { title: 'Completed', detail: 'Training in Administration and Accounting.' },
      {
        title: 'Promoted',
        detail: 'Head Admin, Contributed to multiple corporations by improving systems and reducing paperwork.',
      },
      {
        title: 'Government Documentation Experience',
        detail:
          'Managed papers for agencies such as SSS, PAG-IBIG, and PhilHealth, while assisting clients in resolving issues through multitasking.',
      },
      { title: 'Banking Support', detail: 'Provided support for institutions like Metrobank, PSBank, and others.' },
      { title: 'Corporate Support', detail: 'Assisted with processes involving companies such as Toyota and more.' },
      {
        title: 'Youngest Member of the Centralized Internal Officers',
        detail: 'Recognized for early leadership and organizational impact.',
      },
      {
        title: 'Victory Church',
        detail: 'Reconnected with God and met kind, inspiring people; an amazing spiritual experience.',
      },
    ],
  },
  {
    id: 'y2026',
    label: '2025 – 2026',
    year: '2025 – 2026',
    age: [21, 22],
    part: 'Part III',
    image: 'pending',
    items: [
      { title: 'Passed the Final Interview with the CEO and Vice President' },
      {
        title: 'Joined the IT Department',
        detail: 'Contributed to system improvements and organizational efficiency.',
      },
      {
        title: 'Lead System Engineer',
        detail:
          'Directed system development and successfully designed and implemented multiple full-stack corporate systems, built on PHP Laravel and MySQL as the core foundation.',
      },
      {
        title: 'AI Specialist',
        detail: 'Contributed to the field of AI, enhancing productivity and workflow processes.',
      },
      { title: 'Chosen by the Vice President', detail: 'Presented the company profile to a Toyota guest manager.' },
      {
        title: 'Invited to an AI Event',
        detail:
          'Met the group of Henry Sy and John C. Maxwell; a milestone experience connecting with highly intelligent founders at a young age.',
      },
      {
        title: 'Executive Meetings',
        detail: 'Invited to a project meeting at Chinabank’s main building, where I collaborated with top executives.',
      },
    ],
  },
];
