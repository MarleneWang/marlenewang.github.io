import { getCollection, type CollectionEntry } from 'astro:content';

export function href(path = '') {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');
}

export const categories = ['Engineering Projects', 'Research Projects', 'Computational Simulation', 'Independent Projects'];
export const articleCategories = [
  'Drilling Engineering', 'Well Construction', 'Well Integrity', 'Fluid Mechanics',
  'Computational Simulation', 'Engineering Technology', 'Professional Development',
];
export const routes = [
  'about', 'experience', 'education', 'expertise', 'projects', 'certifications',
  'knowledge', 'interests', 'contact', 'cv', 'zh',
];
export const projects = () => getCollection('projects', ({ data }) => !data.draft);
export const pages = () => getCollection('pages', ({ data }) => !data.draft);
export async function articles() {
  return (await getCollection('articles', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
export function articleCategory(category: string) {
  return articleCategories.find(value => value.toLowerCase() === category.toLowerCase()) ?? category;
}
export function articleDate(date: Date) {
  return date.toISOString().slice(0, 10);
}
export function dateLabel(date: Date) {
  return new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' }).format(date);
}
export function estimatedReadingTime(markdown = '') {
  const text = markdown.replace(/```[\s\S]*?```|<!--.*?-->|<[^>]+>/gs, ' ');
  const words = text.match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
  return Math.max(1, Math.ceil(words / 220));
}
export function relatedArticles(entry: CollectionEntry<'articles'>, all: CollectionEntry<'articles'>[]) {
  return all.filter(item => item.id !== entry.id)
    .map(item => ({
      item, score: (entry.data.relatedArticles.includes(item.id) ? 100 : 0)
        + (articleCategory(item.data.category) === articleCategory(entry.data.category) ? 1 : 0)
        + item.data.tags.filter(tag => entry.data.tags.some(value => value.toLowerCase() === tag.toLowerCase())).length * 2,
    }))
    .filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(result => result.item);
}
