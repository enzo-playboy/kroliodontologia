import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ShieldCheck, Users, Award } from 'lucide-react';

const words = ['VIDAS', 'SAÚDE', 'AUTOESTIMA', 'BEM-ESTAR', 'CONFIDÊNCIA'];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const titleLine1Ref = useRef<HTMLDivElement>(null);
  const titleLine2Ref = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [currentWord, setCurrentWord] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Word carousel cycle
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentWord((prev) => (prev + 1) % words.length);
        setIsTransitioning(false);
      }, 400);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  // Entrance animations
  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      // Label
      tl.fromTo(
        labelRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
      );

      // Title line 1
      tl.fromTo(
        titleLine1Ref.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
        '-=0.2'
      );

      // Title line 2
      tl.fromTo(
        titleLine2Ref.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
        '-=0.3'
      );

      // Body text
      tl.fromTo(
        bodyRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.2'
      );

      // CTAs
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
        '-=0.3'
      );

      // Trust bar
      tl.fromTo(
        trustRef.current?.children || [],
        { opacity: 0 },
        { opacity: 1, stagger: 0.1, duration: 0.5 },
        '-=0.2'
      );

      // Hero image
      tl.fromTo(
        imageRef.current,
        { opacity: 0, x: 40, scale: 1.03 },
        { opacity: 1, x: 0, scale: 1, duration: 1.0, ease: 'power3.out' },
        0.6
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleScrollTo = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100dvh] bg-white flex items-center overflow-hidden pt-[72px]"
    >
      <div className="w-full section-padding">
        <div className="container-limit flex flex-col lg:flex-row items-center gap-8 lg:gap-0">
          {/* Left content */}
          <div className="w-full lg:w-[55%] py-12 lg:py-0">
            {/* Label */}
            <div ref={labelRef} className="label-text mb-6 opacity-0">
              CLÍNICA ODONTOLÓGICA ESPECIALIZADA
            </div>

            {/* Title */}
            <h1 className="font-display text-[40px] sm:text-[52px] lg:text-[64px] leading-[1.05] tracking-[-0.02em] mb-8">
              <div ref={titleLine1Ref} className="opacity-0">
                <span className="text-charcoal">Sorrisos que</span>
              </div>
              <div ref={titleLine2Ref} className="opacity-0 flex flex-wrap items-baseline gap-x-3">
                <span className="text-charcoal">transformam</span>
                <span className="relative inline-block overflow-hidden h-[1.1em] align-bottom">
                  <span
                    className={`inline-block font-display italic font-medium text-gold transition-all duration-700 ${
                      isTransitioning
                        ? 'transform -translate-y-full opacity-0'
                        : 'transform translate-y-0 opacity-100'
                    }`}
                    style={{
                      transitionTimingFunction: 'cubic-bezier(0.76, 0, 0.24, 1)',
                    }}
                  >
                    {words[currentWord]}
                  </span>
                </span>
              </div>
            </h1>

            {/* Body */}
            <p
              ref={bodyRef}
              className="font-body text-[17px] leading-[1.7] text-warm-gray max-w-[480px] opacity-0"
            >
              Na Kroll Odontologia, acreditamos que um sorriso saudável é a porta de entrada para
              uma vida mais feliz. Nossa equipe de especialistas combina tecnologia de ponta com um
              atendimento humanizado para transformar sua saúde bucal e elevar sua autoestima.
            </p>

            {/* CTA Group */}
            <div ref={ctaRef} className="flex flex-wrap gap-4 mt-10 opacity-0">
              <button
                onClick={() => handleScrollTo('#footer')}
                className="h-12 px-8 bg-gold text-white font-body font-semibold text-sm tracking-[0.1em] rounded-lg hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(196,163,90,0.25)] transition-all duration-300"
              >
                AGENDAR CONSULTA
              </button>
              <button
                onClick={() => handleScrollTo('#tratamentos')}
                className="h-12 px-8 bg-transparent border-2 border-gold text-gold font-body font-semibold text-sm tracking-[0.1em] rounded-lg hover:bg-gold hover:text-white transition-all duration-300"
              >
                CONHEÇA NOSSOS TRATAMENTOS
              </button>
            </div>

            {/* Trust Bar */}
            <div ref={trustRef} className="flex flex-wrap gap-6 lg:gap-10 mt-12">
              <div className="flex items-center gap-2">
                <ShieldCheck size={20} className="text-gold flex-shrink-0" />
                <span className="font-body text-sm text-warm-gray">Mais de 15 anos de experiência</span>
              </div>
              <div className="flex items-center gap-2">
                <Users size={20} className="text-gold flex-shrink-0" />
                <span className="font-body text-sm text-warm-gray">+5.000 pacientes atendidos</span>
              </div>
              <div className="flex items-center gap-2">
                <Award size={20} className="text-gold flex-shrink-0" />
                <span className="font-body text-sm text-warm-gray">Tecnologia de ponta</span>
              </div>
            </div>
          </div>

          {/* Right image */}
          <div className="w-full lg:w-[45%] lg:absolute lg:right-0 lg:top-[72px] lg:bottom-0 opacity-0">
            <div
              ref={imageRef}
              className="relative w-full h-[400px] lg:h-[calc(100dvh-72px)] opacity-0"
            >
              <img
                src="/assets/hero-patient.jpg"
                alt="Paciente sorrindo com confiança"
                className="w-full h-full object-cover rounded-[20px] lg:rounded-r-none lg:rounded-l-[20px]"
                style={{
                  boxShadow: '-20px 20px 60px rgba(0,0,0,0.08)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
