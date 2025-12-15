"use client";

import Image from 'next/image';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function HomeSection() {
  const container = useRef(null);
  const profileImage = useRef(null);
  const title = useRef(null);
  const subtitle = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(profileImage.current, {
      scale: 0,
      opacity: 0,
      duration: 1.5,
      ease: "elastic.out(1, 0.5)"
    })
      .from(title.current, {
        y: 50,
        opacity: 0,
        duration: 1
      }, "-=1")
      .from(subtitle.current, {
        x: 20,
        opacity: 0,
        duration: 1
      }, "-=0.8");

  }, { scope: container });

  return (
    <div ref={container} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between min-h-[calc(100vh-80px)] py-12 md:py-0">

      <div className="order-2 md:order-1 text-center md:text-left md:w-1/2 mt-10 md:mt-0 z-10">
        <h1 ref={title} className="text-6xl md:text-8xl font-black tracking-tighter text-yellow-400 mb-4 font-serif" style={{ fontFamily: 'Georgia, serif' }}>
          Port<span className="text-yellow-400">fó</span>lio
        </h1>
        <p ref={subtitle} className="text-lg text-yellow-200 max-w-sm ml-auto md:ml-0 md:text-right font-light tracking-wide">
          BIANCA ROCHA | ESTUDANTE DE CIÊNCIAS DA COMPUTAÇÃO | MOVIDA A CAFÉ E DESAFIOS.
        </p>
      </div>

      <div className="order-1 md:order-2 md:w-1/2 flex justify-center md:justify-end w-full">
        <div ref={profileImage} className="relative w-full max-w-[500px] aspect-square">
          <div className="absolute inset-0 bg-yellow-400/20 rounded-[2rem] transform rotate-6 scale-105 blur-sm transition-transform hover:rotate-3"></div>
          <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400 to-red-500 rounded-[2rem] -rotate-3 opacity-30"></div>
          <div className="relative w-full h-full rounded-[2rem] overflow-hidden border-2 border-yellow-400/20 shadow-2xl transition-transform hover:scale-[1.01] duration-500">
            <Image
              src="/images/FotoPerfil.jpg"
              alt="Foto de Perfil de Bianca Rocha"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}