import { Briefcase, Megaphone, GraduationCap } from "lucide-react";

export default function Partners() {
  return (
    <section id="partners" className="py-32 px-6 bg-black text-white border-b-8 border-black">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        
        {/* TEXTOS DE CONVERSÃO */}
        <div className="flex-1 text-center lg:text-left space-y-6">
          
          {/* BADGE ARREDONDADO CORRIGIDO */}
          <div className="inline-flex items-center gap-2 bg-yellow-400 text-black font-black text-xs uppercase tracking-widest px-5 py-2.5 border-2 border-yellow-400 rounded-full shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] mb-4">
            <Briefcase size={16} /> PROGRAMA DE PARCERIAS
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none text-white drop-shadow-[0_4px_4px_rgba(255,204,0,0.3)]">
            Monetize sua audiência. <br />
            <span className="text-yellow-400">Evolua seus alunos.</span>
          </h2>
          
          <p className="text-lg md:text-xl font-bold text-gray-300 max-w-2xl leading-relaxed mx-auto lg:mx-0 mb-8">
            Seja um parceiro oficial do CANTA.PRO. Estamos buscando Escolas de Música, Universidades e Influenciadores que queiram elevar o nível dos seus alunos oferecendo licenças gratuitas, ou faturar promovendo o padrão definitivo de teleprompter para músicos.
          </p>

          <a href="/contato?assunto=Programa de Parceria" className="btn-brutal inline-block text-lg !bg-yellow-400 !text-black hover:!bg-white rounded-xl mt-4 px-8 py-4">
            Quero Ser Parceiro
          </a>
        </div>

        {/* CARDS DE DESTAQUE */}
        <div className="w-full lg:w-5/12 flex flex-col gap-6 shrink-0">
          
          {/* CARD ESCOLAS */}
          <div className="bg-zinc-900 border-4 border-yellow-400 rounded-3xl p-6 md:p-8 flex items-start gap-4 shadow-[8px_8px_0px_0px_rgba(250,204,21,1)] hover:-translate-y-1 transition-transform">
            <div className="bg-yellow-400 p-3 text-black rounded-xl shrink-0">
              <GraduationCap size={32} />
            </div>
            <div>
              <h3 className="text-xl font-black uppercase tracking-tight text-white mb-2">Para Escolas</h3>
              <p className="text-sm font-bold text-gray-400 leading-relaxed">
                Pacotes institucionais. Ensine repertório e performance de palco com tecnologia.
              </p>
            </div>
          </div>

          {/* CARD CRIADORES */}
          <div className="bg-zinc-900 border-4 border-white rounded-3xl p-6 md:p-8 flex items-start gap-4 shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] hover:-translate-y-1 transition-transform">
            <div className="bg-white p-3 text-black rounded-xl shrink-0">
              <Megaphone size={32} />
            </div>
            <div>
              <h3 className="text-xl font-black uppercase tracking-tight text-white mb-2">Para Criadores</h3>
              <p className="text-sm font-bold text-gray-400 leading-relaxed">
                Comissionamento por indicação. Ganhe dinheiro recomendando a melhor ferramenta do mercado.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}