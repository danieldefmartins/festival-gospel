import { Clock, DoorOpen, Music, BookOpen, HandHeart, Utensils, Users } from "lucide-react";

const schedule = [
  {
    time: "15:00",
    title: "Abertura dos Portoes",
    description: "Chegada, recepcao e food trucks disponiveis",
    icon: DoorOpen,
    highlight: false,
  },
  {
    time: "16:00",
    title: "Inicio do Festival",
    description: "Abertura oficial com louvor e adoracao",
    icon: Music,
    highlight: true,
  },
  {
    time: "17:00",
    title: "Palavra de Deus",
    description: "Pregacao poderosa com ministracao",
    icon: BookOpen,
    highlight: true,
  },
  {
    time: "18:00",
    title: "Intervalo & Comunhao",
    description: "Momento de confraternizacao e alimentacao",
    icon: Utensils,
    highlight: false,
  },
  {
    time: "18:30",
    title: "Show Principal",
    description: "Samuel Messias e convidados no palco",
    icon: Music,
    highlight: true,
  },
  {
    time: "20:00",
    title: "Ministracao & Oracao",
    description: "Momento de cura, libertacao e encontro com Deus",
    icon: HandHeart,
    highlight: true,
  },
  {
    time: "21:00",
    title: "Encerramento",
    description: "Comunhao final entre irmaos",
    icon: Users,
    highlight: false,
  },
];

export default function Schedule() {
  return (
    <section id="programacao" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-gold-500 text-sm font-bold uppercase tracking-widest">
            Programacao
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-3 mb-6">
            O que vai{" "}
            <span className="bg-gradient-to-r from-gold-500 to-gold-300 bg-clip-text text-transparent">
              Acontecer
            </span>
          </h2>
          <p className="text-purple-300 text-lg max-w-2xl mx-auto">
            Uma programacao preparada com muito carinho e oracao para abençoar sua vida.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold-500 via-purple-600 to-gold-500 sm:-translate-x-0.5" />

          <div className="space-y-8">
            {schedule.map((item, i) => (
              <div
                key={i}
                className={`relative flex items-start gap-6 ${
                  i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 sm:left-1/2 w-4 h-4 rounded-full bg-gold-500 border-4 border-purple-950 -translate-x-2 sm:-translate-x-2 mt-6 z-10" />

                {/* Card */}
                <div className={`ml-16 sm:ml-0 sm:w-[calc(50%-2rem)] ${i % 2 === 0 ? "" : "sm:ml-auto"}`}>
                  <div
                    className={`p-6 rounded-2xl border transition-all ${
                      item.highlight
                        ? "bg-gradient-to-br from-purple-800/60 to-purple-900/60 border-gold-500/40 hover:border-gold-500/60"
                        : "bg-purple-900/40 border-purple-700/40 hover:border-purple-600/60"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          item.highlight ? "bg-gold-500/20" : "bg-purple-800/60"
                        }`}
                      >
                        <item.icon
                          className={`w-5 h-5 ${
                            item.highlight ? "text-gold-500" : "text-purple-400"
                          }`}
                        />
                      </div>
                      <span className="text-gold-500 font-bold text-lg">
                        {item.time}
                      </span>
                    </div>
                    <h3 className="text-white font-bold text-lg mb-1">{item.title}</h3>
                    <p className="text-purple-300 text-sm">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
