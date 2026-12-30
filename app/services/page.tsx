import { Art, Cta, Hero, meta } from '@/components/ui';
import { services } from '@/lib/content';
export const metadata = meta('Our Services', 'Companionship visits, activities, check-ins and family communication for elderly parents.', '/services');
export default function Services() {
  return <><Hero title="Company, shaped around the person." text="We start with what makes your parent feel comfortable, engaged and respected." img="garden" />
    {services.map((s, i) => <section className="section tight" key={s.t}><div className={`wrap duo ${i % 2 ? 'flip' : ''}`}><Art name={s.img} className={i % 2 ? 'arch' : ''} /><div><h2>{s.t}</h2><p className="lead">{s.d}</p><p className="eg">For example: {s.eg.toLowerCase()}.</p></div></div></section>)}
    <p className="wrap note">Final inclusions and availability will be confirmed before launch. Aashray Life does not provide medical or nursing care.</p>
    <Cta title="Tell us what your parent enjoys." /></>;
}
