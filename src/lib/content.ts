import { getCollection, render, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { defaultLang, type Lang } from '../i18n/utils';

type Entry = CollectionEntry<'projects'>;

export interface Project {
  slug: string;
  lang: Lang;
  title: string;
  summary: string;
  tags: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  screenshot?: ImageMetadata;
  screenshotAlt: string;
  featured: boolean;
  order: number;
  year?: string;
  role?: string;
  status?: string;
  entry: Entry;
}

const splitId = (id: string) => {
  const parts = id.split('/');
  return { slug: parts.slice(0, -1).join('/'), lang: parts.at(-1) as Lang };
};

const defined = <T extends object>(obj: T) =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined)) as Partial<T>;

/** All projects in the given language, falling back to English for any missing field. */
export async function getProjects(lang: Lang): Promise<Project[]> {
  const entries = await getCollection('projects');
  const bySlug = new Map<string, Partial<Record<Lang, Entry>>>();
  for (const entry of entries) {
    const { slug, lang: entryLang } = splitId(entry.id);
    bySlug.set(slug, { ...bySlug.get(slug), [entryLang]: entry });
  }

  const projects: Project[] = [];
  for (const [slug, versions] of bySlug) {
    const base = versions[defaultLang];
    if (!base) continue;
    const local = versions[lang] ?? base;
    const d = { ...base.data, ...defined(local.data) };
    projects.push({
      slug,
      lang,
      title: d.title,
      summary: d.summary,
      tags: d.tags ?? [],
      stack: d.stack ?? [],
      liveUrl: d.liveUrl,
      repoUrl: d.repoUrl,
      screenshot: d.screenshot,
      screenshotAlt: d.screenshotAlt ?? `${d.title} screenshot`,
      featured: d.featured ?? false,
      order: d.order ?? 100,
      year: d.year,
      role: d.role,
      status: d.status,
      entry: local,
    });
  }
  return projects.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

export const renderProject = (project: Project) => render(project.entry);

export async function getPosts(lang: Lang) {
  const posts = await getCollection(
    'blog',
    (post) => post.id.startsWith(`${lang}/`) && (import.meta.env.DEV || !post.data.draft),
  );
  return posts
    .map((post) => ({ ...post, slug: post.id.slice(lang.length + 1) }))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function readingTime(body = '', lang: Lang): number {
  const units = lang === 'en' ? body.split(/\s+/).length / 220 : body.replace(/\s/g, '').length / 400;
  return Math.max(1, Math.round(units));
}
