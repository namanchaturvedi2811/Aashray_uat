import Image from 'next/image';
import Link from 'next/link';
import { Art, Cta, Steps } from '@/components/ui';
import { services } from '@/lib/content';

export default function Home() {
  return <>
    <section className="home-hero"><Image src="/images/evening.svg" alt="" fill priority unoptimized />
      <div className="wrap"><h1>Because care begins with being there.</h1><p>Thoughtful companionship for your parents, and a little more ease for you, wherever life has taken you.</p><Link href="/contact" className="btn light">Start a conversation</Link></div></section>
    <section className="section"><p className="wrap statement">You call when you can. We are being created for the hours in between: the long afternoon, the story that deserves a listener, the walk that is nicer with company.</p></section>
    <section className="section tight"><div className="wrap duo"><Art name="morning" className="arch tall" /><div><h2>A familiar presence, not just a visit.</h2><p className="lead">Every parent has their own stories, habits and boundaries. Companionship should fit around them.</p><Link href="/about" className="link">Why we are building Aashray</Link></div></div></section>
    <section className="section"><div className="wrap"><h2>Ways we keep company</h2><div className="index">{services.map(s => <Link href="/services" key={s.t}><h3>{s.t}</h3><p>{s.eg}</p></Link>)}</div></div></section>
    <section className="section dark"><div className="wrap"><h2>Getting started, gently.</h2><Steps /></div></section>
    <section className="section"><div className="wrap duo flip"><Art name="garden" /><div><h2>Trust is earned in small, consistent ways.</h2><p className="lead">Clear expectations, respect for privacy and your parent’s own say in what happens.</p><Link href="/safety-trust" className="link">How we think about trust</Link></div></div></section>
    <Cta />
  </>;
}
