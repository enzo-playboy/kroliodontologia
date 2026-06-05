import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Sobre() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Image entrance
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { opacity: 0, x: -50 },
          {
            opacity: 1,
            x: 0,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              once: true,
            },
          }
        );
      }

      // Text entrance
      if (textRef.current) {
        gsap.fromTo(
          textRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="sobre" ref={sectionRef} className="bg-white py-24 lg:py-32">
      <div className="section-padding">
        <div className="container-limit flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left image */}
          <div ref={imageRef} className="w-full lg:w-1/2">
            <img
              src="/assets/clinic-interior.jpg"
              alt="Interior da clínica Kroll Odontologia"
              className="w-full rounded-[20px]"
              style={{
                boxShadow: '0 20px 60px rgba(0,0,0,0.08)',
                aspectRatio: '3/2',
                objectFit: 'cover',
              }}
            />
          </div>

          {/* Right text */}
          <div ref={textRef} className="w-full lg:w-1/2">
            <div className="label-text mb-4">QUEM SOMOS</div>
            <h2 className="font-display text-[32px] sm:text-[42px] text-gold leading-[1.1] mb-6">
              Transformar sorrisos é a nossa maior realização
            </h2>
            <p className="font-body text-[17px] text-charcoal leading-[1.8] mb-5">
              Nossa clínica foi criada com a missão de oferecer tratamentos odontológicos de
              excelência em um ambiente acolhedor e moderno.
            </p>
            <p className="font-body text-[17px] text-charcoal leading-[1.8]">
              Acreditamos que um sorriso saudável e bonito vai além da estética — ele impacta
              diretamente na autoestima e qualidade de vida. Por isso, desenvolvemos protocolos
              personalizados que consideram as necessidades individuais de cada paciente.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
