'use client';
import { FormEvent } from 'react';

const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

export default function EnquiryForm() {
  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `Name: ${f.get('name')}\nReach me at: ${f.get('reach')}\nCity: ${f.get('city')}\n\n${f.get('message')}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(String(f.get('topic')))}&body=${encodeURIComponent(body)}`;
  }
  return <form className="form" onSubmit={send}>
    <label>Your name<input name="name" autoComplete="name" required /></label>
    <label>Email or phone<input name="reach" required /></label>
    <label>City<input name="city" autoComplete="address-level2" /></label>
    <label>Topic<select name="topic"><option>Companionship for a parent</option><option>Service information</option><option>Partnership enquiry</option><option>Something else</option></select></label>
    <label>Your message<textarea name="message" rows={4} /></label>
    <button className="btn" disabled={!email}>Open email to send</button>
    <p role="note">{email ? 'This opens your email app with your note filled in. Nothing is sent until you send it.' : 'Online enquiries are not open yet.'}</p>
  </form>;
}
