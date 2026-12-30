import { Cta, Hero, Rows, Steps, meta } from '@/components/ui';
export const metadata = meta('How It Works', 'From first conversation to an agreed companionship arrangement.', '/how-it-works');
export default function How() {
  return <><Hero title="A personal process, at a comfortable pace." text="It begins with listening, and moves forward only when the details feel clear to everyone." img="evening" />
    <section className="section dark"><div className="wrap"><h2>Four steps</h2><Steps /></div></section>
    <section className="section"><div className="wrap duo"><h2>Before our first conversation</h2><Rows items={[['Their day','When are they most cheerful, and when does time feel long?'],['Their interests','What can they talk about for an hour?'],['Their wishes','How do they feel about having company? Please ask them.']]} /></div></section>
    <p className="wrap note">This is our proposed process. Final steps will be confirmed before launch.</p>
    <Cta /></>;
}
