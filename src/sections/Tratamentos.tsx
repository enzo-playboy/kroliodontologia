import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// SVG Icons for treatments
const TreatmentIcon = ({ type }: { type: string }) => {
  const iconClass = "w-10 h-10";
  const strokeColor = "#C4A35A";
  const strokeWidth = 1.5;

  switch (type) {
    case 'implante':
      return (
        <svg className={iconClass} viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="8" r="5" stroke={strokeColor} strokeWidth={strokeWidth} />
          <line x1="20" y1="13" x2="20" y2="20" stroke={strokeColor} strokeWidth={strokeWidth} />
          <rect x="16" y="20" width="8" height="4" rx="1" stroke={strokeColor} strokeWidth={strokeWidth} />
          <line x1="18" y1="24" x2="18" y2="35" stroke={strokeColor} strokeWidth={strokeWidth} />
          <line x1="22" y1="24" x2="22" y2="35" stroke={strokeColor} strokeWidth={strokeWidth} />
          <line x1="16" y1="30" x2="24" y2="30" stroke={strokeColor} strokeWidth={strokeWidth} />
        </svg>
      );
    case 'lente':
      return (
        <svg className={iconClass} viewBox="0 0 40 40" fill="none">
          <path d="M14 8C14 8 12 14 12 20C12 28 16 34 20 34C24 34 28 28 28 20C28 14 26 8 26 8" stroke={strokeColor} strokeWidth={strokeWidth} />
          <rect x="10" y="14" width="20" height="12" rx="2" stroke={strokeColor} strokeWidth={strokeWidth} opacity={0.5} />
          <line x1="10" y1="20" x2="8" y2="20" stroke={strokeColor} strokeWidth={strokeWidth} />
          <line x1="30" y1="20" x2="32" y2="20" stroke={strokeColor} strokeWidth={strokeWidth} />
        </svg>
      );
    case 'reabilitacao':
      return (
        <svg className={iconClass} viewBox="0 0 40 40" fill="none">
          <path d="M8 20C8 20 10 12 20 12C30 12 32 20 32 20" stroke={strokeColor} strokeWidth={strokeWidth} />
          <rect x="10" y="20" width="4" height="8" rx="1" stroke={strokeColor} strokeWidth={strokeWidth} />
          <rect x="16" y="20" width="4" height="8" rx="1" stroke={strokeColor} strokeWidth={strokeWidth} />
          <rect x="22" y="20" width="4" height="8" rx="1" stroke={strokeColor} strokeWidth={strokeWidth} />
          <rect x="28" y="20" width="2" height="8" rx="1" stroke={strokeColor} strokeWidth={strokeWidth} />
          <line x1="8" y1="28" x2="32" y2="28" stroke={strokeColor} strokeWidth={strokeWidth} />
        </svg>
      );
    case 'clareamento':
      return (
        <svg className={iconClass} viewBox="0 0 40 40" fill="none">
          <path d="M16 10C16 10 14 14 14 20C14 28 17 32 20 32C23 32 26 28 26 20C26 14 24 10 24 10" stroke={strokeColor} strokeWidth={strokeWidth} />
          <line x1="20" y1="4" x2="20" y2="7" stroke={strokeColor} strokeWidth={strokeWidth} />
          <line x1="20" y1="33" x2="20" y2="36" stroke={strokeColor} strokeWidth={strokeWidth} />
          <line x1="8" y1="20" x2="11" y2="20" stroke={strokeColor} strokeWidth={strokeWidth} />
          <line x1="29" y1="20" x2="32" y2="20" stroke={strokeColor} strokeWidth={strokeWidth} />
          <circle cx="32" cy="10" r="2" stroke={strokeColor} strokeWidth={strokeWidth} />
          <circle cx="8" cy="14" r="1.5" stroke={strokeColor} strokeWidth={strokeWidth} />
        </svg>
      );
    case 'limpeza':
      return (
        <svg className={iconClass} viewBox="0 0 40 40" fill="none">
          <path d="M16 8C16 8 14 14 14 22C14 30 17 34 20 34C23 34 26 30 26 22C26 14 24 8 24 8" stroke={strokeColor} strokeWidth={strokeWidth} />
          <line x1="28" y1="14" x2="34" y2="8" stroke={strokeColor} strokeWidth={strokeWidth} />
          <circle cx="35" cy="7" r="2" stroke={strokeColor} strokeWidth={strokeWidth} />
          <line x1="30" y1="20" x2="36" y2="20" stroke={strokeColor} strokeWidth={strokeWidth} />
          <circle cx="37" cy="20" r="1.5" stroke={strokeColor} strokeWidth={strokeWidth} />
        </svg>
      );
    case 'canal':
      return (
        <svg className={iconClass} viewBox="0 0 40 40" fill="none">
          <path d="M16 8C16 8 14 14 14 22C14 30 17 34 20 34C23 34 26 30 26 22C26 14 24 8 24 8" stroke={strokeColor} strokeWidth={strokeWidth} />
          <line x1="20" y1="18" x2="20" y2="30" stroke={strokeColor} strokeWidth={strokeWidth} />
          <path d="M18 22C18 22 16 24 16 26C16 28 18 30 20 30" stroke={strokeColor} strokeWidth={strokeWidth} />
          <path d="M22 20C22 20 24 22 24 24C24 26 22 28 20 28" stroke={strokeColor} strokeWidth={strokeWidth} opacity={0.5} />
        </svg>
      );
    case 'harmonizacao':
      return (
        <svg className={iconClass} viewBox="0 0 40 40" fill="none">
          <path d="M20 6C20 6 12 10 12 20C12 28 16 34 20 34C24 34 28 28 28 20C28 10 20 6 20 6Z" stroke={strokeColor} strokeWidth={strokeWidth} />
          <circle cx="16" cy="18" r="1" fill={strokeColor} />
          <circle cx="24" cy="18" r="1" fill={strokeColor} />
          <circle cx="18" cy="26" r="1" fill={strokeColor} opacity={0.4} />
          <circle cx="22" cy="24" r="1" fill={strokeColor} opacity={0.4} />
          <circle cx="20" cy="30" r="1" fill={strokeColor} opacity={0.4} />
        </svg>
      );
    case 'ortodontia':
      return (
        <svg className={iconClass} viewBox="0 0 40 40" fill="none">
          <rect x="10" y="18" width="4" height="6" rx="1" stroke={strokeColor} strokeWidth={strokeWidth} />
          <rect x="16" y="18" width="4" height="6" rx="1" stroke={strokeColor} strokeWidth={strokeWidth} />
          <rect x="22" y="18" width="4" height="6" rx="1" stroke={strokeColor} strokeWidth={strokeWidth} />
          <rect x="10" y="16" width="20" height="2" rx="1" stroke={strokeColor} strokeWidth={strokeWidth} />
          <rect x="10" y="24" width="20" height="2" rx="1" stroke={strokeColor} strokeWidth={strokeWidth} />
          <line x1="8" y1="17" x2="32" y2="17" stroke={strokeColor} strokeWidth={strokeWidth} opacity={0.3} />
          <line x1="8" y1="25" x2="32" y2="25" stroke={strokeColor} strokeWidth={strokeWidth} opacity={0.3} />
        </svg>
      );
    default:
      return null;
  }
};

const treatments = [
  { icon: 'implante', title: 'Implantes Dentários', desc: 'Recupere sua função mastigatória e estética com implantes de alta qualidade e durabilidade.' },
  { icon: 'lente', title: 'Lente de Contato Dental', desc: 'Transforme seu sorriso com lentes ultrafinas que proporcionam resultados naturais e deslumbrantes.' },
  { icon: 'reabilitacao', title: 'Reabilitação Oral', desc: 'Restauração completa da função e estética bucal para casos complexos.' },
  { icon: 'clareamento', title: 'Clareamento Dental', desc: 'Técnicas seguras e eficazes para um sorriso mais branco e radiante.' },
  { icon: 'limpeza', title: 'Limpeza Dental', desc: 'Prevenção e manutenção da saúde bucal com limpeza profissional completa.' },
  { icon: 'canal', title: 'Tratamento de Canal', desc: 'Tratamento endodôntico realizado com tecnologia moderna para preservar seu dente natural.' },
  { icon: 'harmonizacao', title: 'Harmonização Facial', desc: 'Procedimentos estéticos que realçam sua beleza natural de forma equilibrada.' },
  { icon: 'ortodontia', title: 'Ortodontia', desc: 'Alinhamento dental com técnicas modernas, incluindo aparelhos invisíveis.' },
];

export default function Tratamentos() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Header entrance
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      // Cards entrance
      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      // Icon pulse
      const icons = gridRef.current?.querySelectorAll('.treatment-icon-wrapper');
      icons?.forEach((icon, i) => {
        gsap.to(icon, {
          scale: 1.03,
          duration: 4,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          delay: i * 0.3,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="tratamentos" ref={sectionRef} className="bg-white py-24 lg:py-32">
      <div className="section-padding">
        <div className="container-limit">
          {/* Header */}
          <div ref={headerRef} className="text-center mb-16">
            <div className="label-text mb-4">NOSSOS TRATAMENTOS</div>
            <h2 className="font-display text-[32px] sm:text-[42px] text-gold leading-[1.1] mb-4">
              Soluções completas para seu sorriso
            </h2>
            <p className="font-body font-light text-base text-warm-gray max-w-[640px] mx-auto">
              Oferecemos soluções completas para reabilitação e estética dental e facial, sempre com
              foco no seu bem-estar e nos melhores resultados.
            </p>
          </div>

          {/* Bento Grid */}
          <div
            ref={gridRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {treatments.map((treatment) => (
              <div
                key={treatment.title}
                className="bg-white border border-light-gray rounded-[20px] p-7 flex flex-col items-start group hover:border-gold-light hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(196,163,90,0.12)] transition-all duration-[350ms]"
              >
                {/* Icon circle */}
                <div className="treatment-icon-wrapper w-[72px] h-[72px] rounded-full border border-gold bg-light-gold flex items-center justify-center mb-5">
                  <TreatmentIcon type={treatment.icon} />
                </div>

                {/* Title */}
                <h3 className="font-display text-[22px] leading-[1.2] text-gold mb-3">
                  {treatment.title}
                </h3>

                {/* Description */}
                <p className="font-body font-light text-[15px] leading-[1.6] text-warm-gray">
                  {treatment.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
