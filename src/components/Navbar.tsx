import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'INÍCIO', href: '#hero' },
  { label: 'SOBRE', href: '#sobre' },
  { label: 'TRATAMENTOS', href: '#tratamentos' },
  { label: 'BLOG', href: '#depoimentos' },
  { label: 'CONTATO', href: '#footer' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (navRef.current) {
      gsap.fromTo(
        navRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, delay: 0.3, ease: 'power2.out' }
      );
    }
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-[100] h-[72px] flex items-center transition-all duration-300 opacity-0 ${
        scrolled
          ? 'bg-white/[0.98] shadow-[0_1px_0_var(--light-gray)]'
          : 'bg-white/[0.85] backdrop-blur-xl'
      }`}
    >
      <div className="w-full section-padding flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" onClick={(e) => handleNavClick(e, '#hero')} className="flex items-center gap-2">
          <span className="font-display text-2xl font-bold text-gold">K</span>
          <span className="font-body font-bold text-sm tracking-[0.12em] text-gold hidden sm:inline">
            KROLL ODONTOLOGIA
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-body font-medium text-sm tracking-[0.08em] text-charcoal hover:text-gold transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <a
          href="#footer"
          onClick={(e) => handleNavClick(e, '#footer')}
          className="hidden lg:inline-flex items-center h-10 px-6 bg-gold text-white font-body font-semibold text-sm tracking-[0.1em] rounded-lg hover:bg-gold-light hover:scale-[1.02] transition-all duration-300"
        >
          AGENDAR CONSULTA
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-charcoal"
          aria-label="Menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="absolute top-[72px] left-0 right-0 bg-white/98 backdrop-blur-xl shadow-lg border-t border-light-gray lg:hidden">
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-body font-medium text-sm tracking-[0.08em] text-charcoal hover:text-gold transition-colors duration-300 py-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#footer"
              onClick={(e) => handleNavClick(e, '#footer')}
              className="inline-flex items-center justify-center h-12 px-6 bg-gold text-white font-body font-semibold text-sm tracking-[0.1em] rounded-lg mt-2"
            >
              AGENDAR CONSULTA
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
