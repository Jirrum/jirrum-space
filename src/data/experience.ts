import type { ImageMetadata } from 'astro';
import certificate2016 from '../assets/images/experience/2016-2021.png';
import jackets2016 from '../assets/images/experience/2016-2021-la-salle-jackets.jpg';
import trading2019 from '../assets/images/experience/2019.jpg';
import building2019 from '../assets/images/experience/2019-3d-building.jpg';
import buildingMesh2019 from '../assets/images/experience/2019-3d-building-mesh.jpg';
import buildingSide2019 from '../assets/images/experience/2019-3d-building-side.jpg';
import buildingWireframe2019 from '../assets/images/experience/2019-3d-building-wireframe.jpg';
import ring2019 from '../assets/images/experience/2019-3d-ring.jpg';
import website2020 from '../assets/images/experience/2020.jpg';
import game2020 from '../assets/images/experience/2020-game.jpg';
import design2020 from '../assets/images/experience/2020-landing-page-design.jpg';
import honors2021 from '../assets/images/experience/2021.jpg';
import freelance2021 from '../assets/images/experience/2021-freelance.jpg';
import blender2021 from '../assets/images/experience/2021-blender.jpg';
import physics2021 from '../assets/images/experience/2021-physics.jpg';
import books2021 from '../assets/images/experience/2021-books.jpg';
import pages2021 from '../assets/images/experience/2021-handwritten-pages.jpg';
import figma2021 from '../assets/images/experience/2021-figma-design.jpg';
import carLanding2021 from '../assets/images/experience/2021-car-landing.jpg';
import os2022 from '../assets/images/experience/2022.jpg';
import assessment2022 from '../assets/images/experience/2022-post-assessment.jpg';
import streaming2022 from '../assets/images/experience/2022-streaming-clone.jpg';
import yenTech2022 from '../assets/images/experience/2022-yen-tech.jpg';
import lab2023 from '../assets/images/experience/2023-lab.jpg';
import fair2023 from '../assets/images/experience/2023-science-fair.jpg';
import shop2023 from '../assets/images/experience/2023-shop-place.jpg';
import friends2024 from '../assets/images/experience/2024-friends.jpg';
import vision2024 from '../assets/images/experience/2024-vision.jpg';
import detection2024 from '../assets/images/experience/2024-object-detection.jpg';
import oee2024 from '../assets/images/experience/2024-oee.jpg';
import messenger2024 from '../assets/images/experience/2024-messenger.jpg';
import messengerServer2024 from '../assets/images/experience/2024-messenger-server.jpg';
import network2024 from '../assets/images/experience/2024-packet-tracer.jpg';
import messengerDev2024 from '../assets/images/experience/2024-messenger-dev.jpg';
import irSensor2024 from '../assets/images/experience/2024-ir-sensor-device.jpg';
import aidea2024 from '../assets/images/experience/2024-aidea.jpg';
import jirrumSocial2024 from '../assets/images/experience/2024-jirrum-social.jpg';
import highHonors2024 from '../assets/images/experience/2024-high-honors.jpg';
import reportCard2024 from '../assets/images/experience/2024-report-card.jpg';
import presenter2024 from '../assets/images/experience/2024-presenter-certificate.jpg';
import training2024 from '../assets/images/experience/2024-in-service-training.jpg';
import newspaper2024 from '../assets/images/experience/2024-newspaper.jpg';
import poster2024 from '../assets/images/experience/2024-research-poster.jpg';
import campus2025 from '../assets/images/experience/2025.jpg';
import dataScience2025 from '../assets/images/experience/2025-data-science.jpg';
import hydroxen2025 from '../assets/images/experience/2025-hydroxen.jpg';
import faceTracker2025 from '../assets/images/experience/2025-mask-tracker.jpg';
import blenderMugs2025 from '../assets/images/experience/2025-blender-mugs.jpg';
import officeGroup2025 from '../assets/images/experience/2025-office-group.jpg';
import passwordPost2025 from '../assets/images/experience/2025-password-leak-post.jpg';
import training2025 from '../assets/images/experience/2025-training-passed.jpg';
import desk2025 from '../assets/images/experience/2025-part-2.jpg';
import meetingRoom2025 from '../assets/images/experience/2025-part-2-meeting-room.jpg';
import lobby2025 from '../assets/images/experience/2025-part-2-lobby.jpg';
import event2026 from '../assets/images/experience/2025-2026.jpg';
import aiEvent2026 from '../assets/images/experience/2025-2026-ai-event.jpg';
import meetup2026 from '../assets/images/experience/2025-2026-meetup.jpg';
import talk2026 from '../assets/images/experience/2025-2026-talk.jpg';
import jci2026 from '../assets/images/experience/2025-2026-jci.jpg';
import buildings2026 from '../assets/images/experience/2025-2026-buildings.jpg';
import designDesk2026 from '../assets/images/experience/2025-2026-design-desk.jpg';
import flight2026 from '../assets/images/experience/2025-2026-runway.jpg';
import cafe2026 from '../assets/images/experience/2025-2026-cafe-coding.jpg';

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
  images?: { src: ImageMetadata; alt: string }[] | 'pending';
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
    images: [
      { src: certificate2016, alt: 'My certificate of work experience from 2016 to 2021' },
      { src: jackets2016, alt: 'Four green and white De La Salle jackets laid out on a bed' },
    ],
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
    images: 'pending',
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
    images: [
      { src: trading2019, alt: 'A crypto trading dashboard on my laptop, showing my balance and deposits' },
      { src: building2019, alt: 'A 3D model of a building I made in Blender, standing on a patch of grass' },
      {
        src: buildingMesh2019,
        alt: 'A close-up of the building model’s walls, showing their faces and edges in Blender',
      },
      { src: buildingSide2019, alt: 'The building model from the side, with three spiral parts on its roof' },
      { src: buildingWireframe2019, alt: 'The building model in wireframe view, showing every edge' },
      { src: ring2019, alt: 'A 3D render of a gold ring with a pink gem, reflected on a glossy table' },
    ],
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
    images: [
      { src: website2020, alt: 'My first website on a monitor and a phone, with its code on a laptop' },
      { src: game2020, alt: 'The start screen of my cube game, with a score and a Play now button' },
      {
        src: design2020,
        alt: 'A landing page I designed for a car brand, with a red convertible, car thumbnails and its color palette',
      },
    ],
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
    images: [
      { src: honors2021, alt: 'Me holding my certificates, with a medal around my neck' },
      {
        src: freelance2021,
        alt: 'My freelance ad offering student prices for essays, design, web development and writing',
      },
      { src: blender2021, alt: 'A pink-lit 3D room I was modeling in Blender, with its material settings open' },
      {
        src: physics2021,
        alt: 'My handwritten physics problem on how long a falling object takes, next to my drawing pens',
      },
      {
        src: books2021,
        alt: 'My books and school folders on my bed, including a Korean writing workbook and self-help books',
      },
      { src: pages2021, alt: 'Pages of my handwriting on yellow pad paper, laid out across a dining table' },
      {
        src: figma2021,
        alt: 'A landing page I designed in Figma for an electric car brand, on my monitor',
      },
      {
        src: carLanding2021,
        alt: 'A sports car landing page I designed in Figma, with a red convertible, three colour options and my colour palette beside it',
      },
    ],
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
    images: [
      {
        src: os2022,
        alt: 'The web-based operating system I built, with open windows, app icons and a control center',
      },
      {
        src: assessment2022,
        alt: 'My post-assessment website for a senior high school, with its code open next to the login page',
      },
      {
        src: streaming2022,
        alt: 'A streaming site clone I built with SvelteKit, running in the browser next to its code',
      },
      { src: yenTech2022, alt: 'Yen Tech, a landing page I designed for a tech store, with a phone and a laptop' },
    ],
    items: [
      { title: 'System Architect', detail: 'Created my own web-based OS architecture.' },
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
    images: [
      {
        src: fair2023,
        alt: 'My research team and me holding certificates on stage at a science and technology fair',
      },
      { src: lab2023, alt: 'My laptop running my code in the school computer lab' },
      { src: shop2023, alt: 'Shop Place, an online tech store I built, with a watch deal and a row of gadgets' },
    ],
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
    images: [
      { src: friends2024, alt: 'A selfie with my classmates in our school uniforms and a traffic officer' },
      {
        src: vision2024,
        alt: 'My first computer vision project, using Python and OpenCV to detect me and my phone on camera',
      },
      {
        src: detection2024,
        alt: 'My desk at night, with my Python object detection code using YOLOv5 on the monitor',
      },
      {
        src: oee2024,
        alt: 'My OEE Charge System in its clear case, with the screen showing “OEE SYSTEM, CHARGING ON”',
      },
      {
        src: messenger2024,
        alt: 'My messaging app in the browser, with messages and people joining and leaving the chat',
      },
      {
        src: messengerServer2024,
        alt: 'My messaging app’s server running, logging people as they connect and the messages they send',
      },
      {
        src: messengerDev2024,
        alt: 'My messaging app’s code and server log on my monitor, with the chat open beside it',
      },
      {
        src: network2024,
        alt: 'A small network I built in Cisco Packet Tracer, with a router, two switches and five laptops pinging each other',
      },
      {
        src: irSensor2024,
        alt: 'My Automatic Disinfectant Spray: an infrared sensor, a battery and a switch wired onto the lid of a can',
      },
      {
        src: aidea2024,
        alt: 'Aidea V2, the AI chatbot our Grade 12 STEM group made, with example prompts to start a chat',
      },
      {
        src: jirrumSocial2024,
        alt: 'Jirrum Social, the social media app I designed, shown on a laptop and two phones with the line “Let’s change the world”',
      },
    ],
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
    images: [
      { src: highHonors2024, alt: 'My certificate for high honors in the first semester of school year 2023–2024' },
      { src: reportCard2024, alt: 'My senior high report card with my grades, and a Best Speaker ribbon on top' },
      {
        src: presenter2024,
        alt: 'My certificate for presenting AIdea, an AI assistant in Messenger, at a training for teachers',
      },
      { src: training2024, alt: 'The stage of the in-service training for teachers where I presented' },
      { src: newspaper2024, alt: 'An article about AIdea, my Messenger chatbot, in our school newspaper' },
      { src: poster2024, alt: 'Our research poster for AIdea, an AI assistant in Messenger, at a science fair' },
    ],
    items: [
      { title: 'Graduated with High Honors under the STEM strand.' },
      {
        title: 'Hall of Fame Researcher',
        detail: 'Our research set a benchmark and was chosen as Research of the Year',
      },
      { title: 'Became part of the National Science Expo team.' },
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
    images: [
      { src: campus2025, alt: 'Me standing on a lawn between tall glass office buildings' },
      {
        src: dataScience2025,
        alt: 'My study desk at night, with a data science course on the monitor and a physics book',
      },
      {
        src: hydroxen2025,
        alt: 'My device Hydroxen v1.0 showing a hazard warning on its LCD screen, with its LEDs lit in the dark',
      },
      {
        src: faceTracker2025,
        alt: 'My face tracker putting an Iron Man mask on my face and a glowing power effect on my open hand, with its code beside it',
      },
      {
        src: blenderMugs2025,
        alt: 'My 3D scene in Blender: three white Hall of Codes mugs on a table, one floating and one tipping over, lit by a pair of work lights',
      },
      { src: officeGroup2025, alt: 'A big group photo with my colleagues at our desks in a decorated office' },
      {
        src: passwordPost2025,
        alt: 'My post warning that 16 billion passwords leaked, showing how to check your account with Google’s dark web report',
      },
      {
        src: training2025,
        alt: 'An email on my phone with the subject “Congratulations on Passing your training!”',
      },
    ],
    items: [
      { title: 'First Formal International Work', detail: 'Started professional journey as Remote Int. W.' },
      { title: 'Data Analyst Student', detail: 'Diving into the world of data.' },
      { title: 'Data Science Student', detail: 'Exploring AI and data-driven development.' },
      { title: 'Computer Vision Creator', detail: 'Built my own AI-powered computer vision system.' },
      { title: 'Social Media Developer', detail: 'Built my own social media platform from scratch.' },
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
    images: [
      {
        src: desk2025,
        alt: 'My work desk in 2025, with two monitors and a laptop showing an inventory system I built',
      },
      { src: meetingRoom2025, alt: 'A meeting room high up in an office building, with a view of the city' },
      { src: lobby2025, alt: 'The lobby of a bank building, decorated for Christmas' },
    ],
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
    images: [
      { src: event2026, alt: 'Me with colleagues at a table during a company event' },
      { src: aiEvent2026, alt: 'My laptop and name tag at a busy AI event, with stickers from the hosts' },
      { src: meetup2026, alt: 'The entrance to the Qwen Meetup Manila, with an Alibaba Cloud banner' },
      { src: talk2026, alt: "A speaker's slide at an event, showing where they have been featured" },
      { src: jci2026, alt: 'My JCI Manila name tag, notebook, bag, program and a copy of CEO at 22' },
      {
        src: designDesk2026,
        alt: 'My desk with a Year of the Dog poster in Photoshop on the monitor and a 3D poster scene in Blender on my laptop',
      },
      { src: buildings2026, alt: 'Tall buildings lit up in gold at night, around a glass building and a lawn' },
      {
        src: flight2026,
        alt: 'A plane waiting on the runway under a cloudy sky, with passengers boarding up the stairs',
      },
      {
        src: cafe2026,
        alt: 'My laptop with Laravel code open at a café, next to fries, a waffle and an iced coffee',
      },
    ],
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
