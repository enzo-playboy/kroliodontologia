import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Stethoscope, Cpu, HeartHandshake } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    icon: Stethoscope,
    title: 'PROFISSIONAIS ESPECIALIZADOS',
    body: 'Nossa equipe é formada por especialistas com amplo conhecimento em reabilitação e estética.',
  },
  {
    icon: Cpu,
    title: 'TECNOLOGIA AVANÇADA',
    body: 'Investimos constantemente em equipamentos de última geração para oferecer tratamentos mais precisos e confortáveis.',
  },
  {
    icon: HeartHandshake,
    title: 'ATENDIMENTO HUMANIZADO',
    body: 'Cada paciente é único. Desenvolvemos planos de tratamento personalizados com foco no seu bem-estar e conforto.',
  },
];

export default function Pilares() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !cardsRef.current) return;

    const ctx = gsap.context(() => {
      // Cards entrance
      gsap.fromTo(
        cardsRef.current!.children,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );

      // Icon floating animation
      const icons = cardsRef.current!.querySelectorAll('.pillar-icon');
      icons.forEach((icon, i) => {
        gsap.to(icon, {
          y: -6,
          duration: 3,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          delay: i * 0.5,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-light-gold py-20">
      <div className="section-padding">
        <div ref={cardsRef} className="container-limit grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-white rounded-[20px] p-10 text-center group hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)] hover:-translate-y-1 hover:border hover:border-gold-light transition-all duration-[400ms]"
              style={{
                boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
              }}
            >
              <div className="pillar-icon inline-flex items-center justify-center mb-6">
                <pillar.icon
                  size={48}
                  className="text-gold"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="font-body font-semibold text-[13px] uppercase tracking-[0.1em] text-gold mb-4">
                {pillar.title}
              </h3>
              <p className="font-body font-light text-base text-warm-gray leading-[1.7] max-w-[280px] mx-auto">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
