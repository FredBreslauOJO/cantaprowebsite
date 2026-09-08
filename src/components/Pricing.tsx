import FeatureMatrix from "./FeatureMatrix";

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-32 px-6 bg-gray-100 border-b-8 border-black relative">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-4 text-black">
            Escolha seu Plano
          </h2>
          <p className="text-gray-500 font-black tracking-widest uppercase text-xs md:text-base">
            Comece no Free. Amplie sua biblioteca no Basic. Prepare os detalhes no Pro.
          </p>
        </div>

        {/* CONTAINER DOS CARTÕES DE PLANOS (STICKY PARALLAX) */}
        <div className="relative flex flex-col gap-6 md:gap-8 pb-16">
          
          {/* PLANO FREE */}
          <div className="md:sticky top-24 z-10 w-full bg-white border-4 border-black rounded-[2.5rem] md:rounded-[3rem] p-6 md:p-12 lg:p-16 shadow-[0px_-10px_40px_rgba(0,0,0,0.08)] flex flex-col md:flex-row gap-6 md:gap-8 justify-between items-center transition-all duration-500">
             <div className="w-full md:w-1/3 text-center md:text-left">
               <h3 className="text-xl md:text-2xl font-black uppercase tracking-wider mb-1 md:mb-2 text-gray-900">Free</h3>
               <div className="text-5xl md:text-6xl font-black tracking-tight text-black">Grátis</div>
             </div>
             <div className="w-full md:w-1/3">
                <ul className="space-y-3 md:space-y-4 font-bold text-sm md:text-lg text-gray-800">
                  <li className="flex items-center gap-3"><span className="text-green-500 text-lg">✓</span> Máximo de 10 Letras</li>
                  <li className="flex items-center gap-3"><span className="text-green-500 text-lg">✓</span> 1 Repertório: Próprio ou por Convite</li>
                  <li className="flex items-center gap-3"><span className="text-green-500 text-lg">✓</span> Leitura de Repertório por Convite</li>
                  <li className="flex items-center gap-3"><span className="text-green-500 text-lg">✓</span> Teleprompter com Rolagem Automática</li>
                </ul>
             </div>
             <div className="w-full md:w-1/3 flex md:justify-end mt-4 md:mt-0">
                <a href="https://app.canta.pro" className="btn-brutal-outline text-center text-lg md:text-xl w-full md:w-auto py-3 md:py-4 px-6 md:px-8 rounded-2xl">
                  Começar Grátis
                </a>
             </div>
          </div>

          {/* PLANO BASIC */}
          <div className="md:sticky top-32 z-20 w-full bg-yellow-400 border-4 border-black rounded-[2.5rem] md:rounded-[3rem] p-6 md:p-12 lg:p-16 shadow-[0px_-15px_40px_rgba(0,0,0,0.12)] flex flex-col md:flex-row gap-6 md:gap-8 justify-between items-center transition-all duration-500">
             <div className="w-full md:w-1/3 text-center md:text-left">
               <h3 className="text-xl md:text-2xl font-black uppercase tracking-wider mb-1 md:mb-2 text-gray-900">Basic</h3>
               <div className="text-5xl md:text-6xl font-black tracking-tight text-black">
                 R$ 4,99<span className="text-base md:text-xl font-bold text-gray-700">/mês</span>
               </div>
             </div>
             <div className="w-full md:w-1/3">
                <ul className="space-y-3 md:space-y-4 font-bold text-sm md:text-lg text-black">
                  <li className="flex items-center gap-3"><span className="text-black text-lg">✓</span> Músicas e Letras Ilimitadas</li>
                  <li className="flex items-center gap-3"><span className="text-black text-lg">✓</span> Repertórios Ilimitados</li>
                  <li className="flex items-center gap-3"><span className="text-black text-lg">✓</span> Compartilhamento de Links</li>
                  <li className="flex items-center gap-3"><span className="text-black text-lg">✓</span> Busca e Importação de Letras</li>
                  <li className="flex items-center gap-3"><span className="text-black text-lg">✓</span> Edição com Participantes Basic e Pro</li>
                </ul>
             </div>
             <div className="w-full md:w-1/3 flex md:justify-end mt-4 md:mt-0">
                <a href="https://app.canta.pro" className="btn-brutal-outline !bg-white text-center text-lg md:text-xl w-full md:w-auto py-3 md:py-4 px-6 md:px-8 rounded-2xl hover:!bg-black hover:!text-white">
                  Assinar Basic
                </a>
             </div>
          </div>

          {/* PLANO PRO */}
          <div className="md:sticky top-40 z-30 w-full bg-black text-white border-4 border-black rounded-[2.5rem] md:rounded-[3rem] p-6 md:p-12 lg:p-16 shadow-[0px_-20px_50px_rgba(255,204,0,0.2)] flex flex-col md:flex-row gap-6 md:gap-8 justify-between items-center transition-all duration-500 relative mt-4 md:mt-0">
             <div className="absolute -top-4 md:-top-5 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-[10px] md:text-xs font-black uppercase tracking-widest py-1.5 md:py-2 px-4 md:px-6 border-4 border-black rounded-full shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] whitespace-nowrap z-20">
              Tudo do Basic + Recursos Pro
             </div>
             <div className="w-full md:w-1/3 text-center md:text-left pt-4 md:pt-0">
               <h3 className="text-xl md:text-2xl font-black uppercase tracking-wider mb-1 md:mb-2 text-yellow-400">Pro</h3>
               <div className="text-5xl md:text-6xl font-black tracking-tight text-white">
                 R$ 7,99<span className="text-base md:text-xl font-bold text-gray-400">/mês</span>
               </div>
             </div>
             <div className="w-full md:w-1/3">
                <ul className="space-y-3 md:space-y-4 font-bold text-sm md:text-lg text-gray-200">
                  <li className="flex items-center gap-3"><span className="text-yellow-400 text-lg">✓</span> Sincronização Pré-Show (Offline)</li>
                  <li className="flex items-center gap-3"><span className="text-yellow-400 text-lg">✓</span> Editor de Timecode e Notas de Palco</li>
                  <li className="flex items-center gap-3"><span className="text-yellow-400 text-lg">✓</span> Separadores de Setlist</li>
                  <li className="flex items-center gap-3"><span className="text-yellow-400 text-lg">✓</span> Geração de PDFs (Impressão)</li>
                </ul>
             </div>
             <div className="w-full md:w-1/3 flex md:justify-end mt-4 md:mt-0">
                <a href="https://app.canta.pro" className="btn-brutal text-center text-lg md:text-xl w-full md:w-auto py-3 md:py-4 px-6 md:px-8 !bg-yellow-400 !text-black hover:!bg-white border-none shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] rounded-2xl">
                  Assinar Pro
                </a>
             </div>
          </div>
        </div>

        {/* TABELA DE COMPARAÇÃO */}
        <div className="mt-8 md:mt-16">
          <FeatureMatrix />
          <p className="text-sm text-gray-700 font-medium max-w-4xl mx-auto">A importação depende das letras disponíveis na fonte online e não inclui busca de cifras. Cada aparelho controla sua própria rolagem. Para leitura offline, abra cada repertório conectado e confira o acesso sem internet antes do show.</p>
        </div>

      </div>
    </section>
  );
}