import {
  Headphones,
  Camera,
  HandHeart,
  Truck,
  ShieldCheck,
  Sparkles,
  MessageCircle,
} from "lucide-react";

const teams = [
  { icon: Headphones, name: "Som & Iluminacao", description: "Equipe tecnica de audio e luz" },
  { icon: Camera, name: "Midia & Fotos", description: "Cobertura completa do evento" },
  { icon: HandHeart, name: "Recepcao", description: "Acolhimento e hospitalidade" },
  { icon: Truck, name: "Logistica", description: "Organizacao e infraestrutura" },
  { icon: ShieldCheck, name: "Seguranca", description: "Protecao e ordem no evento" },
  { icon: Sparkles, name: "Intercessao", description: "Equipe de oracao pelo evento" },
];

export default function Volunteers() {
  return (
    <section
      id="voluntarios"
      className="py-24 relative bg-gradient-to-b from-purple-950 via-purple-900/30 to-purple-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-gold-500 text-sm font-bold uppercase tracking-widest">
            Sirva com a gente
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-3 mb-6">
            Seja um{" "}
            <span className="bg-gradient-to-r from-gold-500 to-gold-300 bg-clip-text text-transparent">
              Voluntario
            </span>
          </h2>
          <p className="text-purple-300 text-lg max-w-2xl mx-auto">
            Faca parte da equipe que vai fazer este evento acontecer! Escolha uma area
            e venha servir ao Reino de Deus.
          </p>
        </div>

        {/* Teams grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {teams.map((team) => (
            <div
              key={team.name}
              className="bg-purple-900/40 backdrop-blur-sm border border-purple-700/40 rounded-2xl p-6 flex items-center gap-4 hover:border-gold-500/40 transition-all group cursor-pointer"
            >
              <div className="w-14 h-14 bg-purple-800/60 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-gold-500/15 transition-colors">
                <team.icon className="w-7 h-7 text-purple-400 group-hover:text-gold-500 transition-colors" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">{team.name}</h3>
                <p className="text-purple-400 text-sm">{team.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="https://wa.me/16177679456?text=Quero%20ser%20voluntario%20no%20Festival%20Gospel!"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-gold-500 text-gold-400 px-8 py-4 rounded-full text-lg font-bold hover:bg-gold-500 hover:text-purple-950 transition-all"
          >
            <MessageCircle className="w-5 h-5" />
            Quero Ser Voluntario
          </a>
        </div>
      </div>
    </section>
  );
}
