"use client";

import { useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';

interface ProjectGalleryProps {
    images: string[];
    title: string;
}

export default function ProjectGallery({ images, title }: ProjectGalleryProps) {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    return (
        <div className="mt-20">
            <h2 className="text-3xl font-bold mb-10 border-l-4 border-yellow-400 pl-4 uppercase">Galeria do Projeto</h2>

            {/* Grid of Thumbnails (Fixed Size) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {images.map((img, idx) => (
                    <div
                        key={idx}
                        className={`relative h-64 w-full rounded-xl overflow-hidden border border-white/10 hover:border-yellow-400/50 transition-all duration-300 group hover:scale-[1.02] cursor-pointer ${idx === 0 ? 'md:col-span-2 md:h-full lg:col-span-1 lg:h-64' : ''}`}
                        onClick={() => setSelectedImage(img)}
                    >
                        <Image
                            src={img}
                            alt={`${title} screenshot ${idx + 1}`}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                            <span className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/50 px-4 py-2 rounded-full transition-opacity">
                                Ver Ampliado
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm transition-all animate-in fade-in duration-200"
                    onClick={() => setSelectedImage(null)}
                >
                    <button
                        className="absolute top-6 right-6 text-white/70 hover:text-yellow-400 transition-colors"
                        onClick={() => setSelectedImage(null)}
                    >
                        <X size={48} />
                    </button>

                    <div
                        className="relative w-full h-full max-w-7xl max-h-screen flex items-center justify-center p-4"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={selectedImage}
                            alt="Full size view"
                            width={1920}
                            height={1080}
                            className="w-full h-full object-contain max-h-[90vh]"
                            quality={100}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
