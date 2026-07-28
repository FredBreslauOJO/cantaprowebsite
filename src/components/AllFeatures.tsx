import { Check, Zap, Crown } from "lucide-react";

export default function AllFeatures() {
  return (
    <section id="all-features" className="py-32 px-6 bg-gray-100 border-b-8 border-black relative">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 text-black">
            Raio-X do App
          </h2>
          <p className="text-gray-500 font-black tracking-widest uppercase text-sm md:text-base">
            O que cada assinatura libera para você.
          </p>
        </div>

        <div className="relative flex flex-col gap-8 pb-16">
          
          {/* CARTÃO 1: FREE */}
          <div className="sticky top-24 z-10 w-full min-h-[50vh] bg-white border-4 border-black rounded-[3rem] p-8 md:p-12 lg:p-16 shadow-[0px_-10px_40px_rgba(0,0,0,0.08)] transition-all duration-500">
            <div className="flex flex-col md:flex-row gap-12 items-start">
              <div className="md:w-1/3">
                <div className="inline-flex items-center gap-2 bg-gray-200 text-black font-black text-xs uppercase tracking-widest px-5 py-2.5 border-2 border-black rounded-full mb-6">
                  <Check size={16} /> Gratuito
                </div>
                <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tight leading-none mb-4 text-black">
                  A porta de entrada
                </h3>
                <p className="text-base font-bold text-gray-500 leading-relaxed">
                  Para o músico testar a interface do aplicativo e organizar shows rápidos na mão.
                </p>
              </div>
              <div className="md:w-2/3 grid sm:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-black text-xl uppercase mb-2 text-red-600">Máximo 10 Músicas</h4>
                  <p className="text-sm font-bold text-gray-700">Espaço contido para você testar a interface do aplicativo antes de migrar todo o seu material.</p>
                </div>
                <div>
                  <h4 className="font-black text-xl uppercase mb-2 text-red-600">1 Único Repertório</h4>
                  <p className="text-sm font-bold text-gray-700">Crie 1 setlist básico para testar a plataforma. Se for convidado, apenas leitura é permitida.</p>
                </div>
                <div>
                  <h4 className="font-black text-xl uppercase mb-2 text-gray-400">Ferramentas Bloqueadas</h4>
                  <p className="text-sm font-bold text-gray-500">As letras e cifras devem ser digitadas manualmente. A rolagem do teleprompter é estritamente manual.</p>
                </div>
              </div>
            </div>
          </div>

          {/* CARTÃO 2: BÁSICO */}
          <div className="sticky top-32 z-20 w-full min-h-[50vh] bg-yellow-400 border-4 border-black rounded-[3rem] p-8 md:p-12 lg:p-16 shadow-[0px_-15px_40px_rgba(0,0,0,0.12)] transition-all duration-500">
            <div className="flex flex-col md:flex-row gap-12 items-start">
              <div className="md:w-1/3">
                <div className="inline-flex items-center gap-2 bg-black text-yellow-400 font-black text-xs uppercase tracking-widest px-5 py-2.5 border-2 border-black rounded-full mb-6 shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
                  <Zap size={16} /> Básico
                </div>
                <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tight leading-none mb-4 text-black">
                  Segurança & Liberdade
                </h3>
                <p className="text-base font-bold text-black/80 leading-relaxed">
                  Para o músico que quer gerenciar toda sua vida musical sem limitações de espaço.
                </p>
              </div>
              <div className="md:w-2/3 grid sm:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-black text-xl uppercase mb-2 flex items-center gap-2">Limites Zerados <Zap size={20}/></h4>
                  <p className="text-sm font-bold text-gray-900">Cadastre infinitas músicas e crie quantos setlists quiser para todas as suas bandas e eventos.</p>
                </div>
                <div>
                  <h4 className="font-black text-xl uppercase mb-2 flex items-center gap-2">Compartilhamento <Zap size={20}/></h4>
                  <p className="text-sm font-bold text-gray-900">Gere links de convite e adicione outros membros para acessarem e editarem o roteiro junto com você.</p>
                </div>
                <div>
                  <h4 className="font-black text-xl uppercase mb-2 flex items-center gap-2">Teleprompter Nativo <Zap size={20}/></h4>
                  <p className="text-sm font-bold text-gray-900">Acesse o Modo Performance com alto contraste e rolagem manual em tela cheia (Wake-Lock ativo).</p>
                </div>
              </div>
            </div>
          </div>

          {/* CARTÃO 3: PRO */}
          <div className="sticky top-40 z-30 w-full min-h-[50vh] bg-black text-white border-4 border-black rounded-[3rem] p-8 md:p-12 lg:p-16 shadow-[0px_-20px_50px_rgba(255,204,0,0.2)] transition-all duration-500">
            <div className="flex flex-col md:flex-row gap-12 items-start">
              <div className="md:w-1/3">
                <div className="inline-flex items-center gap-2 bg-yellow-400 text-black font-black text-xs uppercase tracking-widest px-5 py-2.5 border-2 border-white rounded-full mb-6">
                  <Crown size={16} /> Pro
                </div>
                <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tight leading-none mb-4 text-white">
                  Ferramentas Avançadas
                </h3>
                <p className="text-base font-bold text-gray-400 leading-relaxed">
                  Automações completas, sincronia perfeita e contingência física 100% offline.
                </p>
              </div>
              <div className="md:w-2/3 grid sm:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-black text-xl uppercase mb-2 text-yellow-400 flex items-center gap-2">Busca na Web <Crown size={20}/></h4>
                  <p className="text-sm font-bold text-gray-300">Esqueça a digitação. Importe letras e cifras completas diretamente dos maiores bancos de dados globais.</p>
                </div>
                <div>
                  <h4 className="font-black text-xl uppercase mb-2 text-yellow-400 flex items-center gap-2">Sync Pré-Show Offline <Crown size={20}/></h4>
                  <p className="text-sm font-bold text-gray-300">Baixe todo o seu banco de dados para a memória (cache) do dispositivo e faça o show mesmo sem Wi-Fi.</p>
                </div>
                <div>
                  <h4 className="font-black text-xl uppercase mb-2 text-yellow-400 flex items-center gap-2">Editor de Timecode <Crown size={20}/></h4>
                  <p className="text-sm font-bold text-gray-300">Fatie a letra em blocos com tempos exatos. O teleprompter rola sozinho no ritmo da música.</p>
                </div>
                <div>
                  <h4 className="font-black text-xl uppercase mb-2 text-yellow-400 flex items-center gap-2">Separadores & PDF <Crown size={20}/></h4>
                  <p className="text-sm font-bold text-gray-300">Adicione avisos visuais de palco no setlist e exporte roteiros limpos em PDF para imprimir.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}