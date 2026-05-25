import Image from "next/image";
import { Heart, BookOpen, HandHeart, Users } from "lucide-react";

const pillars = [
  {
    icon: BookOpen,
    title: "Palavra de Deus",
    description: "Pregacao poderosa da Palavra que transforma vidas e renova a fe.",
  },
  {
    icon: Heart,
    title: "Adoracao",
    description: "Momentos de louvor intenso na presenca do Espirito Santo.",
  },
  {
    icon: HandHeart,
    title: "Ministracao",
    description: "Ministracao de cura, libertacao e restauracao para toda a familia.",
  },
  {
    icon: Users,
    title: "Comunhao",
    description: "Um evento para toda a familia, unindo geracoes na fe.",
  },
];

export default function About() {
  return (
    <section id="sobre" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-gold-500 text-sm font-bold uppercase tracking-widest">
            Sobre o Festival
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-3 mb-6">
            Mais que Musica,{" "}
            <span className="bg-gradient-to-r from-gold-500 to-gold-300 bg-clip-text text-transparent">
              Uma Experiencia com Deus
            </span>
          </h2>
          <p className="text-purple-300 text-lg max-w-3xl mx-auto leading-relaxed">
            O Festival Gospel e um evento de evangelismo para toda a familia. Nao se trata
            apenas de musica — e um encontro com a presenca de Deus, onde vidas serao
            transformadas atraves da Palavra, da ministracao e da oracao.
          </p>
        </div>

        {/* Pillars grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-purple-900/40 backdrop-blur-sm border border-purple-700/40 rounded-2xl p-6 text-center hover:border-gold-500/50 transition-all hover:bg-purple-800/40 group"
            >
              <div className="w-14 h-14 bg-gold-500/15 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-gold-500/25 transition-colors">
                <pillar.icon className="w-7 h-7 text-gold-500" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{pillar.title}</h3>
              <p className="text-purple-300 text-sm leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Image + text about Café com as Amigas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-80 lg:h-96 rounded-2xl overflow-hidden">
            <Image
              src="/images/believers-worship.jpg"
              alt="Adoradores em oracao"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-purple-950/60 to-transparent" />
          </div>
          <div>
            <span className="text-gold-500 text-sm font-bold uppercase tracking-widest">
              Realizado por
            </span>
            <h3 className="text-3xl font-bold text-white mt-2 mb-4">
              Cafe com as Amigas
            </h3>
            <p className="text-purple-300 leading-relaxed mb-4">
              Nascido do movimento Cafe com as Amigas, fundado pela Pastora Erica
              Neves, o Festival Gospel e uma extensao do ministerio que ja tem
              transformado vidas na regiao de Boston.
            </p>
            <p className="text-purple-300 leading-relaxed">
              Um ministerio que leva mulheres e familias a um encontro real com Jesus,
              abrangendo areas espirituais, pessoais e profissionais — tudo baseado na
              Palavra de Deus.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
