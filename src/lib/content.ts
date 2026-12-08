import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Published posts, newest first. Drafts are left out everywhere. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort(
    (a, b) => b.data.year - a.data.year || a.data.title.localeCompare(b.data.title),
  );
}

/** URL-safe form of a tag, so "C#" and "Game Dev" make working addresses. */
export function tagSlug(tag: string): string {
  return tag
    .toLowerCase()
    .replace(/#/g, '-sharp')
    .replace(/\+/g, '-plus')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
}

export function getTags(posts: Post[]) {
  const tags = new Map<string, { slug: string; name: string; posts: Post[] }>();
  for (const post of posts) {
    for (const name of post.data.tags) {
      const slug = tagSlug(name);
      const entry = tags.get(slug) ?? { slug, name, posts: [] };
      if (!entry.posts.includes(post)) entry.posts.push(post);
      tags.set(slug, entry);
    }
  }
  return [...tags.values()].sort((a, b) => a.name.localeCompare(b.name));
}

/** Frontmatter dates are calendar days, so format them in UTC. */
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

/** Stamp shown on a post, judged at build time. */
export function postStamp(date: Date): 'New' | 'Archive' | 'Post' {
  const days = (Date.now() - date.valueOf()) / 86_400_000;
  if (days <= 45) return 'New';
  return days > 365 ? 'Archive' : 'Post';
}
