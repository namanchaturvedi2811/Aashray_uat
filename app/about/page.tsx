import { Art, Cta, Hero, Rows, meta } from '@/components/ui';
export const metadata = meta('About Us', 'Why Aashray Life is being built around companionship, dignity and family connection.', '/about');
export default function About() {
  return <><Hero title="Built around the value of being there." text="Companionship, respect and human connection should remain part of everyday life at every age." img="morning" />
    <section className="section"><p className="wrap statement">Families carry work, responsibility and distance, and still want the very best for their parents. Aashray means shelter. We want to offer the kind that comes from good company.</p></section>
    <section className="section tight"><div className="wrap duo"><div><h2>What we hold to</h2><Rows items={[['Listen first','We learn about the person before suggesting anything.'],['Dignity always','Your parent is an adult with choices, not a task to be managed.'],['Honest boundaries','We say plainly what we do and what we do not do.'],['Family, included','We support your relationship with your parents. We do not stand in for it.']]} /></div><Art name="garden" className="arch tall" /></div></section>
    <Cta /></>;
}
