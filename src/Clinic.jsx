import { useState } from 'react';
import { ArrowUp, Check, Clock3, MapPin, MessageSquareQuote, Navigation, Phone } from 'lucide-react';
import { clinic, maps, nav, photo, treatments } from './clinic';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Appointment from './components/Appointment';
import { Brand, Book, External, Kicker } from './components/UI';

function About() {
  return <section id="about" className="section sage"><div className="wrap two-col">
    <figure className="editorial-photo"><img loading="lazy" src={photo('rehabilitation')} alt="A therapist applying elastic tape to a shoulder"/><figcaption><span>Kinesiology taping</span></figcaption></figure>
    <div><Kicker>About the clinic</Kicker><h2>Care that starts<br/>with <em>listening.</em></h2>
      <p>At SV Physiotherapist, your visit starts with a conversation about the movements that matter to you. Dr. Jai Prakash Yadav works with you to understand your discomfort, daily routine and recovery goals.</p>
      <h3 className="list-title">Why choose SV Physiotherapist?</h3>
      <ul className="check-list">{['Personalized treatment plans', 'Patient-focused care', 'Rehabilitation guidance', 'Focus on mobility and recovery', 'A comfortable clinic environment'].map(s => <li key={s}><Check size={16}/>{s}</li>)}</ul>
    </div>
  </div></section>;
}
function Doctor() {
  return <section id="doctor" className="section"><div className="wrap doctor-panel">
    <div><Kicker>Meet your physiotherapist</Kicker><h2>Dr. Jai Prakash <em>Yadav.</em></h2><p className="designation">Physiotherapist · {clinic.name}</p>
      <p>Dr. Yadav has {clinic.yearsOfExperience} years of experience in physiotherapy. Bring your questions, from discomfort at your desk to getting back to a favourite activity. He’ll discuss the next steps with you.</p>
      {[['Qualifications',clinic.qualifications],['Certifications',clinic.certifications],['Areas of specialization',clinic.specializations]].filter(([,items]) => items.length).map(([label,items]) => <p key={label}><strong>{label}:</strong> {items.join(', ')}</p>)}
      <Book/>
    </div><img loading="lazy" src={photo('doctor')} width="540" height="675" alt="Dr. Jai Prakash Yadav in clinic scrubs"/>
  </div></section>;
}
function Gallery() {
  const photos = [
    [photo('rehabilitation'), 'Elastic tape applied across the shoulder', 'Kinesiology taping'],
    [photo('hands-on'), 'A practitioner applying pressure to the upper back by hand', 'Chiropractic manual therapy'],
    [photo('equipment'), 'A handheld laser therapy device applied near the neck', 'Soft laser therapy'],
    [`${import.meta.env.BASE_URL}img/hijama.jpg`, 'Cupping vessels placed on the upper back', 'Cupping therapy (Hijama)'],
  ];
  return <section id="gallery" className="section gallery-section"><div className="wrap"><Kicker>Clinic gallery</Kicker><h2>A closer look at <em>care.</em></h2>
    <div className="gallery">{photos.map(([src,alt,caption]) => <figure key={src}><img loading="lazy" src={src} width="760" height="490" alt={alt}/><figcaption><span>{caption}</span></figcaption></figure>)}</div>
  </div></section>;
}
function Reviews() {
  return <section id="reviews" className="section wrap"><div className="review-box"><MessageSquareQuote size={36} strokeWidth={1.4}/><div><Kicker>Patient reviews</Kicker><h2>In patients’ <em>own words.</em></h2><p>Visit the clinic’s Google Maps listing to read patient feedback directly.</p></div><External className="btn secondary" href={clinic.googleReviews || maps.listing}>{clinic.googleReviews ? 'View Google reviews' : 'Find reviews on Google'}</External></div></section>;
}
function Contact() {
  return <section id="contact" className="section"><div className="wrap two-col"><div><Kicker>Contact & directions</Kicker><h2>Find <em>our clinic.</em></h2>
    <h3>{clinic.name}</h3><p>{clinic.doctor}</p><div className="contact-lines">
    <address><MapPin size={20}/>{clinic.address}</address><a href={`tel:${clinic.internationalPhone}`}><Phone size={19}/>{clinic.phone}</a><p><Clock3 size={20}/>{clinic.hours || 'Call ahead to confirm opening hours.'}</p>
    {clinic.whatsapp && <External href={`https://wa.me/${clinic.whatsapp}`}>Contact on WhatsApp</External>}</div>
    <External className="btn primary" href={maps.directions}><Navigation size={16}/>Get Directions</External></div>
    <div className="map-panel"><iframe title="Google Maps search for SV Physiotherapist at the supplied clinic address" src={maps.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/><p><MapPin size={15}/>{clinic.mapEmbed ? 'Clinic location' : 'Address-based map · Call to confirm the entrance'}</p></div>
  </div></section>;
}
function Footer({onChoose}) {
  return <footer><div className="wrap"><div className="footer-grid"><div><Brand/><p>Personalized physiotherapy care<br/>in Nalasopara East.</p></div>
    <div><h3>Quick links</h3>{nav.slice(1).map(label => <a key={label} href={`#${label.toLowerCase()}`}>{label}</a>)}</div>
    <div><h3>Treatments</h3>{treatments.slice(0,4).map(([name]) => <a href="#appointment" onClick={() => onChoose(name)} key={name}>{name}</a>)}</div>
    <div><h3>Visit the clinic</h3><address>{clinic.address}</address><a href={`tel:${clinic.internationalPhone}`}>{clinic.phone}</a><External href={maps.listing}>Google Maps</External>{clinic.social.map(({label,url}) => <External href={url} key={label}>{label}</External>)}</div>
    </div><div className="footer-bottom"><span>© {new Date().getFullYear()} {clinic.name}</span><a href="#home">Back to top <ArrowUp size={14}/></a></div></div></footer>;
}
export default function App() {
  const [treatment,setTreatment] = useState('');
  const [revision,setRevision] = useState(0);
  function choose(name) { setTreatment(name); setRevision(value => value + 1); }
  return <><a href="#main" className="skip">Skip to content</a><Header/><main id="main"><Hero/><Services onChoose={choose}/><About/><Doctor/><Gallery/><Reviews/>
    <Appointment treatment={treatment} selectTreatment={setTreatment} revision={revision}/><Contact/></main><Footer onChoose={choose}/></>;
}
