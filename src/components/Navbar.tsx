"use client";

import { useState } from "react";
import { Menu, X, Music } from "lucide-react";

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#atracoes", label: "Atrações" },
  { href: "#programacao", label: "Programação" },
  { href: "#food", label: "Food Trucks" },
  { href: "#patrocinadores", label: "Patrocinadores" },
  { href: "#voluntarios", label: "Voluntários" },
  { href: "#contato", label: "Contato" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-purple-950/80 backdrop-blur-md border-b border-purple-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2 group">
            <Music className="w-7 h-7 text-gold-500 group-hover:rotate-12 transition-transform" />
            <span className="text-xl font-bold bg-gradient-to-r from-gold-500 to-gold-300 bg-clip-text text-transparent">
              Festival Gospel
            </span>
          </a>

          <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-purple-200 hover:text-gold-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/16177679456?text=Quero%20saber%20mais%20sobre%20o%20Festival%20Gospel!"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold-500 text-purple-950 px-4 py-2 rounded-full text-sm font-bold hover:bg-gold-400 transition-colors"
            >
              Garanta seu Ingresso
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-purple-200 hover:text-gold-400"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-purple-950/95 backdrop-blur-md border-t border-purple-800/50">
          <div className="px-4 py-4 space-y-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block text-purple-200 hover:text-gold-400 transition-colors py-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/16177679456?text=Quero%20saber%20mais%20sobre%20o%20Festival%20Gospel!"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-gold-500 text-purple-950 px-4 py-3 rounded-full text-center font-bold hover:bg-gold-400 transition-colors"
            >
              Garanta seu Ingresso
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
