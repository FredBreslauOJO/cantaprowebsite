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
                  Para começar com suas letras, um repertório e o teleprompter no palco.
                </p>
              </div>
              <div className="md:w-2/3 grid sm:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-black text-xl uppercase mb-2 text-red-600">Máximo 10 Músicas</h4>
                  <p className="text-sm font-bold text-gray-700">Cadastre até 10 letras na biblioteca. Você pode digitar ou colar o seu conteúdo.</p>
                </div>
                <div>
                  <h4 className="font-black text-xl uppercase mb-2 text-red-600">1 Único Repertório</h4>
                  <p className="text-sm font-bold text-gray-700">Mantenha 1 repertório no total: próprio ou recebido por convite. Em repertórios de outras pessoas, seu acesso é de leitura.</p>
                </div>
                <div>
                  <h4 className="font-black text-xl uppercase mb-2 text-gray-400">Teleprompter Incluído</h4>
                  <p className="text-sm font-bold text-gray-500">Leia suas letras com rolagem automática, ajuste de velocidade e tamanho de fonte. A edição de timecodes é exclusiva do Pro.</p>
                </div>
              </div>
            </div>
          </div>

          {/* CARTÃO 2: BÁSICO */}
          <div className="sticky top-32 z-20 w-full min-h-[50vh] bg-yellow-400 border-4 border-black rounded-[3rem] p-8 md:p-12 lg:p-16 shadow-[0px_-15px_40px_rgba(0,0,0,0.12)] transition-all duration-500">
            <div className="flex flex-col md:flex-row gap-12 items-start">
              <div className="md:w-1/3">
                <div className="inline-flex items-center gap-2 bg-black text-yellow-400 font-black text-xs uppercase tracking-widest px-5 py-2.5 border-2 border-black rounded-full mb-6 shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
                  <Zap size={16} /> Basic
                </div>
                <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tight leading-none mb-4 text-black">
                  Mais Repertório
                </h3>
                <p className="text-base font-bold text-black/80 leading-relaxed">
                  Para reunir sua biblioteca e organizar repertórios com a banda.
                </p>
              </div>
              <div className="md:w-2/3 grid sm:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-black text-xl uppercase mb-2 flex items-center gap-2">Letras e Setlists Ilimitados <Zap size={20}/></h4>
                  <p className="text-sm font-bold text-gray-900">Cadastre músicas e crie repertórios sem os limites de quantidade do Free.</p>
                </div>
                <div>
                  <h4 className="font-black text-xl uppercase mb-2 flex items-center gap-2">Compartilhamento <Zap size={20}/></h4>
                  <p className="text-sm font-bold text-gray-900">Envie convites para seus repertórios. Participantes Basic e Pro podem editar; convidados Free podem ler, dentro do limite do plano deles.</p>
                </div>
                <div>
                  <h4 className="font-black text-xl uppercase mb-2 flex items-center gap-2">Importação de Letras <Zap size={20}/></h4>
                  <p className="text-sm font-bold text-gray-900">Busque por título e artista e importe letras para a biblioteca. Algumas versões incluem tempos já marcados; editar esses tempos exige Pro.</p>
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
                  Tudo do Basic, com edição de tempos, separadores e exportação do roteiro para o palco.
                </p>
              </div>
              <div className="md:w-2/3 grid sm:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-black text-xl uppercase mb-2 text-yellow-400 flex items-center gap-2">Tudo do Basic <Crown size={20}/></h4>
                  <p className="text-sm font-bold text-gray-300">Mantenha as letras e repertórios ilimitados, a busca online e a colaboração do Basic, com as ferramentas Pro para preparar sua apresentação.</p>
                </div>
                <div>
                  <h4 className="font-black text-xl uppercase mb-2 text-yellow-400 flex items-center gap-2">Sync Pré-Show Offline <Crown size={20}/></h4>
                  <p className="text-sm font-bold text-gray-300">O Pro inclui sincronização pré-show. Antes da apresentação, abra cada repertório online e confira a leitura sem conexão no mesmo aparelho.</p>
                </div>
                <div>
                  <h4 className="font-black text-xl uppercase mb-2 text-yellow-400 flex items-center gap-2">Editor de Timecode <Crown size={20}/></h4>
                  <p className="text-sm font-bold text-gray-300">Defina o início e o fim de cada bloco de letra e adicione notas de palco. A rolagem segue esses tempos; não acompanha o áudio ao vivo.</p>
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