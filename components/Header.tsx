import Link from 'next/link';
import { Button } from './ui/button';

const navItems = [
    { name: "Home", href: "#home" },
    { name: "Projetos", href: "#projetos" },
    { name: "Tecnologias", href: "#tecnologias" },
    { name: "Contato", href: "#contato" },
];

export default function Header() {
    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-[#1F142D]/90 backdrop-blur-sm shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-end">
                <nav className="space-x-4">
                    {navItems.map((item) => (
                        <Button asChild key={item.name} variant="ghost" className="text-sm font-semibold text-yellow-400 hover:bg-[#341F48]">
                            <Link href={item.href}>{item.name}</Link>
                        </Button>
                    ))}
                </nav>
            </div>
        </header>
    );
}