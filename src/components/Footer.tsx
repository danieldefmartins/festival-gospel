import { Music, MapPin, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-purple-950 border-t border-purple-800/50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Music className="w-6 h-6 text-gold-500" />
              <span className="text-xl font-bold bg-gradient-to-r from-gold-500 to-gold-300 bg-clip-text text-transparent">
                Festival Gospel
              </span>
            </div>
            <p className="text-purple-400 text-sm leading-relaxed">
              Um evento de evangelismo para toda a familia, realizado pelo
              ministerio Cafe com as Amigas.
            </p>
          </div>

          {/* Location */}
          <div>
            <h4 className="text-white font-bold mb-4">Local</h4>
            <div className="flex items-start gap-2 text-purple-400 text-sm">
              <MapPin className="w-4 h-4 text-gold-500 mt-0.5 shrink-0" />
              <div>
                <p>TDM Church</p>
                <p>539 Salem St</p>
                <p>Malden, MA 02148</p>
              </div>
            </div>
            <a
              href="https://maps.google.com/?q=539+Salem+St+Malden+MA+02148"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-500 text-sm hover:text-gold-400 mt-2 inline-block"
            >
              Ver no Google Maps &rarr;
            </a>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-bold mb-4">Redes Sociais</h4>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/cafecamigas"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-purple-900/60 border border-purple-700/40 rounded-xl flex items-center justify-center hover:bg-gold-500/15 hover:border-gold-500/40 transition-all"
              >
                <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" /></svg>
              </a>
              <a
                href="https://wa.me/16177679456"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-purple-900/60 border border-purple-700/40 rounded-xl flex items-center justify-center hover:bg-gold-500/15 hover:border-gold-500/40 transition-all"
              >
                <MessageCircle className="w-5 h-5 text-purple-400 hover:text-gold-500" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-purple-800/50 pt-8 text-center">
          <p className="text-purple-500 text-sm">
            &copy; 2026 Festival Gospel. Todos os direitos reservados.
          </p>
          <p className="text-purple-600 text-xs mt-1">
            Realizado por Cafe com as Amigas
          </p>
        </div>
      </div>
    </footer>
  );
}
