"use client";
import Guide from "../Guide";
import {useCopy} from "@/components/Locale";
import FeatureMatrix from "@/components/FeatureMatrix";
import { Music, Layers, Info } from "lucide-react";

export default function BemVindo() {
  const {t}=useCopy();
  return (
    <div className="animate-in fade-in duration-500 space-y-16">
      <section>
        <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-6">
          <Music size={32} className="text-yellow-500 shrink-0" /> {t("Bem-vindo ao CANTA.PRO", "Welcome to CANTA.PRO", "Bienvenido a CANTA.PRO")}
        </h2>
        <p className="text-lg leading-relaxed text-gray-700 mb-4">
          {t("O CANTA.PRO foi criado para ser o seu braço direito no palco. Nossa missão é tirar a papelada, a desorganização e o medo de dar um \"branco\" do seu caminho, para que você foque no que realmente importa:", "CANTA.PRO keeps lyrics and setlists together so you can focus on", "CANTA.PRO reúne letras y repertorios para que puedas concentrarte en")} <strong className="text-black font-black">{t("fazer um grande show.", "playing a great show.", "dar un gran show.")}</strong>
        </p>
        <Guide scene={0} />
        <div className="card-brutal bg-yellow-50 p-6 border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] my-8">
          <h4 className="font-black uppercase text-sm tracking-widest mb-4 flex items-center gap-2 text-black">
            <Info size={18} className="text-yellow-500" /> {t("Pense no aplicativo como três peças principais:", "Three things to know:", "Tres puntos clave:")}
          </h4>
          <ul className="list-disc pl-5 space-y-3 text-gray-800 font-medium">
            <li><strong className="text-black font-black">{t("Músicas:", "Songs:", "Canciones:")}</strong> {t("Onde você guarda suas letras e cifras.", "Store your lyrics and chords.", "Guarda letras y acordes.")}</li>
            <li><strong className="text-black font-black">{t("Repertórios (Setlists):", "Setlists:", "Repertorios:")}</strong> {t("Onde você junta essas músicas na ordem do show.", "Put songs in show order.", "Ordena las canciones del show.")}</li>
            <li><strong className="text-black font-black">{t("Modo Performance:", "Performance mode:", "Modo escenario:")}</strong> {t("O palco digital onde a magia acontece.", "Read your lyrics on stage.", "Lee la letra en el escenario.")}</li>
          </ul>
        </div>
      </section>

      <section>
        <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-6">
          <Layers size={32} className="text-yellow-500 shrink-0" /> {t("Matriz de Planos", "Compare plans", "Comparar planes")}
        </h2>
        <p className="text-lg leading-relaxed text-gray-700 mb-6">{t("Os dois planos oferecem as mesmas ferramentas. O que muda é a quantidade.", "Same tools on both plans. Only the limits change.", "Ambos planes tienen las mismas herramientas. Solo cambian los límites.")}</p>
        <FeatureMatrix />
      </section>
    </div>
  );
}
