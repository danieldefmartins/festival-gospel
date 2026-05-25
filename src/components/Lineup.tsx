import Image from "next/image";
import { Star, Mic2 } from "lucide-react";

const headliner = {
  name: "Samuel Messias",
  role: "Headliner",
  image: "/images/crowd-stage.jpg",
  confirmed: true,
};

const localTalents = [
  { name: "Thais Layla Dias", role: "Cantora", confirmed: true },
  { name: "Thais Pires", role: "Cantora", confirmed: true },
  { name: "Luciana Leal", role: "Ministra de Louvor", confirmed: true },
  { name: "Em breve", role: "Mais vozes a confirmar", confirmed: false },
];

export default function Lineup() {
  return (
    <section
      id="atracoes"
      className="py-24 relative bg-gradient-to-b from-purple-950 via-purple-900/50 to-purple-950"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-gold-500 text-sm font-bold uppercase tracking-widest">
            Line-Up
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-3 mb-6">
            Atracoes{" "}
            <span className="bg-gradient-to-r from-gold-500 to-gold-300 bg-clip-text text-transparent">
              Confirmadas
            </span>
          </h2>
        </div>

        {/* Headliner */}
        <div className="mb-16">
          <div className="relative max-w-3xl mx-auto">
            <div className="relative h-80 sm:h-[28rem] rounded-3xl overflow-hidden group">
              <Image
                src={headliner.image}
                alt={headliner.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-950 via-purple-950/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-5 h-5 text-gold-500 fill-gold-500" />
                  <span className="text-gold-500 text-sm font-bold uppercase tracking-widest">
                    Headliner
                  </span>
                </div>
                <h3 className="text-4xl sm:text-5xl font-black text-white mb-2">
                  {headliner.name}
                </h3>
                <span className="inline-block bg-green-500/20 text-green-400 text-xs font-bold px-3 py-1 rounded-full border border-green-500/30">
                  Confirmado
                </span>
              </div>
            </div>
            {/* Glow border */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-gold-500 to-purple-600 rounded-3xl -z-10 opacity-30 blur-sm" />
          </div>
        </div>

        {/* Local Talents */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-white flex items-center justify-center gap-2">
            <Mic2 className="w-6 h-6 text-gold-500" />
            Talentos Locais
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {localTalents.map((talent, i) => (
            <div
              key={i}
              className="bg-purple-900/50 backdrop-blur-sm border border-purple-700/40 rounded-2xl p-6 text-center hover:border-gold-500/50 transition-all group"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-gold-500/20 to-purple-600/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:from-gold-500/30 group-hover:to-purple-600/30 transition-all">
                <Mic2 className="w-8 h-8 text-gold-400" />
              </div>
              <h4 className="text-white font-bold text-lg mb-1">{talent.name}</h4>
              <p className="text-purple-400 text-sm mb-3">{talent.role}</p>
              {talent.confirmed ? (
                <span className="inline-block bg-green-500/20 text-green-400 text-xs font-bold px-3 py-1 rounded-full border border-green-500/30">
                  Confirmada
                </span>
              ) : (
                <span className="inline-block bg-gold-500/20 text-gold-400 text-xs font-bold px-3 py-1 rounded-full border border-gold-500/30">
                  Em Breve
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
