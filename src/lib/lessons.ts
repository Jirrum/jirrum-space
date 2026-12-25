import { getCollection, type CollectionEntry } from 'astro:content';
import { courses } from '../data/courses';

export type Lesson = CollectionEntry<'lessons'>;
export type Course = Awaited<ReturnType<typeof getCourses>>[number];

const courseOf = (lesson: Lesson) => lesson.id.split('/')[0];

export async function getCourses() {
  const lessons = await getCollection('lessons');
  const ids: string[] = courses.map((course) => course.id);
  const stray = lessons.find((lesson) => !ids.includes(courseOf(lesson)));
  if (stray) throw new Error(`Lesson "${stray.id}" is in a folder that isn't a course. Use one of: ${ids.join(', ')}.`);

  return courses
    .map((course) => ({
      ...course,
      lessons: lessons.filter((lesson) => courseOf(lesson) === course.id).sort((a, b) => a.data.order - b.data.order),
    }))
    .filter((course) => course.lessons.length > 0);
}

export const courseUrl = (id: string) => `/courses/${id}/`;

export const pad = (n: number) => String(n).padStart(2, '0');

export function totalTime(lessons: Lesson[]) {
  const minutes = lessons.reduce((sum, lesson) => sum + lesson.data.minutes, 0);
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return [h && `${h} hr`, m && `${m} min`].filter(Boolean).join(' ');
}
