import Link from 'next/link';
import { nav } from '@/lib/content';

export default function Footer() {
  return <footer className="footer"><div className="wrap">
    <p className="sign">For the people who have always been there for us.</p>
    <nav aria-label="Footer"><Link href="/">Home</Link>{nav.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}<Link href="/contact">Contact</Link></nav>
    <p className="small">© {new Date().getFullYear()} Aashray Life, a business unit of Digital Pathway. A companionship service, not a medical or nursing provider.</p>
  </div></footer>;
}
