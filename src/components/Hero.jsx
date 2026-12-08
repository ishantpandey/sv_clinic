import { motion, useReducedMotion } from 'framer-motion';
import { Activity, ArrowRight, HeartHandshake, MapPin, Sprout, Stethoscope } from 'lucide-react';
import { clinic, photo } from '../clinic';
import { Book } from './UI';

export default function Hero() {
  const reduce = useReducedMotion();
  const benefits = [[HeartHandshake,'Personalized Care','Built around your needs'],[Activity,'Movement & Recovery','Support at every step'],[MapPin,'Nalasopara East','Pelhar, Vasai-Virar']];
  return <><section id="home" className="hero"><div className="wrap hero-grid">
    <div className="hero-copy"><p className="location"><span className="dot"/> PHYSIOTHERAPY CLINIC <i/> NALASOPARA EAST</p>
      <h1>Your Journey to<br/><em>Pain-Free Movement</em><br/>Starts Here.</h1>
      <p className="hero-description">Expert physiotherapy care focused on pain management, rehabilitation, mobility, and helping you get back to living an active and healthy life.</p>
      <div className="actions"><Book/><a className="btn secondary" href="#services">Explore Treatments <ArrowRight size={16}/></a></div>
      <div className="care-note"><Sprout size={17}/> Personalized Physiotherapy Care</div>
    </div>
    <motion.div className="hero-art" initial={reduce ? false : {opacity:0, y:8}} animate={{opacity:1,y:0}} transition={{duration:.45}}>
      <div className="photo-outline"/><div className="dot-grid" aria-hidden="true"/>
      <div className="hero-photo"><img src={photo('hands-on')} alt="Hands-on physiotherapy treatment for the upper back" width="1100" height="685" fetchPriority="high"/><span className="image-label"><i/> IN FOCUS &nbsp;/&nbsp; MANUAL THERAPY</span></div>
      <a className="doctor-badge" href="#doctor"><img src={photo('portrait-small')} alt="" width="50" height="50"/><span><small>YOUR PHYSIOTHERAPIST</small><strong>{clinic.doctor}</strong><span>SV Physiotherapist</span></span><Stethoscope size={21}/></a>
    </motion.div>
  </div></section>
  <div className="benefit-strip"><div className="wrap benefits">{benefits.map(([Icon,title,sub]) => <div key={title}><span className="benefit-icon"><Icon size={24} strokeWidth={1.5}/></span><span><strong>{title}</strong><small>{sub}</small></span></div>)}</div></div></>;
}
