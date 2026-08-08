import { Music, Layers, Info } from "lucide-react";

export default function BemVindo() {
  return (
    <div className="animate-in fade-in duration-500 space-y-16">
      <section>
        <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-6">
          <Music size={32} className="text-yellow-500 shrink-0" /> Bem-vindo ao CANTA.PRO
        </h2>
        <p className="text-lg leading-relaxed text-gray-700 mb-4">
          O CANTA.PRO foi criado para ser o seu braço direito no palco. Nossa missão é tirar a papelada, a desorganização e o medo de dar um "branco" do seu caminho, para que você foque no que realmente importa: <strong className="text-black font-black">fazer um grande show.</strong>
        </p>
        <div className="card-brutal bg-yellow-50 p-6 border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] my-8">
          <h4 className="font-black uppercase text-sm tracking-widest mb-4 flex items-center gap-2 text-black">
            <Info size={18} className="text-yellow-500" /> Pense no aplicativo como três peças principais:
          </h4>
          <ul className="list-disc pl-5 space-y-3 text-gray-800 font-medium">
            <li><strong className="text-black font-black">Músicas:</strong> Onde você guarda suas letras e cifras.</li>
            <li><strong className="text-black font-black">Repertórios (Setlists):</strong> Onde você junta essas músicas na ordem do show.</li>
            <li><strong className="text-black font-black">Modo Performance:</strong> O palco digital onde a magia acontece.</li>
          </ul>
        </div>
      </section>

      <section>
        <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-6">
          <Layers size={32} className="text-yellow-500 shrink-0" /> Matriz de Planos
        </h2>
        <p className="text-lg leading-relaxed text-gray-700 mb-6">O controle de acesso a recursos e funcionalidades seguem a tabela estruturada abaixo:</p>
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
            <tbody className="font-medium text-sm divide-y-2 divide-black bg-white">
              <tr>
                <td className="p-4 border-r-2 border-black bg-gray-50">Limite de Músicas</td>
                <td className="p-4 border-r-2 border-black text-center text-red-600 font-black">Máx. 10 Músicas</td>
                <td className="p-4 border-r-2 border-black text-center text-green-600 font-black">Ilimitado</td>
                <td className="p-4 text-center text-green-600 font-black bg-yellow-50/50">Ilimitado</td>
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
}