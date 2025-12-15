"use client";

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { IconType } from 'react-icons';
import { SiJavascript, SiTypescript, SiHtml5, SiCss3 } from 'react-icons/si';
import { FaReact, FaPython, FaGitAlt, FaBroadcastTower } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const technologies = [
  { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-500" },
  { name: "React", icon: FaReact, color: "text-cyan-400" },
  { name: "HTML", icon: SiHtml5, color: "text-orange-500" },
  { name: "CSS", icon: SiCss3, color: "text-blue-400" },
  { name: "Python", icon: FaPython, color: "text-yellow-300" },
  { name: "N8N", icon: FaBroadcastTower, color: "text-pink-500" },
  { name: "Git", icon: FaGitAlt, color: "text-red-500" },
];

export default function TechSection() {
  const container = useRef(null);

  useGSAP(() => {
    gsap.to(".tech-card", {
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
        toggleActions: "play none none reverse"
      },
      scale: 1,
      opacity: 1,
      duration: 1,
      stagger: 0.1,
      ease: "elastic.out(1, 0.5)"
    });
  }, { scope: container });

  return (
    <div ref={container} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-black text-yellow-400 mb-12 uppercase tracking-wide text-center">
        Tecnologias
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {technologies.map((tech) => {
          const Icon = tech.icon;
          return (
            <div
              key={tech.name}
              className="tech-card flex flex-col items-center p-3 rounded-2xl bg-[#180F21] border border-white/5 hover:border-yellow-400/50 transition-all duration-300 group hover:transform hover:scale-105 opacity-0 scale-50"
            >
              <div className="relative mb-4 transition-transform duration-300 group-hover:rotate-6">
                <Icon className={`w-48 h-48 ${tech.color} drop-shadow-lg`} />
              </div>
              <span className="font-bold text-xl text-yellow-200 group-hover:text-yellow-400 transition-colors">
                {tech.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}