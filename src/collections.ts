import { getCollection, type CollectionEntry } from 'astro:content';

// The only way pages read content. A draft is shown in a preview build and nowhere else, even when it is
// still in Astro's cache from an earlier preview.
const PREVIEW = process.env.PREVIEW_DRAFTS === '1';
const visible = (entry: CollectionEntry<'work'> | CollectionEntry<'notes'>) => PREVIEW || !entry.data.draft;

export const getWork = () => getCollection('work', visible);
export const getNoteEntries = () => getCollection('notes', visible);
