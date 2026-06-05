import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Clock, Instagram, Facebook, Linkedin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const clinicLinks = ['Início', 'Sobre', 'Tratamentos', 'Blog', 'Contato'];
const treatmentLinks = ['Implantes', 'Lentes', 'Clareamento', 'Harmonização', 'Ortodontia'];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        footerRef.current!.querySelectorAll('.footer-animate'),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer id="footer" ref={footerRef} className="bg-light-gold">
      <div className="section-padding py-16 lg:py-20">
        <div className="container-limit">
          {/* Top area */}
          <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-8">
            {/* Logo & tagline */}
            <div className="footer-animate max-w-xs">
              <div className="flex items-center gap-2 mb-4">
                <span className="font-display text-3xl font-bold text-gold">K</span>
                <span className="font-body font-bold text-sm tracking-[0.12em] text-gold">
                  KROLL ODONTOLOGIA
                </span>
              </div>
              <p className="font-body font-light text-base text-warm-gray">
                Transformando sorrisos, transformando vidas
              </p>
            </div>

            {/* Link columns */}
            <div className="footer-animate grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-16">
              {/* Clínica */}
              <div>
                <h4 className="font-body font-semibold text-[13px] uppercase tracking-[0.1em] text-gold mb-4">
                  Clínica
                </h4>
                <ul className="space-y-3">
                  {clinicLinks.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="font-body text-[15px] text-charcoal hover:text-gold transition-colors duration-250"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tratamentos */}
              <div>
                <h4 className="font-body font-semibold text-[13px] uppercase tracking-[0.1em] text-gold mb-4">
                  Tratamentos
                </h4>
                <ul className="space-y-3">
                  {treatmentLinks.map((link) => (
                    <li key={link}>
                      <a
                        href="#tratamentos"
                        className="font-body text-[15px] text-charcoal hover:text-gold transition-colors duration-250"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contato */}
              <div className="col-span-2 md:col-span-1">
                <h4 className="font-body font-semibold text-[13px] uppercase tracking-[0.1em] text-gold mb-4">
                  Contato
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 font-body text-[15px] text-charcoal">
                    <Phone size={14} className="text-gold flex-shrink-0" />
                    <span>WhatsApp</span>
                  </li>
                  <li className="flex items-center gap-2 font-body text-[15px] text-charcoal">
                    <Phone size={14} className="text-gold flex-shrink-0" />
                    <span>Telefone</span>
                  </li>
                  <li className="flex items-start gap-2 font-body text-[15px] text-charcoal">
                    <MapPin size={14} className="text-gold flex-shrink-0 mt-1" />
                    <span>Endereço</span>
                  </li>
                  <li className="flex items-center gap-2 font-body text-[15px] text-charcoal">
                    <Clock size={14} className="text-gold flex-shrink-0" />
                    <span>Horários</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="footer-animate h-px bg-light-gray my-12" />

          {/* Bottom row */}
          <div className="footer-animate flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="font-body text-[13px] text-warm-gray">
              &copy; 2025 Kroll Odontologia. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-warm-gray hover:text-gold transition-colors duration-300">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-warm-gray hover:text-gold transition-colors duration-300">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-warm-gray hover:text-gold transition-colors duration-300">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
