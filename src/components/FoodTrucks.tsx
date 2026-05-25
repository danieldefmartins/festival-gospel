import Image from "next/image";
import { Utensils, Coffee, IceCreamCone } from "lucide-react";

export default function FoodTrucks() {
  return (
    <section
      id="food"
      className="py-24 relative bg-gradient-to-b from-purple-950 via-purple-900/30 to-purple-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <span className="text-gold-500 text-sm font-bold uppercase tracking-widest">
              Gastronomia
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mt-3 mb-6">
              Food Trucks &{" "}
              <span className="bg-gradient-to-r from-gold-500 to-gold-300 bg-clip-text text-transparent">
                Delícias
              </span>
            </h2>
            <p className="text-purple-300 text-lg leading-relaxed mb-8">
              Alem da comida espiritual, teremos food trucks com o melhor da culinaria
              brasileira e internacional para voce e sua familia aproveitarem!
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-purple-900/40 border border-purple-700/40 rounded-xl p-4">
                <div className="w-12 h-12 bg-gold-500/15 rounded-xl flex items-center justify-center shrink-0">
                  <Utensils className="w-6 h-6 text-gold-500" />
                </div>
                <div>
                  <h3 className="text-white font-bold">Comida Brasileira</h3>
                  <p className="text-purple-400 text-sm">
                    Pasteis, coxinhas, espetinhos e mais
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-purple-900/40 border border-purple-700/40 rounded-xl p-4">
                <div className="w-12 h-12 bg-gold-500/15 rounded-xl flex items-center justify-center shrink-0">
                  <Coffee className="w-6 h-6 text-gold-500" />
                </div>
                <div>
                  <h3 className="text-white font-bold">Bebidas & Cafe</h3>
                  <p className="text-purple-400 text-sm">
                    Sucos naturais, cafe especial e muito mais
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-purple-900/40 border border-purple-700/40 rounded-xl p-4">
                <div className="w-12 h-12 bg-gold-500/15 rounded-xl flex items-center justify-center shrink-0">
                  <IceCreamCone className="w-6 h-6 text-gold-500" />
                </div>
                <div>
                  <h3 className="text-white font-bold">Sobremesas</h3>
                  <p className="text-purple-400 text-sm">
                    Acai, sorvete e doces variados
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative h-80 lg:h-[28rem] rounded-2xl overflow-hidden">
            <Image
              src="/images/friends-dancing.jpg"
              alt="Amigos curtindo o festival"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-purple-950/50 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
