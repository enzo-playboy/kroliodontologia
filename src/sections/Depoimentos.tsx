import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'Ana Carolina M.',
    avatar: '/assets/testimonial-avatar-1.jpg',
    stars: 5,
    quote: 'Minha experiência na Kroll foi transformadora. Depois de anos sem sorrir nas fotos, finalmente tenho um sorriso que me dá confiança. A equipe é extremamente atenciosa e os resultados superaram todas as expectativas.',
    date: '2 semanas atrás',
  },
  {
    name: 'Ricardo S.',
    avatar: '/assets/testimonial-avatar-2.jpg',
    stars: 5,
    quote: 'Fiz implantes e o resultado ficou perfeito. O atendimento desde a primeira consulta foi impecável. Me sinto revigorado e com autoestima renovada. Recomendo a todos!',
    date: '1 mês atrás',
  },
  {
    name: 'Fernanda L.',
    avatar: '/assets/testimonial-avatar-3.jpg',
    stars: 5,
    quote: 'Profissionais excelentes, ambiente moderno e acolhedor. O tratamento de canal que eu tanto temia foi feito com muito cuidado e sem dor. Agora sou paciente fiel da clínica.',
    date: '3 semanas atrás',
  },
];

export default function Depoimentos() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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
      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.15,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="depoimentos" ref={sectionRef} className="bg-light-gold py-24 lg:py-32">
      <div className="section-padding">
        <div className="container-limit">
          {/* Header */}
          <div ref={headerRef} className="text-center mb-14">
            <div className="label-text mb-4">DEPOIMENTOS</div>
            <h2 className="font-display text-[32px] sm:text-[42px] text-gold leading-[1.1] mb-4">
              O que nossos pacientes dizem
            </h2>
            <p className="font-body font-light text-base text-warm-gray">
              Conheça as histórias de satisfação dos nossos pacientes.
            </p>
          </div>

          {/* Cards */}
          <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white border border-border-gray rounded-[20px] p-8 flex flex-col hover:-translate-y-1 hover:shadow-lg hover:border-gold-light transition-all duration-[350ms]"
              >
                {/* Top row */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-12 h-12 rounded-full border-2 border-gold object-cover"
                    />
                    <span className="font-body font-semibold text-base text-charcoal">
                      {t.name}
                    </span>
                  </div>
                  {/* Google G logo */}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} size={16} className="text-gold" fill="#C4A35A" />
                  ))}
                </div>

                {/* Quote */}
                <p className="font-display text-lg leading-[1.5] text-charcoal mb-4 flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Date */}
                <span className="font-body text-[13px] text-warm-gray">{t.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
