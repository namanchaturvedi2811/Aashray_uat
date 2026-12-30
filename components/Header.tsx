'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav } from '@/lib/content';

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, []);
  return <header className="header"><div className="wrap bar">
    <Link href="/" className="brand">Aashray Life</Link>
    <button className="toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    <nav id="menu" aria-label="Main" className={open ? 'open' : ''}>
      {nav.map(([href, label]) => <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</Link>)}
      <Link href="/contact" className="btn" aria-current={path === '/contact' ? 'page' : undefined}>Talk to us</Link>
    </nav>
  </div></header>;
}
