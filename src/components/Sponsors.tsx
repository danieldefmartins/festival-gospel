import { Award, Gem, Crown, MessageCircle } from "lucide-react";

const tiers = [
  {
    name: "Premium",
    icon: Crown,
    color: "from-gold-500 to-gold-600",
    borderColor: "border-gold-500/50",
    bgColor: "bg-gold-500/10",
    textColor: "text-gold-500",
    benefits: [
      "Logo em destaque no palco",
      "Mencao em todas as redes sociais",
      "Estande exclusivo no evento",
      "10 ingressos VIP",
    ],
  },
  {
    name: "Gold",
    icon: Gem,
    color: "from-gold-400 to-gold-500",
    borderColor: "border-gold-400/40",
    bgColor: "bg-gold-400/10",
    textColor: "text-gold-400",
    benefits: [
      "Logo nos materiais promocionais",
      "Mencao nas redes sociais",
      "Estande no evento",
      "5 ingressos VIP",
    ],
  },
  {
    name: "Silver",
    icon: Award,
    color: "from-purple-400 to-purple-500",
    borderColor: "border-purple-400/40",
    bgColor: "bg-purple-400/10",
    textColor: "text-purple-400",
    benefits: [
      "Logo no site do festival",
      "Mencao nas redes sociais",
      "2 ingressos VIP",
    ],
  },
];

export default function Sponsors() {
  return (
    <section id="patrocinadores" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-gold-500 text-sm font-bold uppercase tracking-widest">
            Parceiros
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-3 mb-6">
            Patrocinadores &{" "}
            <span className="bg-gradient-to-r from-gold-500 to-gold-300 bg-clip-text text-transparent">
              Expositores
            </span>
          </h2>
          <p className="text-purple-300 text-lg max-w-2xl mx-auto">
            Faca parte desta historia! Associe sua marca a um evento que transforma vidas.
          </p>
        </div>

        {/* Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`bg-purple-900/40 backdrop-blur-sm border ${tier.borderColor} rounded-2xl p-8 text-center hover:bg-purple-800/40 transition-all group`}
            >
              <div
                className={`w-16 h-16 ${tier.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4`}
              >
                <tier.icon className={`w-8 h-8 ${tier.textColor}`} />
              </div>
              <h3 className={`text-2xl font-black ${tier.textColor} mb-4`}>
                {tier.name}
              </h3>
              <ul className="space-y-3 text-left">
                {tier.benefits.map((benefit, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-purple-300 text-sm"
                  >
                    <span className={`${tier.textColor} mt-0.5`}>&#10003;</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="https://wa.me/16177679456?text=Quero%20ser%20patrocinador%20do%20Festival%20Gospel!"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 text-purple-950 px-8 py-4 rounded-full text-lg font-black hover:from-gold-400 hover:to-gold-500 transition-all hover:scale-105"
          >
            <MessageCircle className="w-5 h-5" />
            Quero Patrocinar
          </a>
        </div>
      </div>
    </section>
  );
}
