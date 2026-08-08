import { Download } from "lucide-react";

export default function Instalacao({ subTab }: { subTab?: string }) {
  return (
    <div className="animate-in fade-in duration-500 space-y-12">
      <section>
        <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-6">
          <Download size={32} className="text-yellow-500 shrink-0" /> Instalação (PWA)
        </h2>
        <p className="text-lg leading-relaxed text-gray-700 mb-6">
          O CANTA.PRO é um <strong className="text-black font-black">Progressive Web App (PWA)</strong> moderno. Isso significa que ele roda perfeitamente no seu navegador, mas <strong className="text-black font-black">deve ser instalado</strong> para a melhor experiência possível.
        </p>
        <div className="bg-gray-100 p-6 border-l-8 border-yellow-400 rounded-r-xl mb-10 text-gray-700">
          <h4 className="font-black text-black uppercase tracking-widest text-sm mb-2">Por que Instalar?</h4>
          <p className="font-medium">Um PWA instalado funciona como um app nativo: remove as barras de endereço do navegador, impede interrupções de outras abas e <strong className="text-black font-black">gerencia muito melhor os arquivos offline</strong>, garantindo total segurança se a internet cair.</p>
        </div>

        <div className="space-y-16">
          {(!subTab || subTab === "ios") && (
            <div id="ios" className="scroll-mt-10">
              <h3 className="font-black text-2xl uppercase mb-3 text-black">iPhone e iPad (iOS)</h3>
              <p className="text-base text-gray-700 leading-relaxed mb-4">No ecossistema da Apple, você obrigatoriamente deve usar o <strong className="text-black font-black">Safari</strong> para instalar:</p>
              <ul className="list-decimal pl-5 space-y-2 text-gray-700 mb-6 font-medium">
                <li>Abra o CANTA.PRO no Safari do seu aparelho.</li>
                <li>Toque no botão central de <strong className="text-black font-black">Compartilhar</strong> (o quadrado com uma seta para cima, na base da tela).</li>
                <li>Role o menu e selecione <strong className="text-black font-black">Adicionar à Tela de Início</strong> (Add to Home Screen).</li>
              </ul>
              <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                <img src="/screenshots/12.jpg" alt="Instalando no iOS" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
              </div>
            </div>
          )}

          {(!subTab || subTab === "android") && (
            <div id="android" className="scroll-mt-10">
              <h3 className="font-black text-2xl uppercase mb-3 text-black">Celulares Android</h3>
              <ul className="list-decimal pl-5 space-y-2 text-gray-700 mb-6 font-medium">
                <li>Abra o site no <strong className="text-black font-black">Google Chrome</strong>.</li>
                <li>Toque no <strong className="text-black font-black">Menu principal</strong> (três pontinhos no canto superior direito).</li>
                <li>Selecione <strong className="text-black font-black">Adicionar à tela inicial</strong> ou <strong className="text-black font-black">Instalar aplicativo</strong>.</li>
              </ul>
              <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                <img src="/screenshots/13.jpg" alt="Instalando no Android" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
              </div>
            </div>
          )}

          {(!subTab || subTab === "pc" || subTab === "chrome" || subTab === "edge") && (
            <div id="computador" className="scroll-mt-10">
              <h3 className="font-black text-2xl uppercase mb-3 text-black">Computadores (PC e Mac)</h3>
              <p className="text-base text-gray-700 leading-relaxed mb-4">Recomendamos usar o <strong className="text-black font-black">Google Chrome</strong> ou Microsoft Edge:</p>
              <ul className="list-decimal pl-5 space-y-2 text-gray-700 mb-6 font-medium">
                <li>Abra o site no navegador e faça seu login.</li>
                <li>Clique no Menu (três pontinhos) &gt; <strong className="text-black font-black">Transmitir, salvar e compartilhar</strong> &gt; <strong className="text-black font-black">Instalar Canta Pro...</strong></li>
              </ul>
              <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                <img src="/screenshots/11.jpg" alt="Instalando no Chrome" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}