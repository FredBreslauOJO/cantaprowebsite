import { Star, Users } from "lucide-react";

export default function Reviews() {
  return (
    <section id="reviews" className="relative py-32 px-6 border-b-8 border-black overflow-hidden flex items-center min-h-[80vh]">
      
      {/* BACKGROUND COM EFEITO PARALLAX */}
      <div 
        className="absolute inset-0 z-0 bg-fixed bg-cover bg-center"
        style={{ backgroundImage: "url('/public/pexels-introspectivedsgn-4065806.jpg')" }}
      ></div>
      
      {/* OVERLAY ESCURO PARA LEITURA */}
      <div className="absolute inset-0 z-10 bg-black/85"></div>

      {/* CONTEÚDO */}
      <div className="relative z-20 max-w-7xl mx-auto flex flex-col items-center text-center">
        
        {/* BADGE ARREDONDADO (Pílula) */}
        <div className="inline-flex items-center gap-2 bg-yellow-400 text-black font-black text-xs uppercase tracking-widest px-6 py-2.5 border-2 border-yellow-400 rounded-full mb-10 shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]">
          <Users size={16} /> Comunidade Ativa
        </div>

        {/* TÍTULO GIGANTE */}
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-white mb-8 leading-[0.9] drop-shadow-2xl">
          Mais de 12.000 músicos <br className="hidden md:block" />
          <span className="text-yellow-400">deixaram o papel para trás.</span>
        </h2>

        {/* SUBTÍTULO */}
        <p className="text-lg md:text-2xl font-bold text-gray-300 max-w-4xl leading-relaxed mb-16 drop-shadow-md">
          De estudantes de música a grandes produções e espetáculos. O CANTA.PRO é o padrão de palco para quem cansou de carregar pastas pesadas, esquecer arranjos de última hora ou errar a letra sob os holofotes.
        </p>

        {/* CARD DE AVALIAÇÃO BRUTALISTA FLUTUANTE */}
        <div className="bg-white border-4 border-black rounded-3xl p-8 flex flex-col items-center shadow-[12px_12px_0px_0px_rgba(250,204,21,1)] hover:-translate-y-2 transition-transform duration-300 max-w-sm mx-auto rotate-1">
          <div className="text-7xl font-black tracking-tighter text-black mb-2">4.82</div>
          <div className="flex gap-2 text-yellow-400 mb-6 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
            <Star size={32} fill="currentColor" />
            <Star size={32} fill="currentColor" />
            <Star size={32} fill="currentColor" />
            <Star size={32} fill="currentColor" />
            <Star size={32} fill="currentColor" />
          </div>
          <div className="inline-block bg-gray-100 text-black font-black text-[10px] md:text-xs uppercase tracking-widest px-5 py-2.5 border-2 border-black rounded-full">
            Avaliação de Usuários
          </div>
        </div>

      </div>
    </section>
  );
}