import { Metadata } from "next";
import { 
  BookOpen, 
  Music, 
  Sliders, 
  ClipboardList, 
  Tv, 
  FileDown, 
  Info, 
  Layers,
  UserPlus,
  Share2,
  Search,
  WifiOff,
  Guitar
} from "lucide-react";

export const metadata: Metadata = {
  title: "Tutorial & Documentação | CANTA.PRO",
  description: "Aprenda a usar o CANTA.PRO: crie setlists, sincronize timecodes e domine o palco.",
};

export default function TutorialPage() {
  return (
    <div className="flex flex-col w-full bg-white text-black font-sans antialiased">
      
      {/* SESSÃO HERO */}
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
        
        {/* SIDEBAR DE NAVEGAÇÃO */}
        <aside className="w-full md:w-80 bg-white border-b-4 md:border-b-0 md:border-r-4 border-black p-6 md:sticky md:top-24 md:h-[calc(100vh-6rem)] overflow-y-auto shrink-0">
          <h2 className="font-black text-xl uppercase tracking-tighter mb-6 flex items-center gap-2">
            <BookOpen size={24} /> Índice Geral
          </h2>
          <nav className="space-y-6">
            <div>
              <h3 className="font-bold text-xs text-gray-400 uppercase tracking-widest mb-3">Introdução</h3>
              <ul className="space-y-2 text-sm font-bold flex flex-col text-black">
                <a href="#overview" className="hover:underline hover:text-yellow-600">Bem-vindo ao CANTA.PRO</a>
                <a href="#matriz-planos" className="hover:underline hover:text-yellow-600">Matriz de Planos</a>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-xs text-gray-400 uppercase tracking-widest mb-3">O Básico</h3>
              <ul className="space-y-2 text-sm font-bold flex flex-col text-black">
                <a href="#criando-conta" className="hover:underline hover:text-yellow-600">Criando sua Conta</a>
                <a href="#processo-basico" className="hover:underline hover:text-yellow-600">O Processo Básico (Passo a Passo)</a>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-xs text-gray-400 uppercase tracking-widest mb-3">Recursos Avançados</h3>
              <ul className="space-y-2 text-sm font-bold flex flex-col text-black">
                <a href="#gerenciando" className="hover:underline hover:text-yellow-600">Gerenciando seu Repertório</a>
                <a href="#ferramentas-avancadas" className="hover:underline hover:text-yellow-600">Ferramentas Exclusivas (PRO)</a>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-xs text-gray-400 uppercase tracking-widest mb-3">Dica Extra</h3>
              <ul className="space-y-2 text-sm font-bold flex flex-col text-black">
                <a href="#cifras" className="hover:underline hover:text-yellow-600">Bônus: Suporte para Cifras</a>
              </ul>
            </div>
          </nav>
        </aside>

        {/* CONTEÚDO PRINCIPAL */}
        <main className="flex-1 p-6 md:p-12 bg-white overflow-hidden space-y-16">
          
          {/* SESSÃO: BEM-VINDO */}
          <section id="overview" className="scroll-mt-28">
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
                <li><strong className="text-black">Modo Performance:</strong> O palco digital onde a magia acontece e a letra rola perfeitamente na sua frente.</li>
              </ul>
            </div>
          </section>

          {/* SESSÃO: MATRIZ DE PLANOS */}
          <section id="matriz-planos" className="scroll-mt-28">
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-6">
              <Layers size={32} className="text-yellow-500" /> Matriz de Diferenciação de Planos
            </h2>
            <p className="text-lg leading-relaxed text-gray-700 font-bold mb-6">
              O controle de acesso a recursos e funcionalidades seguem a tabela estruturada abaixo:
            </p>
            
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
                    <td className="p-4 border-r-2 border-black bg-gray-50">Sync Pré-Show (Cache Offline)</td>
                    <td className="p-4 border-r-2 border-black text-center text-gray-400">❌ Bloqueado</td>
                    <td className="p-4 border-r-2 border-black text-center text-gray-400">❌ Bloqueado</td>
                    <td className="p-4 text-center text-black font-black bg-yellow-400/30">👑 Exclusivo PRO</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <hr className="border-4 border-black" />

          {/* SESSÃO: CRIANDO CONTA */}
          <section id="criando-conta" className="scroll-mt-28">
            <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
              <UserPlus size={28} className="text-yellow-500 shrink-0" /> Criando sua Conta
            </h3>
            <p className="text-lg leading-relaxed text-gray-700 font-bold mb-6">
              Entrar no app é muito fácil. Você pode simplesmente usar o botão de <strong>Login com Google</strong> ou <strong>Spotify</strong> para criar sua conta em um clique, o que torna o processo super rápido. <br/><br/>
              Se preferir, você pode usar seu e-mail pessoal e criar uma senha. Nesse caso, enviaremos uma mensagem rápida para a sua caixa de entrada. É só clicar no link para validar, voltar para o app e pronto: a casa é sua.
            </p>

            {/* SCREENSHOT 1 */}
            <div className="my-8 w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center">
                <div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div>
                <div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div>
              </div>
              <img src="/screenshots/1.jpg" alt="Tela de Login do CANTA.PRO" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
            </div>
          </section>

          {/* SESSÃO: PROCESSO BÁSICO */}
          <section id="processo-basico" className="scroll-mt-28">
            <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
              <Music size={28} className="text-yellow-500 shrink-0" /> O Processo Básico (Passo a Passo)
            </h3>
            <p className="text-lg leading-relaxed text-gray-700 font-bold mb-8">
              O fluxo do CANTA.PRO é muito simples e intuitivo. Veja como montar o seu primeiro show:
            </p>

            <div className="space-y-12">
              {/* PASSO 1 */}
              <div>
                <h4 className="font-black text-xl uppercase mb-3 text-black">Passo 1: Crie uma Música</h4>
                <p className="text-base font-bold text-gray-700 leading-relaxed mb-6">
                  O primeiro passo é colocar o seu material no app. Ao adicionar uma nova música, preencha o básico: Título e Artista. <strong>Dica de ouro:</strong> não esqueça de colocar a <strong>Duração</strong> aproximada da música! É ela que ajuda o aplicativo a calcular a velocidade em que a tela vai rolar para você. <br/><br/>
                  Depois, é só colar a sua letra (ou digitar) na caixa de texto e salvar. Faça isso com quantas músicas quiser criar. <em>(No plano Free, você pode adicionar até 10 letras para testar).</em>
                </p>
                {/* SCREENSHOT 2 */}
                <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                  <img src="/screenshots/2.jpg" alt="Criando uma música" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
                </div>
              </div>

              {/* PASSO 2 */}
              <div>
                <h4 className="font-black text-xl uppercase mb-3 text-black">Passo 2: Crie um Repertório (Setlist)</h4>
                <p className="text-base font-bold text-gray-700 leading-relaxed mb-6">
                  Com suas letras salvas na biblioteca, vá na aba de Setlists e crie um novo repertório. Dê um nome para o evento (ex: "Show no Bar do João"). Agora, basta pesquisar e importar as letras que você já criou para dentro dessa lista. Você pode arrastar as músicas para reorganizar a ordem perfeitamente. O seu show está montado.
                </p>
                {/* SCREENSHOT 3 */}
                <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                  <img src="/screenshots/3.jpg" alt="Montando um Setlist" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
                </div>
              </div>

              {/* PASSO 3 */}
              <div>
                <h4 className="font-black text-xl uppercase mb-3 text-black">Passo 3: O Modo Performance (A Magia Acontece)</h4>
                <p className="text-base font-bold text-gray-700 leading-relaxed mb-6">
                  É aqui que o CANTA.PRO brilha. Ao abrir seu repertório e entrar no Modo Performance, a tela se transforma em um teleprompter de alto contraste focado na sua leitura. Você tem total controle:
                </p>
                <ul className="list-disc pl-5 space-y-2 font-bold text-gray-700 mb-6">
                  <li>Use os botões para dar Play, pular para a próxima música ou voltar.</li>
                  <li>No menu superior, você pode abrir a lista do repertório rapidamente para pular para uma faixa específica.</li>
                  <li>No menu de configurações, você ajusta a <strong>velocidade da rolagem</strong>, o <strong>tamanho da fonte</strong> (para ler de longe) e pode ativar opções como comentários e Auto-play.</li>
                </ul>
                {/* SCREENSHOT 4 */}
                <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                  <img src="/screenshots/4.jpg" alt="Modo Performance" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
                </div>
              </div>
            </div>
          </section>

          <hr className="border-4 border-black" />

          {/* SESSÃO: GERENCIANDO SEU REPERTÓRIO */}
          <section id="gerenciando" className="scroll-mt-28">
            <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
              <ClipboardList size={28} className="text-yellow-500 shrink-0" /> Gerenciando seu Repertório
            </h3>
            <p className="text-lg leading-relaxed text-gray-700 font-bold mb-8">
              Temos funções importantíssimas para quem toca em banda, que ficam liberadas nos planos <strong className="text-black">Básico</strong> e <strong className="text-black">PRO</strong>.
            </p>

            <div className="space-y-12">
              <div>
                <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><Share2 size={20}/> Compartilhar via Link <span className="bg-yellow-200 text-black px-2 py-1 rounded text-xs ml-2">BÁSICO & PRO</span></h4>
                <p className="text-base font-bold text-gray-700 leading-relaxed mb-6">
                  Chega de mandar arquivos de texto no grupo da banda. O aplicativo gera um link exclusivo do seu repertório. Você manda isso por WhatsApp, e-mail ou Telegram. A pessoa clica, se junta à sua playlist e pronto: a colaboração está rolando! Se você alterar a ordem das músicas, todo mundo vê a mudança na hora.
                </p>
                {/* SCREENSHOT 5 */}
                <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                  <img src="/screenshots/5.jpg" alt="Compartilhar Link" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
                </div>
              </div>

              <div>
                <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><FileDown size={20}/> Impressão em PDF <span className="bg-black text-yellow-400 px-2 py-1 rounded text-xs ml-2">EXCLUSIVO PRO</span></h4>
                <p className="text-base font-bold text-gray-700 leading-relaxed mb-6">
                  Precisa de um backup de papel para uma emergência ou quer entregar o roteiro para o técnico de som? Clique no botão de imprimir e um documento em PDF será gerado instantaneamente. Ele já sai formatado para otimizar espaço e reduzir o número de folhas. Você pode mandar o arquivo digitalmente ou enviar direto para a sua impressora.
                </p>
                {/* SCREENSHOT 6 */}
                <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                  <img src="/screenshots/6.jpg" alt="Geração de PDF" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
                </div>
              </div>
            </div>
          </section>

          <hr className="border-4 border-black" />

          {/* SESSÃO: FERRAMENTAS AVANÇADAS */}
          <section id="ferramentas-avancadas" className="scroll-mt-28">
            <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
              <Sliders size={28} className="text-yellow-500 shrink-0" /> Ferramentas Avançadas (Exclusivas PRO)
            </h3>
            <p className="text-lg leading-relaxed text-gray-700 font-bold mb-8">
              Para quem quer o máximo de automação e segurança, o plano <strong className="text-black">PRO</strong> oferece ferramentas exclusivas que mudam o jogo no palco.
            </p>

            <div className="space-y-12">
              <div>
                <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><Search size={20}/> Busca na Web</h4>
                <p className="text-base font-bold text-gray-700 leading-relaxed mb-6">
                  É o nosso motor de busca dentro do CANTA.PRO. Você não precisa digitar letras gigantes na mão. Basta pesquisar pelo nome da música e do artista, e o app varre a internet atrás do arquivo. A maioria já vem com sincronização automática de tempo, ou você pode escolher a versão somente texto. É só clicar e a música vai direto para a sua biblioteca.
                </p>
                {/* SCREENSHOT 7 */}
                <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                  <img src="/screenshots/7.jpg" alt="Busca na Web" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
                </div>
              </div>

              <div>
                <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><WifiOff size={20}/> Baixar Offline (Pré-Show)</h4>
                <p className="text-base font-bold text-gray-700 leading-relaxed mb-6">
                  A internet do barzinho caiu? Sem problemas. Com um clique, você baixa o seu banco de dados inteiro para a memória do seu celular ou tablet. O aplicativo vai ler esses arquivos locais e o seu show não para. <br/><br/>
                  <span className="text-sm bg-yellow-100 p-2 rounded block"><em>Aviso importante: enquanto o app estiver no modo offline sem internet, funcionalidades que dependem da nuvem, como buscar na web, editar ou criar novas letras, ficam temporariamente desativadas até você voltar a ter conexão.</em></span>
                </p>
                {/* SCREENSHOT 8 */}
                <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                  <img src="/screenshots/8.jpg" alt="Sincronização Offline" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
                </div>
              </div>

              <div>
                <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2"><Tv size={20}/> Editor de Timecode (Sincronia Perfeita)</h4>
                <p className="text-base font-bold text-gray-700 leading-relaxed mb-6">
                  Esse recurso é fantástico e te dá liberdade total! O Timecode permite que você fatie a sua letra e customize como cada bloco de texto aparece na tela. <br/><br/>
                  Funciona assim: você cria os seus próprios blocos e marca o tempo exato de início e fim daquela estrofe, construindo a sequência no tempo real da música. O teleprompter vai rolar sozinho, seguindo o compasso que você marcou. <br/><br/>
                  Além disso, cada bloco permite que você adicione <strong>Notas de Palco</strong> (como "Entra a guitarra", "Refrão forte", etc). Essas notas aparecem destacadas em <strong>amarelo</strong> junto com a letra no Modo Performance, servindo como pequenos lembretes visuais para você não errar nenhum arranjo. A liberdade para montar a sua leitura é absoluta.
                </p>
                {/* SCREENSHOT 9 */}
                <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                  <img src="/screenshots/9.jpg" alt="Editor de Timecode" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
                </div>
              </div>
            </div>
          </section>

          <hr className="border-4 border-black" />

          {/* SESSÃO: BÔNUS CIFRAS */}
          <section id="cifras" className="scroll-mt-28 pb-16">
            <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
              <Guitar size={28} className="text-yellow-500 shrink-0" /> Bônus: Suporte para Cifras (Todos os Planos)
            </h3>
            <p className="text-lg leading-relaxed text-gray-700 font-bold mb-6">
              O CANTA.PRO não é só para cantores! Se você toca violão, guitarra, teclado ou qualquer outro instrumento, o app também suporta <strong>Cifras</strong> perfeitamente. <br/><br/>
              Basta colar as suas cifras diretamente no campo de texto onde você digitaria a letra. E se quiser uma experiência ainda mais avançada, você pode quebrar as cifras em blocos e usar o Editor de Timecode (no plano PRO) para deixar a cifra rolar sozinha, no tempo exato da música. <br/><br/>
              Assim, você nunca mais precisa soltar o instrumento para ficar virando página de pasta ou scrollando a tela do celular para chegar na próxima seção da música!
            </p>
            {/* SCREENSHOT 10 */}
            <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
              <img src="/screenshots/10.jpg" alt="Suporte para Cifras" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}