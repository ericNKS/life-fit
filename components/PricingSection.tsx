'use client';

import { useState, useRef } from 'react';
import { Check } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

const PLANS = [
  {
    id: 'basic',
    name: 'BÁSICO',
    subtitle: 'Ideal para quem quer começar com foco e qualidade.',
    monthly: '99,90',
    annual: '79,90',
    features: ['Acesso a 1 Unidade', 'Horário Livre de Treino', 'Vestiários Completos'],
    isPopular: false,
  },
  {
    id: 'premium',
    name: 'PREMIUM',
    subtitle: 'Acesso total, benefícios exclusivos e resultados máximos.',
    monthly: '149,90',
    annual: '119,90',
    features: ['Acesso a TODAS Unidades', 'Aulas Coletivas Inclusas', 'Avaliação Bioimpedância Mensal', 'Área VIP de Descanso'],
    isPopular: true,
  }
];

export default function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);



  return (
    <section
      ref={containerRef}
      id="planos"
      className="py-32 bg-white px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-text-dark uppercase tracking-tight">
            Escolha seu <span className="text-brand-green-dark">Plano</span>
          </h2>
          <p className="mt-4 text-text-dark font-medium max-w-lg mx-auto opacity-80">
            A flexibilidade que você precisa para atingir seus objetivos com a melhor estrutura.
          </p>

          {/* Toggle Switch */}
          <div className="mt-12 flex items-center justify-center gap-6">
            <span className={cn("text-sm font-black transition-colors duration-300", !isAnnual ? "text-text-dark" : "text-gray-600")}>
              MENSAL
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              aria-label="Alternar entre planos mensal e anual"
              aria-pressed={isAnnual}
              className="w-20 h-10 bg-gray-200 rounded-full p-1.5 relative transition-all duration-300 border-2 border-gray-300"
            >
              <div
                className={cn(
                  "w-6 h-6 bg-brand-green rounded-full shadow-md transition-transform duration-500 ease-in-out",
                  isAnnual ? "translate-x-10" : "translate-x-0"
                )}
              />
            </button>
            <span className={cn("text-sm font-black transition-colors duration-300 flex items-center gap-2", isAnnual ? "text-text-dark" : "text-gray-600")}>
              ANUAL <span className="bg-brand-green text-black px-2 py-1 rounded-md text-[10px] uppercase font-black shadow-sm">Economize 20%</span>
            </span>
          </div>
        </div>

        {/* Grid com items-stretch garante que os cards tenham a mesma altura */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          {PLANS.map((plan, index) => (
            <div
              key={plan.id}
              ref={(el) => { if (el) cardsRef.current[index] = el; }}
              className={cn(
                "p-10 md:p-14 rounded-[40px] flex flex-col transition-all duration-500 relative h-full hover:scale-105 ",
                plan.isPopular
                  ? "bg-dark-bg text-white border-2 border-brand-green shadow-sm hover:shadow-2xl shadow-brand-green"
                  : "bg-light-bg text-text-dark border-2 border-gray-200 shadow-sm hover:shadow-2xl"
              )}
            >
              {plan.isPopular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-brand-green text-black px-8 py-2.5 rounded-full text-xs font-black uppercase tracking-widest shadow-xl">
                  Recomendado
                </div>
              )}

              {/* Flex-grow no container superior empurra o botão para baixo */}
              <div className="flex-grow flex flex-col items-center text-center">
                <h3 className="text-3xl font-black mb-3 uppercase tracking-tight">{plan.name}</h3>
                <p className={cn(
                  "text-sm mb-12 font-medium leading-relaxed max-w-[240px]",
                  plan.isPopular ? "text-white" : "text-text-dark opacity-80"
                )}>
                  {plan.subtitle}
                </p>

                <div className="flex items-baseline mb-12">
                  <span className="text-xl font-bold mr-1">R$</span>
                  <span className={cn(
                    "text-7xl font-black tracking-tighter transition-all duration-500",
                    plan.isPopular ? "text-brand-green" : "text-text-dark"
                  )}>
                    {isAnnual ? plan.annual : plan.monthly}
                  </span>
                  <span className={cn(
                    "text-xs font-black ml-2 uppercase",
                    plan.isPopular ? "text-white/80" : "text-text-dark/60"
                  )}>/ mês</span>
                </div>

                <ul className="space-y-6 mb-14 w-full text-left max-w-[280px]">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-4 text-sm font-bold">
                      <div className="w-6 h-6 rounded-full bg-brand-green flex items-center justify-center shrink-0 shadow-sm">
                        <Check className="w-3.5 h-3.5 text-black" aria-hidden="true" strokeWidth={4} />
                      </div>
                      <span className={plan.isPopular ? "text-white" : "text-text-dark"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Botão sempre alinhado na base */}
              <button 
                type="button"
                aria-label={`Matrícula imediata no plano ${plan.name}`}
                className={cn(
                "w-full py-6 rounded-3xl font-black text-xs uppercase tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-95 shadow-xl mt-auto",
                plan.isPopular
                  ? "bg-brand-green text-black hover:brightness-110"
                  : "bg-text-dark text-white hover:bg-black"
              )}>
                Matrícula Imediata
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
