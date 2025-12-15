"use client";

import Link from 'next/link';
import { IconType } from 'react-icons';
import { FaGithub, FaInstagram, FaEnvelope, FaLinkedin } from 'react-icons/fa';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

interface ContactLinkProps {
  Icon: IconType;
  label: string;
  value: string;
  href: string;
}

const ContactLink: React.FC<ContactLinkProps> = ({ Icon, label, value, href }) => (
  <Link
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="contact-card flex flex-col items-center space-y-2 p-6 rounded-2xl bg-[#180F21] border border-white/5 hover:border-yellow-400/50 transition-all duration-300 group hover:transform hover:scale-105 opacity-0 scale-50"
  >
    <div className="relative flex-shrink-0 mb-2">
      <Icon className="w-20 h-20 text-yellow-400 object-contain filter group-hover:brightness-125 transition-all drop-shadow-lg" />
    </div>

    <span className="font-bold text-2xl text-yellow-400 tracking-wide">{label}</span>

    <span className="text-yellow-200/60 group-hover:text-yellow-200 transition-colors text-lg text-center">{value}</span>
  </Link>
);

export default function ContactSection() {
  const container = useRef(null);

  useGSAP(() => {
    gsap.to(".contact-card", {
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
        Contato
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <ContactLink
          Icon={FaGithub}
          label="GitHub"
          value="github.com/bihrds"
          href="https://github.com/biancaroc"
        />
        <ContactLink
          Icon={FaInstagram}
          label="Instagram"
          value="@_birs"
          href="https://instagram.com/eubiancarocha_"
        />
        <ContactLink
          Icon={FaEnvelope}
          label="Email"
          value="bianca.rochas@hotmail.com"
          href="mailto:bianca.rochas@hotmail.com"
        />
        <ContactLink
          Icon={FaLinkedin}
          label="LinkedIn"
          value="linkedin.com/in/bianca-rocha"
          href="https://linkedin.com/in/bianca-rocha-da-silva-0b3b76319/"
        />
      </div>
    </div>
  );
}
