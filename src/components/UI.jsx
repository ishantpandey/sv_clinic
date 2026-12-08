import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { clinic } from '../clinic';

export function Brand() {
  return <a className="brand" href="#home" aria-label={`${clinic.name} home`}><img src={`${import.meta.env.BASE_URL}mark.svg`} width="42" height="42" alt="" /><span>SV <strong>Physiotherapist</strong><small>PHYSIOTHERAPY CLINIC</small></span></a>;
}
export function Book({ short = false }) {
  return <a className="btn primary" href="#appointment"><CalendarDays size={17} />{short ? 'Book Appointment' : 'Book an Appointment'}</a>;
}
export function External({ href, children, className = 'text-link' }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}<ArrowUpRight size={16}/></a>;
}
export function Kicker({ children }) {
  return <p className="kicker"><span aria-hidden="true"/>{children}</p>;
}
