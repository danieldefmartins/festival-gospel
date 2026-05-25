import Image from "next/image";
import { MessageCircle, Calendar, MapPin } from "lucide-react";

export default function CTA() {
  return (
    <section
      id="contato"
      className="py-24 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/crowd-silhouettes.jpg"
          alt="Silhuetas na adoração"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-purple-950/80 via-purple-900/70 to-purple-950/90" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block bg-gold-500/20 border border-gold-500/40 text-gold-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-6 uppercase tracking-widest">
          Nao fique de fora
        </span>

        <h2 className="text-4xl sm:text-6xl font-black text-white mb-6">
          Voce e sua familia sao{" "}
          <span className="bg-gradient-to-r from-gold-500 to-gold-300 bg-clip-text text-transparent">
            bem-vindos!
          </span>
        </h2>

        <p className="text-purple-200 text-lg sm:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
          Garanta seu lugar nesta noite especial de adoracao, Palavra e uncao do
          Espirito Santo. Venha com toda a familia!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <div className="flex items-center gap-2 text-purple-200">
            <Calendar className="w-5 h-5 text-gold-500" />
            <span>8 de Agosto, 2026</span>
          </div>
          <span className="hidden sm:block text-purple-600">|</span>
          <div className="flex items-center gap-2 text-purple-200">
            <MapPin className="w-5 h-5 text-gold-500" />
            <span>TDM Church, Malden MA</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/16177679456?text=Quero%20garantir%20meu%20ingresso%20para%20o%20Festival%20Gospel!"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold-500 text-purple-950 px-8 py-4 rounded-full text-lg font-black hover:bg-gold-400 transition-all hover:scale-105 animate-glow"
          >
            <MessageCircle className="w-5 h-5" />
            Garantir Ingresso via WhatsApp
          </a>
          <a
            href="https://www.instagram.com/cafecamigas"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-purple-400 text-purple-200 px-8 py-4 rounded-full text-lg font-bold hover:bg-purple-800/40 transition-all hover:border-gold-500 hover:text-gold-400"
          >
            Siga no Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
