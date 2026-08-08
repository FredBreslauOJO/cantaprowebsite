import { UserPlus, Mail, Smartphone } from "lucide-react";

export default function Conta() {
  return (
    <div className="animate-in fade-in duration-500 space-y-12">
      <section>
        <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-6 text-black">
          <UserPlus size={28} className="text-yellow-500 shrink-0" /> Criando sua Conta
        </h3>
        <p className="text-lg leading-relaxed text-gray-700 mb-8">
          O primeiro passo para dominar o seu palco é criar a sua conta no CANTA.PRO. O processo é totalmente gratuito e nós oferecemos duas formas de você fazer isso:
        </p>

        <div className="space-y-10">
          {/* Método 1: Social Login */}
          <div className="bg-yellow-50 border-4 border-black p-6 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2 text-black">
              <Smartphone className="text-yellow-600" size={24} /> 1. O Jeito Mais Rápido (Google ou Spotify)
            </h4>
            <p className="text-base text-gray-800 leading-relaxed font-medium">
              Se você quer pular a etapa de criar senhas, basta clicar no botão de <strong className="text-black font-black">Login com Google</strong> ou <strong className="text-black font-black">Login com Spotify</strong>. Em apenas um clique, o sistema reconhece o seu perfil e a sua conta é criada automaticamente. É seguro, rápido e você já cai direto dentro do aplicativo pronto para usar.
            </p>
          </div>

          {/* Método 2: E-mail */}
          <div className="bg-white border-4 border-black p-6 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <h4 className="font-black text-xl uppercase mb-3 flex items-center gap-2 text-black">
              <Mail className="text-blue-600" size={24} /> 2. Usando seu E-mail Pessoal
            </h4>
            <p className="text-base text-gray-800 leading-relaxed font-medium mb-4">
              Se você prefere o método tradicional, sem vincular outras contas, o processo também é simples:
            </p>
            <ul className="list-decimal pl-5 space-y-2 text-gray-800 font-medium">
              <li>Na tela inicial, preencha o campo com o seu e-mail e crie uma senha segura.</li>
              <li>Clique no botão para se registrar. O aplicativo vai avisar que enviou um e-mail de confirmação.</li>
              <li>Abra a sua caixa de entrada (inbox) no seu provedor de e-mail (Gmail, Outlook, etc). Procure por uma mensagem do CANTA.PRO.</li>
              <li>Abra o e-mail e clique no link de validação. Esse passo garante que o e-mail é realmente seu e protege a sua conta.</li>
              <li>Pronto! Você será redirecionado de volta para o aplicativo com o seu acesso liberado.</li>
            </ul>
          </div>
        </div>

        {/* SCREENSHOT 1 */}
        <div className="mt-12 w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center">
            <div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div>
            <div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div>
          </div>
          <img src="/screenshots/1.jpg" alt="Tela de Login do CANTA.PRO" className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
        </div>
      </section>
    </div>
  );
}