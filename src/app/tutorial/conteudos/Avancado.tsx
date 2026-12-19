"use client";
import {useCopy} from "@/components/Locale";
import { ClipboardList, Share2, Sliders, Search, WifiOff, Tv, FileDown } from "lucide-react";

export default function Avancado({ subTab }: { subTab?: string }) {
  const {t}=useCopy();
  return (
    <div className="animate-in fade-in duration-500 space-y-16">

      {(!subTab || subTab === 'compartilhar' || subTab === 'pdf') && (
        <section>
          <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
            <ClipboardList size={28} className="text-yellow-500 shrink-0" /> {t("Gerenciando seu Repertório", "Manage your setlist", "Gestiona tu repertorio")}
          </h3>
          <p className="text-lg leading-relaxed text-gray-700 mb-8">
            {t("Temos funções importantíssimas para quem toca em banda e quer organizar a distribuição do show.", "Keep your band and crew up to date.", "Mantén al día a tu banda y al equipo técnico.")}
          </p>

          <div className="space-y-12">
            {/* COMPARTILHAR */}
            {(!subTab || subTab === 'compartilhar') && (
              <div id="compartilhar" className="scroll-mt-10">
                <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><Share2 size={20}/> {t("Compartilhar por link", "Share by link", "Compartir por enlace")}</h4>
                <p className="text-base text-gray-700 leading-relaxed mb-6">
                  {t("Copie o convite e mande para a banda. Entre na conta para aceitar e editar. Convites recebidos não contam no limite do Free. Atualize online para ver mudanças. A rolagem é individual.", "Send a link to your band. Sign in to accept and edit. Invites don’t count against Free limits. Refresh online to see changes. Scrolling is individual.", "Envía el enlace a la banda. Inicia sesión para aceptar y editar. Las invitaciones no cuentan en Free. Actualiza en línea para ver cambios. Cada uno controla su desplazamiento.")}
                </p>
                <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                  <img src="/screenshots/5.jpg" alt={t("Compartilhar Link", "Share a link", "Compartir enlace")} className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
                </div>
              </div>
            )}

            {/* PDF */}
            {(!subTab || subTab === 'pdf') && (
              <div id="pdf" className="scroll-mt-10">
                <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><FileDown size={20}/> {t("Impressão em PDF", "Print a PDF", "Imprimir PDF")}</h4>
                <p className="text-base text-gray-700 leading-relaxed mb-6">
                  {t("Precisa de um backup de papel para uma emergência ou quer entregar o roteiro para o técnico de som? Clique no botão de imprimir e um documento em PDF será gerado instantaneamente. Ele já sai formatado para otimizar espaço e reduzir o número de folhas. Você pode mandar o arquivo digitalmente ou enviar direto para a sua impressora.", "Tap Print to generate a compact PDF for the sound engineer or a paper backup. Send the file or print a copy.", "Pulsa Imprimir para generar un PDF compacto para el técnico de sonido o una copia de respaldo. Envíalo o imprímelo.")}
                </p>
                <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                  <img src="/screenshots/6.jpg" alt={t("Geração de PDF", "Generate PDF", "Generar PDF")} className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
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
            <Sliders size={28} className="text-yellow-500 shrink-0" /> {t("Ferramentas Avançadas", "Advanced tools", "Herramientas avanzadas")}
          </h3>
          <p className="text-lg leading-relaxed text-gray-700 mb-8">
            {t("Para quem quer o máximo de automação e segurança, essas funcionalidades mudam o jogo no palco.", "Prepare timing and offline access before the show.", "Prepara los tiempos y el acceso sin conexión antes del show.")}
          </p>

          <div className="space-y-12">
            {/* BUSCA WEB */}
            {(!subTab || subTab === 'busca') && (
              <div id="busca" className="scroll-mt-10">
                <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><Search size={20}/> {t("Busca na web", "Web search", "Búsqueda web")}</h4>
                <p className="text-base text-gray-700 leading-relaxed mb-6">
                  {t("Busque por título e artista. A prévia é grátis. Salvar uma letra online usa um dos 5 downloads do Free. Os créditos não voltam ao excluir a letra. Algumas letras já vêm com tempos. Cifras não são importadas.", "Search by title and artist. Preview for free. Saving online lyrics uses one of 5 lifetime downloads on Free. Deleting lyrics does not restore credits. Some results have timing. Chords are not imported.", "Busca por título y artista. La vista previa es gratis. Guardar una letra consume una de las 5 descargas de Free. Eliminarla no devuelve el crédito. Algunas incluyen tiempos. No se importan acordes.")}
                </p>
                <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                  <img src="/screenshots/7.jpg" alt={t("Busca na Web", "Web search", "Búsqueda web")} className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
                </div>
              </div>
            )}

            {/* OFFLINE (EXPANDIDO E DETALHADO) */}
            {(!subTab || subTab === 'offline') && (
              <div id="offline" className="scroll-mt-10">
                <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><WifiOff size={20}/> {t("Modo Offline (Sincronização Pré-Show)", "Offline mode (pre-show sync)", "Modo sin conexión (sincronización previa)")}</h4>

                <p className="text-base text-gray-700 leading-relaxed mb-4">
                  {t("A leitura offline depende de conteúdo salvo previamente no aparelho que você vai usar. Prepare e teste esse acesso antes do show.", "Save and test the content on the device you’ll use before the show.", "Guarda y prueba el contenido en el dispositivo del show antes de tocar.")}
                </p>

                <p className="text-base text-gray-700 leading-relaxed mb-4">
                  {t("Abra cada repertório no teleprompter com internet para preparar o show.", "Open each set in the teleprompter while connected.", "Abre cada repertorio en el teleprónter con conexión.")}
                </p>

                <p className="text-base text-gray-700 leading-relaxed mb-6">
                  <strong className="text-black font-black">{t("A Regra de Ouro:", "Golden rule:", "Regla de oro:")}</strong> {t("Antes de partir para o evento, abra os repertórios com internet e depois desligue a conexão para conferir a leitura no mesmo aparelho. Faça essa verificação novamente após mudar o roteiro.", "Open your sets online, then disconnect and check them on the same device. Repeat after each change.", "Abre los repertorios en línea, desconéctate y compruébalos en el mismo dispositivo. Repite después de cada cambio.")}
                </p>

                <div className="bg-gray-100 p-6 border-l-8 border-yellow-400 rounded-r-xl mb-6 text-gray-700">
                  <h4 className="font-black text-black uppercase tracking-widest text-sm mb-2">{t("Confira o Conteúdo Salvo", "Check saved content", "Verifica el contenido")}</h4>
                  <p className="font-medium">{t("Dados locais podem deixar de estar disponíveis, por exemplo, após limpar os dados do navegador. Confira seus repertórios offline antes de cada apresentação.", "Clearing browser data can erase saved copies. Test offline access before each performance.", "Borrar datos del navegador puede eliminar las copias. Verifica el acceso sin conexión antes de cada show.")}</p>
                </div>

                <p className="text-base text-gray-700 leading-relaxed mb-6">
                  <span className="text-sm bg-yellow-100 p-3 font-medium text-yellow-900 rounded-xl block border-2 border-yellow-300"><em>{t("Aviso importante: enquanto o app estiver operando no modo offline sem internet, funcionalidades que dependem da nuvem, como buscar na web, editar ou criar novas letras, ficam temporariamente desativadas até você voltar a ter conexão.", "Offline mode disables online search, editing and creating lyrics until you reconnect.", "Sin conexión se desactivan la búsqueda en línea, la edición y la creación de letras hasta que vuelvas a conectarte.")}</em></span>
                </p>

                <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                  <img src="/screenshots/8.jpg" alt={t("Sincronização Offline", "Offline sync", "Sincronización local")} className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
                </div>
              </div>
            )}

            {/* TIMECODE */}
            {(!subTab || subTab === 'timecode') && (
              <div id="timecode" className="scroll-mt-10">
                <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><Tv size={20}/> {t("Editor de timecode", "Timecode editor", "Editor de tiempos")}</h4>
                <p className="text-base text-gray-700 leading-relaxed mb-6">
                  {t("Divida a letra em blocos e defina os tempos de exibição em qualquer plano.", "Split lyrics into timed blocks on either plan.", "Divide la letra en bloques con tiempos en ambos planes.")} <br/><br/>
                  {t("Funciona assim: você cria os seus próprios blocos e marca o tempo exato de início e fim daquela estrofe, construindo a sequência no tempo real da música. O teleprompter segue os tempos que você marcou, sem detectar a voz ou acompanhar o áudio ao vivo.", "Set a start and end for each verse. The teleprompter follows your timings and does not track live vocals or audio.", "Marca el inicio y el fin de cada estrofa. El teleprónter sigue tus tiempos sin detectar voces ni audio en directo.")} <br/><br/>
                  {t("Além disso, cada bloco permite que você adicione", "Each block can also include", "En cada bloque puedes añadir")} <strong className="text-black font-black">{t("Notas de Palco", "stage notes", "notas de escenario")}</strong> {t("(como \"Entra a guitarra\", \"Refrão forte\", etc). Essas notas aparecem destacadas em", "(like “Guitar in”). They appear in", "como «Entra guitarra». Aparecen en")} <strong className="text-black font-black">{t("amarelo", "yellow", "amarillo")}</strong> {t("junto com a letra no Modo Performance, servindo como pequenos lembretes visuais para você não errar nenhum arranjo. A liberdade para montar a sua leitura é absoluta.", "alongside the lyrics during performance.", "junto a la letra durante la actuación.")}
                </p>
                <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                  <img src="/screenshots/9.jpg" alt={t("Editor de Timecode", "Timecode editor", "Editor de tiempos")} className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
                </div>
              </div>
            )}
          </div>
        </section>
      )}

    </div>
  );
}
