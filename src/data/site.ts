import { getCollection } from 'astro:content';

export function href(path = '') {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');
}
export const categories = ['Engineering Projects', 'Research Projects', 'Computational Simulation', 'Independent Projects'];
export const projects = () => getCollection('projects', ({ data }) => !data.draft);
export async function articles() {
  return (await getCollection('articles', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
