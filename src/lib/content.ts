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

export type MusicItem = CollectionEntry<'music'>;

export async function getMusic() {
  const music = await getCollection('music');
  return music.sort(
    (a, b) => b.data.year - a.data.year || a.data.title.localeCompare(b.data.title),
  );
}

export type Photo = CollectionEntry<'photos'>;

/** Photos split by medium, newest first. Undated ones go last, ordered by title. */
export async function getPhotosByMedium(): Promise<Record<Photo['data']['medium'], Photo[]>> {
  const photos = (await getCollection('photos')).sort(
    (a, b) =>
      (b.data.date?.valueOf() ?? -Infinity) - (a.data.date?.valueOf() ?? -Infinity) ||
      a.data.title.localeCompare(b.data.title),
  );
  return {
    film: photos.filter(({ data }) => data.medium === 'film'),
    digital: photos.filter(({ data }) => data.medium === 'digital'),
  };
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

export type Project = CollectionEntry<'projects'>;

export interface IndexRow {
  date: string;
  title: string;
  href: string;
  note: string;
  tags: { name: string; href?: string }[];
  flag?: string;
  action?: { href: string; text: string };
}

export function postRow(post: Post): IndexRow {
  const stamp = postStamp(post.data.pubDate);
  return {
    date: isoDate(post.data.pubDate),
    title: post.data.title,
    href: `/blog/${post.id}/`,
    note: post.data.description,
    tags: post.data.tags.map((name) => ({ name, href: `/blog/tags/${tagSlug(name)}/` })),
    flag: stamp === 'Post' ? undefined : stamp,
  };
}

export function projectRow({ id, data }: Project): IndexRow {
  return {
    date: String(data.year),
    title: data.title,
    href: `/projects/#${id}`,
    note: data.description,
    tags: data.tags.map((name) => ({ name })),
    action: data.liveUrl ? { href: data.liveUrl, text: 'view' } : undefined,
  };
}

export function musicRow({ id, data }: MusicItem): IndexRow {
  return {
    date: String(data.year),
    title: data.title,
    href: `/music/#${id}`,
    note: data.description,
    tags: [data.kind, ...data.tags].map((name) => ({ name })),
    action: data.listenUrl ? { href: data.listenUrl, text: 'listen' } : undefined,
  };
}
