import FeatureMatrix from "@/components/FeatureMatrix";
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
        <p className="text-lg leading-relaxed text-gray-700 mb-6">Compare os recursos de Free, Basic e Pro. O limite do Free inclui repertórios próprios e recebidos por convite.</p>
        <FeatureMatrix />
      </section>
    </div>
  );
}