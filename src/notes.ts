import type { CollectionEntry } from 'astro:content';
import { getNoteEntries } from './collections';

// Order of the groups on the notes page. A topic that is not listed here goes last.
const TOPICS = ['Working with AI', 'Engineering judgement', 'People and product', 'Learning'];

// Share-image drawing for a note that names none of its own.
export const TOPIC_ART: Record<string, string> = {
  'Working with AI': 'ai-tester',
  'Engineering judgement': 'debug',
  'People and product': 'team',
  Learning: 'idea',
};

export const readingTime = (n: CollectionEntry<'notes'>) => `${Math.max(1, Math.round((n.body ?? '').split(/\s+/).length / 220))} min read`;

export const getNotes = async () =>
  (await getNoteEntries()).sort((a, b) => b.data.rank - a.data.rank || b.data.date.localeCompare(a.data.date));

export function byTopic(notes: CollectionEntry<'notes'>[]) {
  const place = (t: string) => (TOPICS.includes(t) ? TOPICS.indexOf(t) : TOPICS.length);

  return [...Map.groupBy(notes, (n) => n.data.topic)].sort(([a], [b]) => place(a) - place(b));
}
