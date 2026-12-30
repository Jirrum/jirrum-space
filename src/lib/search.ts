import { getPosts, postUrl } from './blog';
import { getCourses, courseUrl } from './lessons';
import { getProjects, projectUrl } from './projects';

export interface SearchItem {
  title: string;
  text: string;
  type: string;
  href: string;
  start?: boolean;
  find: string;
}

type Entry = Omit<SearchItem, 'find'> & { keywords?: string };

const sections: Entry[] = [
  {
    title: 'Introduction',
    text: 'Who I am',
    type: 'Section',
    href: '/#introduction',
    keywords: 'home jerome edica jirrum',
  },
  {
    title: 'About me',
    text: 'My story, education and achievements',
    type: 'Section',
    href: '/#about',
    keywords: 'profile school awards science fair spotify',
  },
  {
    title: 'Contact',
    text: 'Email me or copy my address',
    type: 'Section',
    href: '/#contact',
    keywords: 'email message hire get in touch',
  },
];

const pages: Entry[] = [
  { title: 'Projects', text: 'Things I’ve built: apps, devices and 3D models', type: 'Page', href: '/projects/' },
  {
    title: 'Courses',
    text: 'Free beginner courses, one lesson at a time',
    type: 'Page',
    href: '/courses/',
    keywords: 'docs learn tutorial',
  },
  {
    title: 'Skills',
    text: 'The tools I work with, grouped by what I use them for',
    type: 'Page',
    href: '/skills/',
    keywords: 'tools stack languages',
  },
  {
    title: 'Experience',
    text: 'My journey, year by year',
    type: 'Page',
    href: '/experience/',
    keywords: 'timeline history',
  },
  {
    title: 'Blog',
    text: 'Notes on what I’m learning and building',
    type: 'Page',
    href: '/blog/',
    keywords: 'posts articles stories',
  },
];

export async function getSearchItems(): Promise<SearchItem[]> {
  const courses = await getCourses();
  const projects = await getProjects();
  const posts = await getPosts();

  const entries: Entry[] = [
    ...sections.map((entry) => ({ ...entry, start: true })),
    ...pages.map((entry) => ({ ...entry, start: true })),
    ...courses.map((course) => ({
      title: course.title,
      text: course.text,
      type: 'Course',
      href: courseUrl(course.id),
      keywords: course.topic,
    })),
    ...courses.flatMap((course) =>
      course.lessons.map((lesson) => ({
        title: lesson.data.title,
        text: lesson.data.searchHint ?? lesson.data.summary,
        type: 'Lesson',
        href: `${courseUrl(course.id)}${lesson.id.split('/')[1]}/`,
        keywords: [course.title, lesson.data.keywords].filter(Boolean).join(' '),
      })),
    ),
    ...projects.map((project) => ({
      title: project.data.name,
      text: project.data.summary,
      type: 'Project',
      href: projectUrl(project.id),
      keywords: [project.data.type, ...project.data.tools].join(' '),
    })),
    ...posts.map((post) => ({
      title: post.data.title,
      text: post.data.summary,
      type: 'Post',
      href: postUrl(post.id),
      keywords: post.data.tags.join(' '),
    })),
  ];

  return entries.map(({ keywords, ...item }) => ({
    ...item,
    find: [item.title, item.text, item.type, keywords].filter(Boolean).join(' ').toLowerCase(),
  }));
}
