"use client";

import Image from "next/image";
import { Calendar, MapPin, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/crowd-purple.jpg"
          alt="Multidão adorando"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-purple-950/70 via-purple-900/60 to-purple-950/90" />
      </div>

      {/* Animated particles/sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gold-400 rounded-full opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `sparkle ${2 + Math.random() * 3}s ease-in-out ${Math.random() * 2}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block bg-gold-500/20 border border-gold-500/40 text-gold-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-6 uppercase tracking-widest">
            1a Edicao
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-black mb-6 leading-tight"
        >
          <span className="bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 bg-clip-text text-transparent animate-gradient">
            Festival
          </span>
          <br />
          <span className="text-white">Gospel</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl text-purple-200 mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          Uma noite historica de adoracao, musica e comunhao.
          <br />
          <span className="text-gold-400 font-semibold">
            Palavra de Deus, ministracao, oracao e muita uncao!
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 text-sm sm:text-base"
        >
          <div className="flex items-center gap-2 bg-purple-900/60 backdrop-blur-sm px-4 py-2.5 rounded-full border border-purple-700/50">
            <Calendar className="w-4 h-4 text-gold-500" />
            <span className="text-white font-medium">8 de Agosto, 2026</span>
          </div>
          <div className="flex items-center gap-2 bg-purple-900/60 backdrop-blur-sm px-4 py-2.5 rounded-full border border-purple-700/50">
            <Clock className="w-4 h-4 text-gold-500" />
            <span className="text-white font-medium">Portas as 15h</span>
          </div>
          <div className="flex items-center gap-2 bg-purple-900/60 backdrop-blur-sm px-4 py-2.5 rounded-full border border-purple-700/50">
            <MapPin className="w-4 h-4 text-gold-500" />
            <span className="text-white font-medium">TDM Church, Malden MA</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://wa.me/16177679456?text=Quero%20garantir%20meu%20ingresso%20para%20o%20Festival%20Gospel!"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold-500 text-purple-950 px-8 py-4 rounded-full text-lg font-black hover:bg-gold-400 transition-all hover:scale-105 animate-glow"
          >
            Garanta seu Ingresso
          </a>
          <a
            href="#sobre"
            className="border-2 border-purple-400 text-purple-200 px-8 py-4 rounded-full text-lg font-bold hover:bg-purple-800/40 transition-all hover:border-gold-500 hover:text-gold-400"
          >
            Saiba Mais
          </a>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-purple-950 to-transparent" />
    </section>
  );
}
