import { ArrowRight, MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center px-6 pt-20 overflow-hidden bg-gradient-to-br from-sky-500 to-cyan-400">

      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-white rounded-full blur-[120px]" />
        <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-blue-600 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <h1 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[0.95] md:leading-[0.9]">
          Elevá el nivel <br />
          de tu <span className="text-blue-900/30">evento</span>
        </h1>

        <h2 className="text-white/90 text-lg md:text-2xl mb-4 max-w-2xl mx-auto font-medium leading-relaxed">
          Alquiler de juegos e inflables premium en Córdoba.
        </h2>

        <p className="text-white/90 text-base md:text-lg mb-12 max-w-2xl mx-auto font-medium">
          Llevamos la diversión de <strong className="text-white font-black">La Jungla</strong> a toda la provincia.
        </p>

        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <a
            href="https://wa.me/5493516813555"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 bg-white text-sky-700 px-10 py-5 rounded-[2rem] font-black uppercase text-sm tracking-widest hover:bg-gray-50 transition-all duration-300 shadow-[0_20px_40px_rgba(0,0,0,0.15)] hover:-translate-y-1"
          >
            <MessageCircle size={20} className="fill-current" />
            Cotizar mi evento
          </a>

          <a
            href="#servicios"
            className="group flex items-center gap-2 text-white font-black uppercase text-sm tracking-widest py-4 px-6 rounded-[2rem] border border-white/30 hover:bg-white/10 transition-all duration-300"
          >
            Ver catálogo
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white/10 to-transparent pointer-events-none" />
    </section>
  );
}
