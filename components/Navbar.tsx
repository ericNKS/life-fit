'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { useGSAP } from '@gsap/react';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Por que nós?', href: '#porque-nos' },
  { label: 'Planos', href: '#planos' },
  { label: 'Localização', href: '#localizacao' },
];

export const handleNavClick = (e: React.MouseEvent<HTMLElement>, href: string) => {
  e.preventDefault();
  gsap.to(window, {
    duration: 1.2,
    scrollTo: { y: href, offsetY: 80 },
    ease: 'power4.inOut',
  });
};

export default function Navbar() {
  const headerRef = useRef<HTMLHeadElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useGSAP(() => {
    ScrollTrigger.create({
      start: 'top -50px',
      onUpdate: (self) => {
        setIsScrolled(self.direction > 0 || self.scroll() > 50);
      },
    });
  }, { scope: headerRef });

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed top-0 left-0 w-full z-[100] transition-all duration-500 px-6 py-4 flex items-center justify-between",
        isScrolled
          ? "bg-white text-text-dark shadow-xl py-3"
          : "bg-transparent text-white"
      )}
    >
      {/* Logo */}
      <a
        href="#inicio"
        onClick={(e) => handleNavClick(e, '#inicio')}
        aria-label="LIFE FIT - Voltar ao início"
        className="text-2xl font-black tracking-tighter hover:opacity-80 transition-opacity"
      >
        LIFE <span className="text-brand-green">FIT</span>
      </a>

      {/* Nav Desktop */}
      <nav aria-label="Menu Principal" className="hidden md:flex items-center space-x-10">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => handleNavClick(e, link.href)}
            className={cn(
              "text-sm font-bold uppercase tracking-widest transition-all hover:text-brand-green relative group",
              !isScrolled && "drop-shadow-md" // Garante visibilidade sobre o Hero
            )}
          >
            {link.label}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-green transition-all group-hover:w-full" />
          </a>
        ))}
      </nav>

      {/* CTA */}
      <button
        type='button'
        aria-label="Ir para seção de matrículas"
        className="bg-brand-green text-black px-7 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:brightness-110 hover:scale-105 active:scale-95 transition-all shadow-lg"
        onClick={(e) => handleNavClick(e, '#planos')}
      >
        Matrícula Online
      </button>
    </header>
  );
}
