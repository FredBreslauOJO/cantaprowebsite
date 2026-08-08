import { UserPlus, Music } from "lucide-react";

export default function Basico() {
  return (
    <div className="animate-in fade-in duration-500 space-y-16">
      <section>
        <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
          <UserPlus size={28} className="text-yellow-500 shrink-0" /> Criando sua Conta
        </h3>
        <p className="text-lg leading-relaxed text-gray-700 mb-6">
          Você pode usar o botão de <strong className="text-black font-black">Login com Google</strong> ou <strong className="text-black font-black">Spotify</strong> para criar sua conta em um clique. Se preferir, use seu e-mail pessoal. Enviaremos uma mensagem para a sua caixa de entrada; clique no link para validar e pronto.
        </p>
      </section>
      
      <hr className="border-4 border-black" />

      <section>
        <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
          <Music size={28} className="text-yellow-500 shrink-0" /> O Processo Básico
        </h3>
        <p className="text-lg leading-relaxed text-gray-700 mb-8">
          O fluxo do CANTA.PRO é muito simples. Veja como montar o seu primeiro show:
        </p>
        
        <div className="space-y-12">
          <div>
            <h4 className="font-black text-xl uppercase mb-3 text-black">Passo 1: Crie uma Música</h4>
            <p className="text-base text-gray-700 leading-relaxed mb-6 font-medium">
              Adicione Título, Artista e a <strong className="text-black font-black">Duração</strong> aproximada da música (vital para calcular a velocidade de rolagem da tela). Cole a sua letra na caixa de texto e salve.
            </p>
          </div>
          <div>
            <h4 className="font-black text-xl uppercase mb-3 text-black">Passo 2: Crie um Repertório (Setlist)</h4>
            <p className="text-base text-gray-700 leading-relaxed mb-6 font-medium">
              Vá na aba de Setlists e crie um novo repertório. Pesquise e importe as letras criadas. Arraste as músicas para reorganizar a ordem. O seu show está montado.
            </p>
          </div>
          <div>
            <h4 className="font-black text-xl uppercase mb-3 text-black">Passo 3: Modo Performance</h4>
            <p className="text-base text-gray-700 leading-relaxed mb-6 font-medium">
              A tela se transforma num teleprompter de alto contraste. No menu de configurações, você ajusta a <strong className="text-black font-black">velocidade da rolagem</strong> e o <strong className="text-black font-black">tamanho da fonte</strong>.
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
}