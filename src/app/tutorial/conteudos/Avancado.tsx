import { ClipboardList, Share2, Sliders, Search, WifiOff, Tv } from "lucide-react";

export default function Avancado() {
  return (
    <div className="animate-in fade-in duration-500 space-y-16">
      <section>
        <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
          <ClipboardList size={28} className="text-yellow-500 shrink-0" /> Gerenciando Repertórios
        </h3>
        <div className="space-y-12 mt-8">
          <div>
            <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><Share2 size={20}/> Compartilhar via Link <span className="bg-yellow-200 text-black px-2 py-1 rounded text-xs ml-2">BÁSICO & PRO</span></h4>
            <p className="text-base text-gray-700 leading-relaxed mb-6 font-medium">
              Gere um link exclusivo do seu repertório e mande no grupo do WhatsApp da banda. Se você alterar a ordem das músicas, todo mundo vê a mudança em tempo real.
            </p>
          </div>
        </div>
      </section>

      <hr className="border-4 border-black" />

      <section>
        <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
          <Sliders size={28} className="text-yellow-500 shrink-0" /> Ferramentas Exclusivas PRO
        </h3>
        <div className="space-y-12 mt-8">
          <div>
            <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><Search size={20}/> Busca na Web</h4>
            <p className="text-base text-gray-700 leading-relaxed mb-6 font-medium">
              Pesquise por música e artista, e o app varre a internet atrás do arquivo. Muitas já vêm com sincronização automática de tempo.
            </p>
          </div>
          <div>
            <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><WifiOff size={20}/> Baixar Offline (Pré-Show)</h4>
            <p className="text-base text-gray-700 leading-relaxed mb-6 font-medium">
              Baixe seu banco de dados inteiro para a memória do celular com um clique. Lembre-se que funções como Busca Web ficam desativadas neste modo.
            </p>
          </div>
          <div>
            <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><Tv size={20}/> Editor de Timecode</h4>
            <p className="text-base text-gray-700 leading-relaxed mb-6 font-medium">
              Fatie sua letra em blocos de tempo para ela rolar 100% sincronizada com a música. Adicione <strong className="text-black font-black">Notas de Palco</strong> (ex: "Refrão forte") que aparecem em amarelo na tela.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}