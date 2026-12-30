import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { steps } from '@/lib/content';

export const meta = (title: string, description: string, path: string): Metadata => ({ title, description, alternates: { canonical: path }, openGraph: { title, description, url: path } });

export function Art({ name, className = '' }: { name: string; className?: string }) {
  return <div className={`art ${className}`}><Image src={`/images/${name}.svg`} alt="" fill unoptimized sizes="(max-width: 800px) 100vw, 50vw" /></div>;
}
export function Hero({ title, text, img }: { title: string; text: string; img: string }) {
  return <section className="page-hero"><div className="wrap duo"><div><h1>{title}</h1><p className="lead">{text}</p></div><Art name={img} className="arch" /></div></section>;
}
export function Rows({ items }: { items: string[][] }) {
  return <div className="rows">{items.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>;
}
export function Steps() {
  return <ol className="steps">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>;
}
export function Cta({ title = 'Begin with a conversation about your parent.' }) {
  return <section className="cta"><div className="wrap"><h2>{title}</h2><Link href="/contact" className="btn light">Talk to us</Link></div></section>;
}
