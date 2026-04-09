'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { handleNavClick } from '@/components/Navbar';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Parallax Effect only for no-preference
      gsap.to(bgRef.current, {
        y: '20%',
        opacity: 0,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Entrance Animation - Lighter for better TBT/LCP
      const tl = gsap.timeline();
      tl.from([titleRef.current, subtitleRef.current, ctaRef.current], {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      // Very simple fade for reduced motion
      gsap.from([titleRef.current, subtitleRef.current, ctaRef.current], {
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
      });
    });

    return () => mm.revert();
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="inicio"
      className="relative h-dvh w-full overflow-hidden flex items-center justify-center text-center bg-dark-bg"
    >
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-[120%] -top-[10%]" // Extra height for parallax
      >
        <Image
          src="/workout.jpg"
          alt="Treino Intenso na Life Fit"
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover brightness-50"
        />
        {/* Overlay base */}
        <div className="absolute inset-0 bg-black/40" />
        {/* Gradiente no topo para visibilidade da Navbar */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-transparent h-1/3" />
      </div>

      <div className="relative z-10 max-w-4xl px-6 pt-20">
        <h1
          ref={titleRef}
          className="text-4xl md:text-8xl font-black text-white uppercase tracking-tighter leading-[0.9] drop-shadow-2xl"
        >
          Transforme seu corpo <br />
          <span className="text-brand-green">Treinando no seu ritmo</span>
        </h1>
        <p
          ref={subtitleRef}
          className="mt-6 text-lg md:text-xl text-white/90 max-w-2xl mx-auto"
        >
          A estrutura que você precisa e a flexibilidade que sua rotina exige.
        </p>
        <button
          ref={ctaRef}
          type="button"
          onClick={(e) => handleNavClick(e, '#planos')}
          aria-label="Ver nossos planos e fazer matrícula"
          className="mt-10 bg-brand-green text-black px-10 py-4 rounded-full font-bold text-lg hover:brightness-110 hover:scale-105 active:scale-95 shadow-2xl"
        >
          Matrícula Online
        </button>
      </div>
    </section>
  );
}
