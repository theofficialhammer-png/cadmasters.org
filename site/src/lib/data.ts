import site from '../data/site.json';
import coursesJson from '../data/courses.json';
import categoriesJson from '../data/categories.json';
import pagesJson from '../data/pages.json';
import metaJson from '../data/pages-meta.json';

export const S: any = site;
export const COURSES: any[] = coursesJson as any[];
export const CATS: any[] = categoriesJson as any[];
export const PAGES: any = pagesJson;
export const META: any = metaJson;

export const bySlug: Record<string, any> = Object.fromEntries(COURSES.map((c) => [c.slug, c]));

/** slug -> list of category objects the course is listed under */
export const catsOf: Record<string, any[]> = {};
for (const cat of CATS) {
  for (const slug of cat.courses) {
    (catsOf[slug] ||= []).push(cat);
  }
}

/** First listed category title for a course ("" when unknown) */
export function categoryOf(slug: string): string {
  return catsOf[slug]?.[0]?.title ?? '';
}

export function pageMeta(path: string): { title: string; desc: string } {
  return META[path] || { title: 'CAD Masters', desc: '' };
}

/** Extract a clean "EGP 11,550.00" price from the first batch, if any */
export function priceOf(course: any): string | null {
  const raw = course?.batches?.[0]?.price || '';
  const m = raw.match(/EGP\s*[\d.,]+/);
  return m ? m[0].replace(/\s+/g, ' ').trim() : null;
}

export const LOGO_BLACK = '/assets/media/0bee0949-CAD_Master_Black.png';
export const LOGO_WHITE = '/assets/media/40266b73-CAD_Masters_White.png';
export const LOGIN_URL = 'https://www.cadmasters.org/login';
export const APPLY_URL = 'https://www.cadmasters.org/careers';
