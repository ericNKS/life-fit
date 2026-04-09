'use client';

import { useRef } from 'react';
import { MapPin, Instagram, Facebook, Youtube, Phone, Mail } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function LocationAndFooter() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from(containerRef.current?.children || [], {
      opacity: 0,
      y: 20,
      duration: 1,
      stagger: 0.1,
      ease: 'power2.out',
      force3D: true,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 85%',
      },
    });
  }, { scope: containerRef });

  return (
    <footer
      ref={containerRef}
      id="localizacao"
      className="bg-dark-bg text-white pt-24 pb-12 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Informações */}
          <div>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-8">
              Onde <span className="text-brand-green">Estamos</span>
            </h2>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-brand-green shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="font-bold text-lg">Endereço Principal</h3>
                  <p className="text-white/80">Av. Paulista, 1000 - Bela Vista, São Paulo - SP</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-brand-green shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="font-bold text-lg">Telefone</h3>
                  <p className="text-white/80">(11) 99999-9999</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-brand-green shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="font-bold text-lg">E-mail</h3>
                  <p className="text-white/80">contato@lifefit.com.br</p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Siga-nos no Instagram" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-green hover:text-black transition-all">
                <Instagram className="w-5 h-5" aria-hidden="true" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Siga-nos no Facebook" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-green hover:text-black transition-all">
                <Facebook className="w-5 h-5" aria-hidden="true" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="Inscreva-se no nosso canal do Youtube" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-green hover:text-black transition-all">
                <Youtube className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Mapa Placeholder */}
          <div className="h-[400px] bg-white/5 rounded-3xl border border-white/10 overflow-hidden relative group">
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white/40 group-hover:text-brand-green/40 transition-colors">
              <MapPin className="w-16 h-16 mb-4" aria-hidden="true" />
              <span className="font-bold uppercase tracking-widest text-sm text-center px-6">
                Integração com Google Maps <br /> em breve
              </span>
            </div>
            {/* Overlay sutil para simular mapa */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/40 pointer-events-none" />
          </div>
        </div>

        <div className="border-t border-white/10 pt-12 flex flex-col md:row items-center justify-between gap-6 text-sm text-white/80">
          <div className="font-bold text-white tracking-tighter">
            LIFE <span className="text-brand-green">FIT</span> © 2026
          </div>
          <div className="flex gap-8">
            <a href="https://lifefit.com.br/privacidade" className="hover:text-brand-green transition-colors">Política de Privacidade</a>
            <a href="https://lifefit.com.br/termos" className="hover:text-brand-green transition-colors">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
