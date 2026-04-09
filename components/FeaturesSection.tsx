'use client';

import { useRef } from 'react';
import { Dumbbell, Clock, Users } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: <Dumbbell className="w-12 h-12 text-brand-green" aria-hidden="true" />,
    title: 'Equipamentos de Ponta',
    description: 'Aparelhos modernos e manutenção em dia para garantir a melhor performance no seu treino.',
  },
  {
    icon: <Clock className="w-12 h-12 text-brand-green" aria-hidden="true" />,
    title: 'Horários Flexíveis',
    description: 'Abertos de segunda a domingo, incluindo feriados, para você treinar quando for melhor.',
  },
  {
    icon: <Users className="w-12 h-12 text-brand-green" aria-hidden="true" />,
    title: 'Professores Qualificados',
    description: 'Equipe especializada pronta para montar seu plano de treino e acompanhar sua evolução.',
  },
];

export default function FeaturesSection() {
  const containerRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useGSAP(() => {
    gsap.from(cardsRef.current, {
      opacity: 0,
      y: 50,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power2.out',
      force3D: true,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%', // Começa quando o topo da seção atinge 80% da viewport
      },
    });
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="porque-nos"
      className="py-24 bg-light-bg px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-text-dark uppercase tracking-tight">
            Por que escolher a <span className="text-brand-green-dark">Life Fit?</span>
          </h2>
          <p className="mt-4 text-gray-700 max-w-xl mx-auto">
            Oferecemos uma experiência completa para que você foque apenas no seu resultado.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-text-dark">{feature.title}</h3>
              <p className="text-gray-700 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
