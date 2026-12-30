import { Cta, Hero, meta } from '@/components/ui';
export const metadata = meta('FAQs', 'Answers about Aashray Life companionship, boundaries, availability and pricing.', '/faqs');
const faqs = [
 ['Who is Aashray Life for?','Older adults who would value companionship, and families looking for a thoughtful way to support them.'],
 ['What does companionship include?','Conversation, shared interests and social connection. Activities and visit format are agreed with you and your parent.'],
 ['Do you provide medical or nursing care?','No. Aashray Life is a companionship service. For medical needs, please speak to a qualified provider.'],
 ['What if my parent is unsure?','That is natural. Their comfort and consent matter, and we suggest including them from the first conversation.'],
 ['Where is the service available?','Launch locations are being finalised. Contact us to register your interest.'],
 ['What does it cost?','Pricing and packages will be shared once finalised.']];
export default function Faqs() {
  return <><Hero title="Questions families ask us to think about." text="Straight answers, updated as our services and launch details are finalised." img="garden" />
    <section className="section"><div className="wrap narrow">{faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
    <Cta title="Still wondering about something?" /></>;
}
