import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Transformacoes() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Text entrance
      if (textRef.current) {
        gsap.fromTo(
          textRef.current.children,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              once: true,
            },
          }
        );
      }

      // Image entrance
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { opacity: 0, x: 60 },
          {
            opacity: 1,
            x: 0,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              once: true,
            },
          }
        );

        // Parallax
        gsap.to(imageRef.current, {
          y: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }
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
    <section ref={sectionRef} className="bg-white py-24 lg:py-32">
      <div className="section-padding">
        <div className="container-limit flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left text */}
          <div ref={textRef} className="w-full lg:w-[45%]">
            <div className="label-text mb-4">NOSSAS TRANSFORMAÇÕES</div>
            <h2 className="font-display text-[32px] sm:text-[42px] text-gold leading-[1.1] mb-6">
              Conheça a transformação dos nossos pacientes
            </h2>
            <p className="font-body font-light text-base text-warm-gray leading-[1.7] max-w-[420px] mb-8">
              Cada sorriso conta uma história. Veja os resultados reais que nossos tratamentos
              proporcionam e imagine o que podemos fazer pelo seu sorriso.
            </p>
            <button
              onClick={() => handleScrollTo('#footer')}
              className="h-12 px-8 bg-gold text-white font-body font-semibold text-sm tracking-[0.1em] rounded-lg hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(196,163,90,0.25)] transition-all duration-300"
            >
              TRANSFORME SEU SORRISO AGORA
            </button>
          </div>

          {/* Right image */}
          <div ref={imageRef} className="w-full lg:w-[55%]">
            <div className="relative">
              <img
                src="/assets/transform-before-after.jpg"
                alt="Transformação dental - antes e depois"
                className="w-full rounded-[20px]"
                style={{
                  boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
                  aspectRatio: '4/3',
                  objectFit: 'cover',
                }}
              />
              <p className="text-center font-body text-[13px] text-warm-gray mt-4">
                Resultado de Reabilitação Oral
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
