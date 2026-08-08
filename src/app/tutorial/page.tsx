import { Metadata } from "next";
import Link from "next/link";
import { 
  BookOpen, Music, Sliders, ClipboardList, Tv, 
  FileDown, Info, Layers, UserPlus, Share2, 
  Search, WifiOff, Guitar, Download
} from "lucide-react";

export const metadata: Metadata = {
  title: "Tutorial & Documentação | CANTA.PRO",
  description: "Aprenda a usar o CANTA.PRO: instale o app, crie setlists e domine o palco.",
};

// ==========================================
// MÓDULOS DOS TÓPICOS (Podem ser extraídos para arquivos separados depois)
// ==========================================

const TopicoBemVindo = () => (
  <div className="animate-in fade-in duration-500 space-y-16">
    <section>
      <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-6">
        <img src="/IconCanta.svg" alt="" className="w-8 h-8 shrink-0" /> Bem-vindo ao CANTA.PRO
      </h2>
      <p className="text-lg leading-relaxed text-gray-700 font-bold mb-4">
        O CANTA.PRO foi criado para ser o seu braço direito no palco. Nossa missão é tirar a papelada, a desorganização e o medo de dar um "branco" do seu caminho, para que você foque no que realmente importa: <strong className="text-black">fazer um grande show.</strong>
      </p>
      <div className="card-brutal bg-yellow-50 p-6 border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] my-8">
        <h4 className="font-black uppercase text-sm tracking-widest mb-4 flex items-center gap-2 text-black">
          <Info size={18} className="text-yellow-500" /> Pense no aplicativo como três peças principais:
        </h4>
        <ul className="list-disc pl-5 space-y-3 font-bold text-gray-800">
          <li><strong className="text-black">Músicas:</strong> Onde você guarda suas letras e cifras.</li>
          <li><strong className="text-black">Repertórios (Setlists):</strong> Onde você junta essas músicas na ordem do show.</li>
          <li><strong className="text-black">Modo Performance:</strong> O palco digital onde a magia acontece.</li>
        </ul>
      </div>
    </section>

    <section>
      <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-6">
        <Layers size={32} className="text-yellow-500" /> Matriz de Planos
      </h2>
      <p className="text-lg leading-relaxed text-gray-700 font-bold mb-6">O controle de acesso a recursos e funcionalidades seguem a tabela estruturada abaixo:</p>
      <div className="w-full overflow-x-auto border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-2xl">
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
            <tr className="border-b-0">
              <td className="p-4 border-r-2 border-black bg-gray-50">Sync Pré-Show (Offline)</td>
              <td className="p-4 border-r-2 border-black text-center text-gray-400">❌ Bloqueado</td>
              <td className="p-4 border-r-2 border-black text-center text-gray-400">❌ Bloqueado</td>
              <td className="p-4 text-center text-black font-black bg-yellow-400/30">👑 Exclusivo PRO</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
);

const TopicoInstalacao = () => (
  <div className="animate-in fade-in duration-500 space-y-12">
    <section>
      <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-6">
        <Download size={32} className="text-yellow-500" /> Instalando o App (PWA)
      </h2>
      <p className="text-lg leading-relaxed text-gray-700 font-bold mb-6">
        O CANTA.PRO é um <strong className="text-black">Progressive Web App (PWA)</strong> moderno. Isso significa que ele roda perfeitamente no seu navegador favorito, mas <strong className="text-black">pode e deve ser instalado no seu aparelho</strong> para a melhor experiência possível de palco.
      </p>
      <div className="bg-gray-100 p-6 border-l-8 border-yellow-400 rounded-r-xl mb-10 text-gray-700 font-bold">
        <h4 className="font-black text-black uppercase tracking-widest text-sm mb-2">Por que Instalar?</h4>
        <p>Um PWA instalado funciona como um app nativo: ele não tem as barras de endereço do navegador ocupando espaço, não sofre interrupções de outras abas e <strong className="text-black">gerencia muito melhor os arquivos offline</strong>, garantindo total segurança se a internet do bar cair no meio do show.</p>
      </div>

      <div className="space-y-12">
        {/* PC / MAC */}
        <div>
          <h3 className="font-black text-2xl uppercase mb-3 text-black">Computadores (PC e Mac)</h3>
          <p className="text-base font-bold text-gray-700 leading-relaxed mb-4">
            Recomendamos usar o <strong>Google Chrome</strong> (ou Microsoft Edge). O processo é super rápido:
          </p>
          <ul className="list-decimal pl-5 space-y-2 font-bold text-gray-700 mb-6">
            <li>Abra o site no navegador e faça seu login.</li>
            <li>Procure por um ícone de instalação direto na barra de endereços (lado direito).</li>
            <li><strong>Se não houver ícone:</strong> Clique no Menu (três pontinhos verticais) &gt; <strong className="text-black">Transmitir, salvar e compartilhar</strong> &gt; <strong className="text-black">Instalar Canta Pro...</strong></li>
          </ul>
          <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
            <img src="/screenshots/11.jpg" alt="Instalando no Chrome" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
          </div>
        </div>

        {/* iOS */}
        <div>
          <h3 className="font-black text-2xl uppercase mb-3 text-black">iPhone e iPad (iOS)</h3>
          <p className="text-base font-bold text-gray-700 leading-relaxed mb-4">
            No ecossistema da Apple, você obrigatoriamente deve usar o <strong>Safari</strong> para instalar:
          </p>
          <ul className="list-decimal pl-5 space-y-2 font-bold text-gray-700 mb-6">
            <li>Abra o CANTA.PRO no Safari do seu aparelho.</li>
            <li>Toque no botão central de <strong>Compartilhar</strong> (o quadrado com uma seta para cima, na base da tela).</li>
            <li>Role o menu um pouco para baixo e selecione <strong>Adicionar à Tela de Início</strong> (Add to Home Screen). Confirme.</li>
          </ul>
          <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
            <img src="/screenshots/12.jpg" alt="Instalando no iOS" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
          </div>
        </div>

        {/* ANDROID */}
        <div>
          <h3 className="font-black text-2xl uppercase mb-3 text-black">Celulares e Tablets Android</h3>
          <ul className="list-decimal pl-5 space-y-2 font-bold text-gray-700 mb-6">
            <li>Abra o site no <strong>Google Chrome</strong>.</li>
            <li>Toque no <strong>Menu principal</strong> (três pontinhos no canto superior direito).</li>
            <li>Selecione <strong>Adicionar à tela inicial</strong> ou <strong>Instalar aplicativo</strong>.</li>
            <li>Siga o prompt na tela e o ícone aparecerá junto com seus outros aplicativos!</li>
          </ul>
          <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
            <img src="/screenshots/13.jpg" alt="Instalando no Android" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
          </div>
        </div>
      </div>
    </section>
  </div>
);

const TopicoBasico = () => (
  <div className="animate-in fade-in duration-500 space-y-16">
    <section>
      <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
        <UserPlus size={28} className="text-yellow-500 shrink-0" /> Criando sua Conta
      </h3>
      <p className="text-lg leading-relaxed text-gray-700 font-bold mb-6">
        Você pode usar o botão de <strong>Login com Google</strong> ou <strong>Spotify</strong> para criar sua conta em um clique. Se preferir, use seu e-mail pessoal. Enviaremos uma mensagem para a sua caixa de entrada; clique no link para validar e pronto.
      </p>
    </section>
    
    <hr className="border-4 border-black" />

    <section>
      <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
        <Music size={28} className="text-yellow-500 shrink-0" /> O Processo Básico
      </h3>
      <p className="text-lg leading-relaxed text-gray-700 font-bold mb-8">
        O fluxo do CANTA.PRO é muito simples. Veja como montar o seu primeiro show:
      </p>
      
      <div className="space-y-12">
        <div>
          <h4 className="font-black text-xl uppercase mb-3 text-black">Passo 1: Crie uma Música</h4>
          <p className="text-base font-bold text-gray-700 leading-relaxed mb-6">
            Adicione Título, Artista e a <strong>Duração</strong> aproximada da música (vital para calcular a velocidade de rolagem da tela). Cole a sua letra na caixa de texto e salve.
          </p>
        </div>
        <div>
          <h4 className="font-black text-xl uppercase mb-3 text-black">Passo 2: Crie um Repertório (Setlist)</h4>
          <p className="text-base font-bold text-gray-700 leading-relaxed mb-6">
            Vá na aba de Setlists e crie um novo repertório. Pesquise e importe as letras criadas. Arraste as músicas para reorganizar a ordem. O seu show está montado.
          </p>
        </div>
        <div>
          <h4 className="font-black text-xl uppercase mb-3 text-black">Passo 3: Modo Performance</h4>
          <p className="text-base font-bold text-gray-700 leading-relaxed mb-6">
            A tela se transforma num teleprompter de alto contraste. No menu de configurações, você ajusta a <strong>velocidade da rolagem</strong> e o <strong>tamanho da fonte</strong>.
          </p>
          <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
            <img src="/screenshots/4.jpg" alt="Modo Performance" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
          </div>
        </div>
      </div>
    </section>
  </div>
);

const TopicoAvancado = () => (
  <div className="animate-in fade-in duration-500 space-y-16">
    <section>
      <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
        <ClipboardList size={28} className="text-yellow-500 shrink-0" /> Gerenciando Repertórios
      </h3>
      <div className="space-y-12 mt-8">
        <div>
          <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><Share2 size={20}/> Compartilhar via Link <span className="bg-yellow-200 text-black px-2 py-1 rounded text-xs ml-2">BÁSICO & PRO</span></h4>
          <p className="text-base font-bold text-gray-700 leading-relaxed mb-6">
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
          <p className="text-base font-bold text-gray-700 leading-relaxed mb-6">
            Pesquise por música e artista, e o app varre a internet atrás do arquivo. Muitas já vêm com sincronização automática de tempo.
          </p>
        </div>
        <div>
          <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><WifiOff size={20}/> Baixar Offline (Pré-Show)</h4>
          <p className="text-base font-bold text-gray-700 leading-relaxed mb-6">
            Baixe seu banco de dados inteiro para a memória do celular com um clique. Lembre-se que funções como Busca Web ficam desativadas neste modo.
          </p>
        </div>
        <div>
          <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><Tv size={20}/> Editor de Timecode</h4>
          <p className="text-base font-bold text-gray-700 leading-relaxed mb-6">
            Fatie sua letra em blocos de tempo para ela rolar 100% sincronizada com a música. Adicione <strong>Notas de Palco</strong> (ex: "Refrão forte") que aparecem em amarelo na tela.
          </p>
        </div>
      </div>
    </section>
  </div>
);

const TopicoCifras = () => (
  <div className="animate-in fade-in duration-500">
    <section>
      <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
        <Guitar size={28} className="text-yellow-500 shrink-0" /> Bônus: Suporte para Cifras
      </h3>
      <p className="text-lg leading-relaxed text-gray-700 font-bold mb-6">
        O CANTA.PRO suporta <strong>Cifras</strong> perfeitamente. Basta colar as suas cifras no campo de texto da letra. Você também pode quebrar as cifras em blocos no Editor de Timecode (PRO) para deixar a cifra rolar sozinha, sem precisar soltar o instrumento no palco!
      </p>
      <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
        <img src="/screenshots/10.jpg" alt="Suporte para Cifras" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
      </div>
    </section>
  </div>
);


// ==========================================
// COMPONENTE PRINCIPAL (CONTAINER CENTRAL)
// ==========================================

export default function TutorialPage({ searchParams }: { searchParams: { tab?: string } }) {
  // O Next.js lê o parâmetro '?tab=' da URL para saber qual tela exibir.
  const activeTab = searchParams.tab || "bem-vindo";

  const renderActiveContent = () => {
    switch (activeTab) {
      case "bem-vindo": return <TopicoBemVindo />;
      case "instalacao": return <TopicoInstalacao />;
      case "basico": return <TopicoBasico />;
      case "avancado": return <TopicoAvancado />;
      case "cifras": return <TopicoCifras />;
      default: return <TopicoBemVindo />;
    }
  };

  const getMenuClass = (tabId: string) => {
    return `block py-2 text-sm font-bold transition-all hover:translate-x-1 ${
      activeTab === tabId ? "text-yellow-600 underline" : "text-black hover:text-gray-500"
    }`;
  };

  return (
    <div className="flex flex-col w-full bg-white text-black font-sans antialiased">
      
      {/* SESSÃO HERO (Mantida sem alterações) */}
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
            </div>
          </div>
        </div>
      </section>

      <div className="min-h-[80vh] bg-gray-50 flex flex-col md:flex-row w-full max-w-7xl mx-auto border-x-4 border-black">
        
        {/* SIDEBAR DE NAVEGAÇÃO INTERATIVA */}
        <aside className="w-full md:w-80 bg-white border-b-4 md:border-b-0 md:border-r-4 border-black p-6 md:sticky md:top-24 md:h-[calc(100vh-6rem)] overflow-y-auto shrink-0 z-10">
          <h2 className="font-black text-xl uppercase tracking-tighter mb-6 flex items-center gap-2">
            <BookOpen size={24} /> Índice Geral
          </h2>
          <nav className="space-y-6">
            
            <div>
              <h3 className="font-black text-xs text-gray-400 uppercase tracking-widest mb-2">Introdução</h3>
              <ul className="space-y-1">
                <Link href="?tab=bem-vindo" scroll={false} className={getMenuClass("bem-vindo")}>Bem-vindo ao CANTA.PRO</Link>
                <Link href="?tab=instalacao" scroll={false} className={getMenuClass("instalacao")}>Instalando o App (PWA)</Link>
              </ul>
            </div>

            <div>
              <h3 className="font-black text-xs text-gray-400 uppercase tracking-widest mb-2">Treinamento Base</h3>
              <ul className="space-y-1">
                <Link href="?tab=basico" scroll={false} className={getMenuClass("basico")}>Criando Conta e Processo Básico</Link>
                <Link href="?tab=avancado" scroll={false} className={getMenuClass("avancado")}>Recursos e Ferramentas (PRO)</Link>
              </ul>
            </div>

            <div>
              <h3 className="font-black text-xs text-gray-400 uppercase tracking-widest mb-2">Dica Extra</h3>
              <ul className="space-y-1">
                <Link href="?tab=cifras" scroll={false} className={getMenuClass("cifras")}>Bônus: Suporte para Cifras</Link>
              </ul>
            </div>

          </nav>
        </aside>

        {/* CONTAINER CENTRAL DOS CONTEÚDOS */}
        <main className="flex-1 p-6 md:p-12 bg-white relative">
          {renderActiveContent()}
        </main>
        
      </div>
    </div>
  );
}