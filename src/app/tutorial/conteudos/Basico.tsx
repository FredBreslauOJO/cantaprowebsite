import { UserPlus, Music } from "lucide-react";

export default function Basico() {
  return (
    <div className="animate-in fade-in duration-500 space-y-16">
      
      {/* SESSÃO: CRIANDO CONTA */}
      <section>
        <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
          <UserPlus size={28} className="text-yellow-500 shrink-0" /> Criando sua Conta
        </h3>
        <p className="text-lg leading-relaxed text-gray-700 mb-6">
          Entrar no app é muito fácil. Você pode simplesmente usar o botão de <strong className="text-black font-black">Login com Google</strong> ou <strong className="text-black font-black">Spotify</strong> para criar sua conta em um clique, o que torna o processo super rápido. <br/><br/>
          Se preferir, você pode usar seu e-mail pessoal e criar uma senha. Nesse caso, enviaremos uma mensagem rápida para a sua caixa de entrada. É só clicar no link para validar, voltar para o app e pronto: a casa é sua.
        </p>

        <div className="my-8 w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center">
            <div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div>
            <div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div>
          </div>
          <img src="/screenshots/1.jpg" alt="Tela de Login do CANTA.PRO" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
        </div>
      </section>
      
      <hr className="border-4 border-black" />

      {/* SESSÃO: PROCESSO BÁSICO */}
      <section>
        <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
          <Music size={28} className="text-yellow-500 shrink-0" /> O Processo Básico (Passo a Passo)
        </h3>
        <p className="text-lg leading-relaxed text-gray-700 mb-8">
          O fluxo do CANTA.PRO é muito simples e intuitivo. Veja como montar o seu primeiro show:
        </p>
        
        <div className="space-y-12">
          {/* PASSO 1 */}
          <div>
            <h4 className="font-black text-xl uppercase mb-3 text-black">Passo 1: Crie uma Música</h4>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              O primeiro passo é colocar o seu material no app. Ao adicionar uma nova música, preencha o básico: Título e Artista. <strong className="text-black font-black">Dica de ouro:</strong> não esqueça de colocar a <strong className="text-black font-black">Duração</strong> aproximada da música! É ela que ajuda o aplicativo a calcular a velocidade em que a tela vai rolar para você. <br/><br/>
              Depois, é só colar a sua letra (ou digitar) na caixa de texto e salvar. Faça isso com quantas músicas quiser criar. <em>(No plano Free, você pode adicionar até 10 letras para testar).</em>
            </p>
            <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
              <img src="/screenshots/2.jpg" alt="Criando uma música" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
            </div>
          </div>

          {/* PASSO 2 */}
          <div>
            <h4 className="font-black text-xl uppercase mb-3 text-black">Passo 2: Crie um Repertório (Setlist)</h4>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              Com suas letras salvas na biblioteca, vá na aba de Setlists e crie um novo repertório. Dê um nome para o evento (ex: "Show no Bar do João"). Agora, basta pesquisar e importar as letras que você já criou para dentro dessa lista. Você pode arrastar as músicas para reorganizar a ordem perfeitamente. O seu show está montado.
            </p>
            <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
              <img src="/screenshots/3.jpg" alt="Montando um Setlist" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
            </div>
          </div>

          {/* PASSO 3 */}
          <div>
            <h4 className="font-black text-xl uppercase mb-3 text-black">Passo 3: O Modo Performance (A Magia Acontece)</h4>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              É aqui que o CANTA.PRO brilha. Ao abrir seu repertório e entrar no Modo Performance, a tela se transforma em um teleprompter de alto contraste focado na sua leitura. Você tem total controle:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-6">
              <li>Use os botões para dar Play, pular para a próxima música ou voltar.</li>
              <li>No menu superior, você pode abrir a lista do repertório rapidamente para pular para uma faixa específica.</li>
              <li>No menu de configurações, você ajusta a <strong className="text-black font-black">velocidade da rolagem</strong>, o <strong className="text-black font-black">tamanho da fonte</strong> (para ler de longe) e pode ativar opções como comentários e Auto-play.</li>
            </ul>
            <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
              <img src="/screenshots/4.jpg" alt="Modo Performance" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}