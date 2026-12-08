import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { nav } from '../clinic';
import { Brand, Book } from './UI';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const toggle = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-10% 0px -65% 0px' });
    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  function links() {
    return nav.map(label => <a key={label} href={`#${label.toLowerCase()}`} aria-current={active === label.toLowerCase() ? 'location' : undefined}>{label}</a>);
  }
  return <header className="header" onKeyDown={e => { if(open && e.key === 'Escape') { setOpen(false); toggle.current.focus(); } }} onClick={e => { if(e.target.closest('a')) setOpen(false); }}>
    <div className="wrap header-inner"><Brand/><nav className="desktop-nav" aria-label="Main">{links()}</nav><div className="header-actions"><Book short/><button className="menu-toggle" ref={toggle} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div></div>
    <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile" hidden={!open}>{links()}</nav>
  </header>;
}
