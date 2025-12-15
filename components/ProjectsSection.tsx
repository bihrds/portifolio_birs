"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { projects, Project } from '@/lib/projects';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

const ProjectCard: React.FC<typeof projects[0]> = ({ title, shortDescription, imageSrc, id }) => (
  <Card className="project-card bg-[#341F48] border-none text-yellow-400 overflow-hidden transition-transform transform hover:scale-[1.02] duration-300 flex flex-col h-full opacity-0 translate-y-10">
    <CardContent className="p-0">
      <div className="relative h-56 w-full">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover"
        />
      </div>
    </CardContent>
    <CardHeader>
      <CardTitle className="text-yellow-400 font-bold text-2xl">{title}</CardTitle>
      <CardDescription className="text-yellow-200/80 text-lg">{shortDescription}</CardDescription>
    </CardHeader>
    <div className="p-6 pt-0 mt-auto">
      <Link href={`/projects/${id}`} passHref>
        <Button variant="outline" className="w-full bg-yellow-400 text-[#1F142D] hover:bg-yellow-500 hover:text-[#1F142D] font-bold text-lg py-6">
          Ver Detalhes
        </Button>
      </Link>
    </div>
  </Card>
);

export default function ProjectsSection() {
  const container = useRef(null);

  useGSAP(() => {
    gsap.to(".project-card", {
      scrollTrigger: {
        trigger: container.current,
        start: "top 75%",
        toggleActions: "play none none reverse"
      },
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.2,
      ease: "power2.out"
    });
  }, { scope: container });

  return (
    <div ref={container} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-5xl font-black text-yellow-400 mb-12 uppercase tracking-wide text-center">
        Projetos
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {projects.map((project: Project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </div>
  );
}