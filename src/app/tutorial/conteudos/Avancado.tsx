import { ClipboardList, Share2, Sliders, Search, WifiOff, Tv, FileDown } from "lucide-react";

export default function Avancado({ subTab }: { subTab?: string }) {
  return (
    <div className="animate-in fade-in duration-500 space-y-16">
      
      {(!subTab || subTab === 'compartilhar' || subTab === 'pdf') && (
        <section>
          <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
            <ClipboardList size={28} className="text-yellow-500 shrink-0" /> Gerenciando seu Repertório
          </h3>
          <p className="text-lg leading-relaxed text-gray-700 mb-8">
            Temos funções importantíssimas para quem toca em banda e quer organizar a distribuição do show.
          </p>

          <div className="space-y-12">
            {/* COMPARTILHAR */}
            {(!subTab || subTab === 'compartilhar') && (
              <div id="compartilhar" className="scroll-mt-10">
                <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><Share2 size={20}/> Compartilhar via Link — Basic e Pro</h4>
                <p className="text-base text-gray-700 leading-relaxed mb-6">
                  Nos planos Basic e Pro, copie o convite do repertório e envie para sua banda. Quem recebe precisa entrar na conta para aceitar. Convidados Free podem ler, dentro do limite de 1 repertório total; Basic e Pro podem colaborar na edição. Atualize o repertório com internet para carregar as mudanças. A rolagem é individual em cada aparelho.
                </p>
                <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                  <img src="/screenshots/5.jpg" alt="Compartilhar Link" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
                </div>
              </div>
            )}

            {/* PDF */}
            {(!subTab || subTab === 'pdf') && (
              <div id="pdf" className="scroll-mt-10">
                <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><FileDown size={20}/> Impressão em PDF — Pro</h4>
                <p className="text-base text-gray-700 leading-relaxed mb-6">
                  Precisa de um backup de papel para uma emergência ou quer entregar o roteiro para o técnico de som? Clique no botão de imprimir e um documento em PDF será gerado instantaneamente. Ele já sai formatado para otimizar espaço e reduzir o número de folhas. Você pode mandar o arquivo digitalmente ou enviar direto para a sua impressora.
                </p>
                <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                  <img src="/screenshots/6.jpg" alt="Geração de PDF" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Divisor só aparece se estiver exibindo a página inteira */}
      {!subTab && <hr className="border-4 border-black" />}

      {/* SESSÃO: FERRAMENTAS AVANÇADAS */}
      {(!subTab || subTab === 'busca' || subTab === 'offline' || subTab === 'timecode') && (
        <section>
          <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
            <Sliders size={28} className="text-yellow-500 shrink-0" /> Ferramentas Avançadas
          </h3>
          <p className="text-lg leading-relaxed text-gray-700 mb-8">
            Para quem quer o máximo de automação e segurança, essas funcionalidades mudam o jogo no palco.
          </p>

          <div className="space-y-12">
            {/* BUSCA WEB */}
            {(!subTab || subTab === 'busca') && (
              <div id="busca" className="scroll-mt-10">
                <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><Search size={20}/> Busca na Web — Basic e Pro</h4>
                <p className="text-base text-gray-700 leading-relaxed mb-6">
                  Nos planos Basic e Pro, pesquise letras por título e artista. Os resultados dependem do catálogo da fonte online; algumas versões incluem tempos já marcados, outras têm apenas texto. A busca não importa cifras. Para criar ou editar os timecodes, use o editor exclusivo do Pro.
                </p>
                <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                  <img src="/screenshots/7.jpg" alt="Busca na Web" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
                </div>
              </div>
            )}

            {/* OFFLINE (EXPANDIDO E DETALHADO) */}
            {(!subTab || subTab === 'offline') && (
              <div id="offline" className="scroll-mt-10">
                <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><WifiOff size={20}/> Modo Offline (Sincronização Pré-Show)</h4>
                
                <p className="text-base text-gray-700 leading-relaxed mb-4">
                  A leitura offline depende de conteúdo salvo previamente no aparelho que você vai usar. Prepare e teste esse acesso antes do show.
                </p>
                
                <p className="text-base text-gray-700 leading-relaxed mb-4">
                  O plano Pro inclui a sincronização pré-show. Para conferir o conteúdo disponível, abra cada repertório no teleprompter enquanto estiver conectado.
                </p>

                <p className="text-base text-gray-700 leading-relaxed mb-6">
                  <strong className="text-black font-black">A Regra de Ouro:</strong> Antes de partir para o evento, abra os repertórios com internet e depois desligue a conexão para conferir a leitura no mesmo aparelho. Faça essa verificação novamente após mudar o roteiro.
                </p>

                <div className="bg-gray-100 p-6 border-l-8 border-yellow-400 rounded-r-xl mb-6 text-gray-700">
                  <h4 className="font-black text-black uppercase tracking-widest text-sm mb-2">Confira o Conteúdo Salvo</h4>
                  <p className="font-medium">Dados locais podem deixar de estar disponíveis, por exemplo, após limpar os dados do navegador. Confira seus repertórios offline antes de cada apresentação.</p>
                </div>

                <p className="text-base text-gray-700 leading-relaxed mb-6">
                  <span className="text-sm bg-yellow-100 p-3 font-medium text-yellow-900 rounded-xl block border-2 border-yellow-300"><em>Aviso importante: enquanto o app estiver operando no modo offline sem internet, funcionalidades que dependem da nuvem, como buscar na web, editar ou criar novas letras, ficam temporariamente desativadas até você voltar a ter conexão.</em></span>
                </p>

                <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                  <img src="/screenshots/8.jpg" alt="Sincronização Offline" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
                </div>
              </div>
            )}

            {/* TIMECODE */}
            {(!subTab || subTab === 'timecode') && (
              <div id="timecode" className="scroll-mt-10">
                <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><Tv size={20}/> Editor de Timecode — Pro</h4>
                <p className="text-base text-gray-700 leading-relaxed mb-6">
                  No Pro, o editor de timecode permite dividir a letra em blocos e definir os tempos de exibição. A rolagem automática comum já está disponível em todos os planos. <br/><br/>
                  Funciona assim: você cria os seus próprios blocos e marca o tempo exato de início e fim daquela estrofe, construindo a sequência no tempo real da música. O teleprompter segue os tempos que você marcou, sem detectar a voz ou acompanhar o áudio ao vivo. <br/><br/>
                  Além disso, cada bloco permite que você adicione <strong className="text-black font-black">Notas de Palco</strong> (como "Entra a guitarra", "Refrão forte", etc). Essas notas aparecem destacadas em <strong className="text-black font-black">amarelo</strong> junto com a letra no Modo Performance, servindo como pequenos lembretes visuais para você não errar nenhum arranjo. A liberdade para montar a sua leitura é absoluta.
                </p>
                <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                  <img src="/screenshots/9.jpg" alt="Editor de Timecode" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
                </div>
              </div>
            )}
          </div>
        </section>
      )}

    </div>
  );
}