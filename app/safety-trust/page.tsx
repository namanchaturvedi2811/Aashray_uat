import { Cta, Hero, Rows, meta } from '@/components/ui';
export const metadata = meta('Safety & Trust', 'The principles of dignity, clarity and privacy that guide Aashray Life.', '/safety-trust');
export default function Trust() {
  return <><Hero title="Inviting someone home is a serious decision." text="These are the principles we are building on. Detailed screening and safeguarding policies will be published once they are in place." img="morning" />
    <section className="section dark"><div className="wrap"><h2>Our principles</h2><Rows items={[['Dignity and respect','Preferences, independence and personal boundaries come first.'],['Clear expectations','You should know what a visit includes, what it excludes and whom to contact.'],['Privacy','Personal information and family updates deserve careful, documented handling.']]} /></div></section>
    <section className="section"><div className="wrap duo"><h2>Questions worth asking any companionship service, including us</h2><Rows items={[['Who will visit?','How are companions chosen and checked?'],['What if it is not a good fit?','Can the companion or arrangement be changed?'],['What happens if something goes wrong?','Who is told, and how quickly?'],['What is shared with family?','And does your parent agree to it?']]} /></div></section>
    <Cta title="Ask us anything before you decide." /></>;
}
