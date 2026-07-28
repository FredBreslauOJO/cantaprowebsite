import { Metadata } from "next";
import { 
  BookOpen, 
  ShieldCheck, 
  Music, 
  Sliders, 
  ClipboardList, 
  Tv, 
  FileDown, 
  Info, 
  Layers 
} from "lucide-react";

export const metadata: Metadata = {
  title: "Tutorial & Documentação | CANTA.PRO",
  description: "Aprenda a usar o CANTA.PRO: crie setlists, sincronize timecodes e domine o palco.",
};

export default function TutorialPage() {
  return (
    <div className="flex flex-col w-full bg-white text-black font-sans antialiased">
      
      <section className="bg-yellow-400 border-b-8 border-black py-16 px-6">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <div className="inline-block bg-black text-yellow-400 border-4 border-black font-black text-xs uppercase tracking-widest px-4 py-1 mb-6 shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]">
            Central de Treinamento
          </div>
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter text-black text-center leading-[0.9] mb-4">
            Manual de Sobrevivência
          </h1>
          <p className="text-lg md:text-xl font-bold text-black text-center max-w-2xl mx-auto mb-12 leading-relaxed">
            Assista à nossa demonstração oficial abaixo para entender o ecossistema do app em 3 minutos. O fim da dúvida na hora de cantar começa aqui.
          </p>

          <div className="w-full bg-white border-4 border-black p-2 md:p-4 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] max-w-3xl transition-transform hover:-translate-y-1">
            <div className="relative w-full aspect-video bg-zinc-900 border-4 border-black overflow-hidden">
              <iframe 
                className="absolute inset-0 w-full h-full z-10"
                src="https://www.youtube.com/embed/VIDEO_ID_AQUI" 
                title="Apresentação Oficial CANTA.PRO" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
              <div className="absolute inset-0 flex items-center justify-center bg-zinc-900">
                <span className="text-zinc-500 font-black uppercase tracking-widest text-xs">
                  Carregando Vídeo de Demonstração...
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row w-full max-w-7xl mx-auto border-x-4 border-black">
        
        <aside className="w-full md:w-80 bg-white border-b-4 md:border-b-0 md:border-r-4 border-black p-6 md:sticky md:top-24 md:h-[calc(100vh-6rem)] overflow-y-auto shrink-0">
          <h2 className="font-black text-xl uppercase tracking-tighter mb-6 flex items-center gap-2">
            <BookOpen size={24} /> Índice Geral
          </h2>
          <nav className="space-y-6">
            <div>
              <h3 className="font-bold text-xs text-gray-400 uppercase tracking-widest mb-3">Introdução</h3>
              <ul className="space-y-2 text-sm font-bold flex flex-col text-black">
                <a href="#overview" className="hover:underline hover:text-yellow-600">Visão Geral (Overview)</a>
                <a href="#matriz-planos" className="hover:underline hover:text-yellow-600">Matriz de Planos</a>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-xs text-gray-400 uppercase tracking-widest mb-3">As 7 Engrenagens</h3>
              <ul className="space-y-2 text-sm font-bold flex flex-col text-black">
                <a href="#mod-auth" className="hover:underline hover:text-yellow-600">1. Autenticação e Conta</a>
                <a href="#mod-library" className="hover:underline hover:text-yellow-600">2. Biblioteca de Letras</a>
                <a href="#mod-import" className="hover:underline hover:text-yellow-600">3. Criação e Importação</a>
                <a href="#mod-timecode" className="hover:underline hover:text-yellow-600">4. Editor de Timecodes</a>
                <a href="#mod-setlist" className="hover:underline hover:text-yellow-600">5. Gestão de Setlists</a>
                <a href="#mod-stage" className="hover:underline hover:text-yellow-600">6. Palco e Teleprompter</a>
                <a href="#mod-distribution" className="hover:underline hover:text-yellow-600 text-blue-600">7. Distribuição e Saída</a>
              </ul>
            </div>
          </nav>
        </aside>

        <main className="flex-1 p-6 md:p-12 bg-white overflow-hidden space-y-16">
          
          <section id="overview" className="scroll-mt-28">
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-6">
              <img src="/IconCanta.svg" alt="" className="w-8 h-8 shrink-0" /> Visão Geral (Overview)
            </h2>
            <p className="text-lg leading-relaxed text-gray-700 font-medium mb-4">
              O <strong>CANTA.PRO</strong> foi projetado para atuar como o cérebro operacional do músico e da banda antes, durante e depois de subir ao palco. A filosofia central do sistema é converter a gestão complexa de repertórios, cifras e marcações de tempo em um fluxo visual brutalmente simples e à prova de falhas.
            </p>
            <div className="card-brutal bg-yellow-50 p-6 border-2">
              <h4 className="font-black uppercase text-sm tracking-widest mb-2 flex items-center gap-2 text-yellow-800">
                <Info size={18} /> Como usar o fluxo operacional padrão:
              </h4>
              <ol className="list-decimal pl-5 space-y-2 font-bold text-gray-800">
                <li>Alimente sua biblioteca criando letras manualmente ou puxando dados (PRO) da web.</li>
                <li>Fatie a música em blocos cronológicos no editor de tempo (PRO) eliminando conflitos.</li>
                <li>Escile as faixas montando o setlist do show com o sistema de arrastar e divisores de palco.</li>
                <li>Ative o Modo Performance para transformar seu dispositivo em um teleprompter de alto contraste sem suspensão de tela.</li>
              </ol>
            </div>
          </section>

          <section id="matriz-planos" className="scroll-mt-28">
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-6">
              <Layers size={32} /> Matriz de Diferenciação de Planos
            </h2>
            <p className="text-lg leading-relaxed text-gray-700 font-medium mb-6">
              O controle de acesso a recursos e travas dinâmicas de segurança (Paywall) seguem a tabela estruturada abaixo:
            </p>
            
            <div className="w-full overflow-x-auto border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-black text-white uppercase font-black text-sm tracking-wider border-b-4 border-black">
                    <th className="p-4 border-r-2 border-black">Funcionalidade</th>
                    <th className="p-4 border-r-2 border-black bg-zinc-800 text-center">Plano FREE</th>
                    <th className="p-4 border-r-2 border-black bg-zinc-700 text-center">Plano BÁSICO</th>
                    <th className="p-4 bg-yellow-400 text-black text-center">Plano PRO</th>
                  </tr>
                </thead>
                <tbody className="font-bold text-sm divide-y-2 divide-black bg-white">
                  <tr>
                    <td className="p-4 border-r-2 border-black bg-gray-50">Limite de Músicas</td>
                    <td className="p-4 border-r-2 border-black text-center text-red-600">Máx. 10 Músicas</td>
                    <td className="p-4 border-r-2 border-black text-center text-green-600">Ilimitado</td>
                    <td className="p-4 text-center text-green-600 bg-yellow-50/50">Ilimitado</td>
                  </tr>
                  <tr>
                    <td className="p-4 border-r-2 border-black bg-gray-50">Criação de Setlists</td>
                    <td className="p-4 border-r-2 border-black text-center text-red-600">Máx. 1 Repertório</td>
                    <td className="p-4 border-r-2 border-black text-center text-green-600">Ilimitado</td>
                    <td className="p-4 text-center text-green-600 bg-yellow-50/50">Ilimitado</td>
                  </tr>
                  <tr>
                    <td className="p-4 border-r-2 border-black bg-gray-50">Busca Online & Timecode</td>
                    <td className="p-4 border-r-2 border-black text-center text-gray-400">❌ Bloqueado</td>
                    <td className="p-4 border-r-2 border-black text-center text-gray-400">❌ Bloqueado</td>
                    <td className="p-4 text-center text-black bg-yellow-50/50">⚡ Liberado</td>
                  </tr>
                  <tr>
                    <td className="p-4 border-r-2 border-black bg-gray-50">Separadores Visuais e PDF</td>
                    <td className="p-4 border-r-2 border-black text-center text-gray-400">❌ Bloqueado</td>
                    <td className="p-4 border-r-2 border-black text-center text-gray-400">❌ Bloqueado</td>
                    <td className="p-4 text-center text-black bg-yellow-50/50">⚡ Liberado</td>
                  </tr>
                  <tr>
                    <td className="p-4 border-r-2 border-black bg-gray-50">Colaboração de Banda</td>
                    <td className="p-4 border-r-2 border-black text-center text-gray-400">Só Leitura (Convite)</td>
                    <td className="p-4 border-r-2 border-black text-center text-black">⚡ Edição Liberada</td>
                    <td className="p-4 text-center text-black bg-yellow-50/50">⚡ Edição Liberada</td>
                  </tr>
                  <tr className="border-b-0">
                    <td className="p-4 border-r-2 border-black bg-gray-50">Sync Pré-Show (Cache 100% Offline)</td>
                    <td className="p-4 border-r-2 border-black text-center text-gray-400">❌ Bloqueado</td>
                    <td className="p-4 border-r-2 border-black text-center text-gray-400">❌ Bloqueado</td>
                    <td className="p-4 text-center text-black font-black bg-yellow-400/30">👑 Exclusivo PRO</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <hr className="border-4 border-black" />

          <div className="space-y-16">
            
            <section id="mod-auth" className="scroll-mt-28">
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
                <ShieldCheck size={28} className="text-yellow-500 shrink-0" /> 1. Autenticação e Conta
              </h3>
              <ul className="space-y-3 font-bold text-gray-700 text-base list-disc pl-5">
                <li><strong className="text-black">Cadastro e Login:</strong> Sistema de entrada criptografado e seguro via e-mail.</li>
                <li><strong className="text-black">Verificação de Assinatura:</strong> Varredura e identificação automática do plano (Free, Base ou Pro) para acionamento das travas do Paywall.</li>
              </ul>
            </section>

            <section id="mod-library" className="scroll-mt-28">
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
                <Music size={28} className="text-yellow-500 shrink-0" /> 2. Biblioteca de Letras (/songs)
              </h3>
              <ul className="space-y-3 font-bold text-gray-700 text-base list-disc pl-5">
                <li><strong className="text-black">Guarda-Costas (Trava Free):</strong> Algoritmo de segurança que bloqueia a criação de novas faixas se a conta Free atingir 10 músicas salvas, interrompendo o fluxo e abrindo a tela de Upgrade.</li>
              </ul>
            </section>

            <section id="mod-import" className="scroll-mt-28">
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
                <Layers size={28} className="text-yellow-500 shrink-0" /> 3. Importação de Músicas
              </h3>
              <ul className="space-y-3 font-bold text-gray-700 text-base list-disc pl-5">
                <li><strong className="text-black">Buscador Web Mundial <span className="text-yellow-500">(Exclusivo PRO)</span>:</strong> Conexão direta global para localizar arquivos de letras completas instantaneamente, dispensando digitação.</li>
              </ul>
            </section>

            <section id="mod-timecode" className="scroll-mt-28">
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
                <Sliders size={28} className="text-yellow-500 shrink-0" /> 4. Editor de Timecodes <span className="text-yellow-500 text-lg md:text-xl">(Exclusivo PRO)</span>
              </h3>
              <ul className="space-y-3 font-bold text-gray-700 text-base list-disc pl-5">
                <li><strong className="text-black">Parser Inteligente de Milissegundos:</strong> Motor lógico interno que lê as tags de tempo e divide a música de forma cirúrgica para o teleprompter.</li>
                <li><strong className="text-black">Preview Visual com Autoscroll:</strong> Janela de simulação integrada que roda a rolagem automática em tempo real. (Contas Free e Basic utilizam o Prompter de rolagem manual).</li>
              </ul>
            </section>

            <section id="mod-setlist" className="scroll-mt-28">
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
                <ClipboardList size={28} className="text-yellow-500 shrink-0" /> 5. Gestão de Setlists
              </h3>
              <ul className="space-y-3 font-bold text-gray-700 text-base list-disc pl-5">
                <li><strong className="text-black">Limite de Criação:</strong> Contas Free podem criar apenas 1 Repertório. Usuários Basic e Pro têm criação ilimitada.</li>
                <li><strong className="text-black">Criação de Divisores <span className="text-yellow-500">(Exclusivo PRO)</span>:</strong> Botão dedicado à criação de blocos escuros ("SET 1", "INTERVALO") que se mesclam livremente na lista de músicas.</li>
              </ul>
            </section>

            <section id="mod-stage" className="scroll-mt-28">
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
                <Tv size={28} className="text-yellow-500 shrink-0" /> 6. Palco / Teleprompter
              </h3>
              <ul className="space-y-3 font-bold text-gray-700 text-base list-disc pl-5">
                <li><strong className="text-black">Bloqueio de Suspensão (Wake Lock):</strong> API nativa aplicada que impede o escurecimento automático da tela do dispositivo no meio do show.</li>
                <li><strong className="text-black">Suporte a Pedais Bluetooth:</strong> Escuta contínua de eventos de página para virar o roteiro sem o uso das mãos.</li>
              </ul>
            </section>

            <section id="mod-distribution" className="scroll-mt-28">
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
                <FileDown size={28} className="text-yellow-500 shrink-0" /> 7. Distribuição
              </h3>
              <ul className="space-y-3 font-bold text-gray-700 text-base list-disc pl-5">
                <li><strong className="text-black">Compartilhamento de Roteiro <span className="bg-yellow-100 px-1 text-black text-sm">(Plano Básico+)</span>:</strong> Gere links únicos associados a cada setlist. Os outros integrantes podem editar e colaborar em tempo real. (Se o usuário Free clicar no link, ele tem acesso apenas de leitura).</li>
                <li><strong className="text-black">Sistema de Impressão <span className="text-yellow-500">(Exclusivo PRO)</span>:</strong> Exportação de PDFs limpos contendo apenas o roteiro geral para a equipe técnica.</li>
                <li><strong className="text-black">Sync Pré-Show <span className="text-yellow-500">(Exclusivo PRO)</span>:</strong> Baixa todo o seu banco de dados para a memória (cache) do dispositivo e garante que o show aconteça 100% offline.</li>
              </ul>
            </section>

          </div>
        </main>
      </div>
    </div>
  );
}