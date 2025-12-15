"use client";

import Image from 'next/image';
import Link from 'next/link';
import { projects, Project } from '@/lib/projects';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import ProjectGallery from '@/components/ProjectGallery';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

interface ProjectPageProps {
    params: {
        id: string;
    };
}

export default function ProjectPage({ params }: ProjectPageProps) {
    const project = projects.find((p: Project) => p.id === params.id);
    const container = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(".animate-hero", {
            y: 30,
            opacity: 0,
            duration: 1,
            stagger: 0.2
        })
            .from(".animate-info", {
                x: 30,
                opacity: 0,
                duration: 1,
                stagger: 0.1
            }, "-=0.8");

    }, { scope: container });

    if (!project) {
        notFound();
    }

    return (
        <div ref={container} className="min-h-screen bg-[#100b15] text-yellow-400 p-8 pt-32">
            <div className="max-w-6xl mx-auto">
                <Link href="/#projetos" className="inline-flex items-center text-yellow-400 hover:text-yellow-200 mb-8 transition-colors">
                    <ArrowLeft className="mr-2 h-6 w-6" /> Voltar para Projetos
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                    <div className="animate-hero w-full rounded-3xl overflow-hidden border-2 border-white/5 shadow-2xl h-fit self-start">
                        <Image
                            src={project.imageSrc}
                            alt={project.title}
                            width={1200}
                            height={800}
                            className="w-full h-auto object-contain"
                            priority
                        />
                    </div>

                    <div className="flex flex-col justify-start space-y-8">
                        <h1 className="animate-info text-4xl md:text-6xl font-black uppercase tracking-wide">{project.title}</h1>
                        <p className="animate-info text-xl text-yellow-100/90 leading-relaxed font-light">
                            {project.fullDescription}
                        </p>

                        <div className="animate-info">
                            <h3 className="text-2xl font-bold mb-4 uppercase tracking-wider text-yellow-400/80">Tecnologias Usadas</h3>
                            <div className="flex flex-wrap gap-4">
                                {project.technologies.map((tech) => {
                                    const Icon = tech.icon;
                                    return (
                                        <div key={tech.name} className="flex items-center space-x-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
                                            <Icon className={`w-6 h-6 ${tech.color}`} />
                                            <span className="font-semibold text-yellow-200">{tech.name}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {project.link && project.link !== "#" && (
                            <div className="animate-info pt-4">
                                <Button className="bg-yellow-400 text-[#1F142D] hover:bg-yellow-500 font-bold px-8 py-6 text-lg rounded-xl">
                                    Acessar Projeto
                                </Button>
                            </div>
                        )}
                    </div>
                </div>

                <ProjectGallery images={project.galleryImages} title={project.title} />
            </div>
        </div>
    );
}
