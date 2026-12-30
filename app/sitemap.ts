import type { MetadataRoute } from 'next';
import { nav } from '@/lib/content';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  return ['', ...nav.map(n => n[0]), '/contact'].map(p => ({ url: base + p }));
}
