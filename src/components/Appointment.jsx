import { useEffect, useState } from 'react';
import { ArrowRight, MessageCircle, Phone, LockKeyhole } from 'lucide-react';
import { clinic, treatments } from '../clinic';
import { clinicDateTime, messageFor, validateEnquiry } from '../appointment';
import { Kicker } from './UI';

export default function Appointment({ treatment, selectTreatment, revision }) {
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  useEffect(() => { setDraft(''); setError(''); }, [revision]);
  function prepare(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const issue = validateEnquiry(data);
    setError(issue);
    if (!issue) setDraft(messageFor(data));
  }
  const call = `tel:${clinic.internationalPhone}`;
  return <section id="appointment" className="section booking">
    <div className="wrap booking-grid">
      <div><Kicker>Appointment enquiry</Kicker><h2>Let’s plan<br/>your <em>first visit.</em></h2>
        <p>Tell us what you need and when you’d like to come in. The clinic will confirm availability with you directly.</p>
        <a className="call-box" href={call}><Phone/><span><small>Prefer to speak with us?</small>{clinic.phone}</span></a>
        {clinic.whatsapp && <a className="text-link" href={`https://wa.me/${clinic.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={16}/>Contact on WhatsApp</a>}
      </div>
      <form className="form-panel" onSubmit={prepare} onChange={() => {setDraft(''); setError('');}}>
        <h3>Your appointment details</h3><p>All times are in India Standard Time.</p>
        <div className="form-grid">
          <label>Full name<input name="name" autoComplete="name" required maxLength={100} placeholder="Your full name"/></label>
          <label>Phone number<input type="tel" name="phone" autoComplete="tel" required maxLength={22} placeholder="Your contact number"/></label>
          <label>Email <small>(optional)</small><input type="email" name="email" autoComplete="email" maxLength={150} placeholder="you@example.com"/></label>
          <label>Treatment required<select required name="treatment" value={treatment} onChange={e => selectTreatment(e.target.value)}><option value="" disabled>Select treatment</option>{treatments.map(([title]) => <option key={title}>{title}</option>)}<option>Not sure yet</option></select></label>
          <label>Preferred date<input type="date" name="date" min={clinicDateTime().slice(0,10)} required/></label>
          <label>Preferred time<input type="time" name="time" required/></label>
          <label className="span-all">Message <small>(optional)</small><textarea name="message" rows="2" maxLength={350} placeholder="Any scheduling preferences? Please avoid private medical details."/></label>
        </div>
        {error && <p className="error" role="alert">{error}</p>}
        {!draft && <button className="btn primary" type="submit">Review enquiry <ArrowRight size={16}/></button>}
        {draft && <div className="draft" role="status"><h4>Ready to send</h4><p className="draft-text">{draft}</p><p>Nothing has been sent yet. Open your messaging app to send, or call the clinic to confirm.</p>
          <div className="actions">{clinic.whatsapp && <a className="btn primary" href={`https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(draft)}`} target="_blank" rel="noreferrer">Open WhatsApp</a>}
          <a className="btn secondary" href={`sms:${clinic.internationalPhone}?body=${encodeURIComponent(draft)}`}><MessageCircle size={16}/>Open SMS</a><a href={call} className="text-link">Call clinic</a></div>
        </div>}
        <small className="privacy"><LockKeyhole size={13}/> Your details stay on this page until you choose to share.</small>
      </form>
    </div>
  </section>;
}
