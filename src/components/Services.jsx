import { useState } from 'react';
import { Activity, Accessibility, ArrowDown, ArrowUpRight, Bone, Dumbbell, Footprints, PersonStanding, RotateCcw, Stethoscope } from 'lucide-react';
import { treatments } from '../clinic';
import { Kicker } from './UI';
const icons = [Activity, PersonStanding, Footprints, Bone, Accessibility, Stethoscope, RotateCcw, Dumbbell, Accessibility, Footprints, Activity, Stethoscope];
export default function Services({ onChoose }) {
  const [expanded, setExpanded] = useState(false);
  return <section id="services" className="section services"><div className="wrap">
    <Kicker>Our treatments</Kicker><div className="section-head"><div><h2>Care for every <em>movement.</em></h2><p>Explore physiotherapy treatments tailored to your needs and recovery goals.</p></div>
      <button className="btn secondary" aria-expanded={expanded} aria-controls="treatments-grid" onClick={() => setExpanded(!expanded)}>{expanded ? 'Show fewer treatments' : 'View all treatments'} <ArrowDown size={16} style={{transform: expanded ? 'rotate(180deg)' : undefined}}/></button>
    </div>
    <div id="treatments-grid" className="service-grid">{(expanded ? treatments : treatments.slice(0,4)).map(([name,group,desc],i) => {const Icon=icons[i];return <article className="service-card" key={name}>
      <div className="card-top"><span className="service-icon"><Icon size={25} strokeWidth={1.6}/></span><span>{String(i+1).padStart(2,'0')} / {treatments.length}</span></div>
      <small>{group}</small><h3>{name}</h3><p>{desc}</p><a className="text-link" href="#appointment" onClick={() => onChoose(name)} aria-label={`Enquire about ${name}`}>Enquire now <ArrowUpRight size={15}/></a>
    </article>;})}</div>
  </div></section>;
}
