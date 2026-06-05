import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CTAIntermediario() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Section scale entrance
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, scaleY: 0.95 },
        {
          opacity: 1,
          scaleY: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );

      // Content stagger
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleScrollTo = () => {
    const target = document.querySelector('#footer');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="w-full py-20 opacity-0"
      style={{
        background: 'linear-gradient(135deg, #C4A35A 0%, #D4B76A 100%)',
        transformOrigin: 'center',
      }}
    >
      <div className="section-padding">
        <div ref={contentRef} className="max-w-[700px] mx-auto text-center">
          <h2 className="font-display text-[28px] sm:text-[36px] text-white leading-[1.2] mb-4">
            Descubra o tratamento perfeito para você!
          </h2>
          <p className="font-body text-[17px] text-white/85 mb-8">
            Agende uma avaliação gratuita e descubra como podemos transformar seu sorriso.
          </p>
          <button
            onClick={handleScrollTo}
            className="h-[52px] px-10 bg-white text-gold font-body font-semibold text-sm tracking-[0.1em] rounded-lg hover:bg-warm-white hover:scale-[1.03] hover:shadow-[0_8px_24px_rgba(0,0,0,0.15)] transition-all duration-300"
          >
            AGENDE SUA CONSULTA
          </button>
        </div>
      </div>
    </section>
  );
}
