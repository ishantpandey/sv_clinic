import { clinic } from './clinic.js';

export function clinicDateTime(now = new Date()) {
  const parts = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(now);
  const p = Object.fromEntries(parts.map(({type, value}) => [type, value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}
export function validateEnquiry(data, now = new Date()) {
  if (!data.name.trim()) return 'Enter your full name.';
  if (!/^\+?[\d ()-]+$/.test(data.phone) || !/^\d{10,15}$/.test(data.phone.replace(/\D/g, ''))) return 'Enter a phone number with 10 to 15 digits.';
  if (`${data.date}T${data.time}` <= clinicDateTime(now)) return 'Choose a future date and time in India.';
  return '';
}
export function messageFor(data) {
  return [`Hello ${clinic.name}, I would like to enquire about an appointment.`, `Name: ${data.name.trim()}`, `Phone: ${data.phone}`, data.email && `Email: ${data.email}`, `Treatment: ${data.treatment}`, `Preferred visit: ${data.date}, ${data.time} (IST)`, data.message.trim()].filter(Boolean).join('\n');
}
