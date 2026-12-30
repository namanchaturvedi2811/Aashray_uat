import EnquiryForm from '@/components/EnquiryForm';
import { Rows, meta } from '@/components/ui';
export const metadata = meta('Contact', 'Start a conversation with Aashray Life about companionship for your parent.', '/contact');
const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE;
const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '');
export default function Contact() {
  return <section className="page-hero"><div className="wrap duo top"><div><h1>Tell us about your parent.</h1><p className="lead">A few lines are enough to begin.</p>
    {phone && <p><a className="link" href={`tel:${phone}`}>Call {phone}</a></p>}
    {wa && <p><a className="link" href={`https://wa.me/${wa}`}>Message us on WhatsApp</a></p>}
    <Rows items={[['We listen','Share what you hope for, and any concerns.'],['We explain','We tell you what is and is not possible at this stage.']]} /></div><EnquiryForm /></div></section>;
}
