"use client";
import {useCopy} from "@/components/Locale";
import { Guitar } from "lucide-react";

export default function Cifras() {
  const {t}=useCopy();
  return (
    <div className="animate-in fade-in duration-500">
      <section>
        <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-4 text-black">
          <Guitar size={28} className="text-yellow-500 shrink-0" /> {t("Bônus: Suporte para Cifras", "Bonus: chords", "Extra: acordes")}
        </h3>
        <p className="text-lg leading-relaxed text-gray-700 mb-6">
          {t("O CANTA.PRO suporta", "CANTA.PRO supports", "CANTA.PRO admite")} <strong className="text-black font-black">{t("Cifras", "chords", "acordes")}</strong> {t("no campo da letra. Cole o texto e use a rolagem automática ou ajuste os tempos por bloco.", "in the lyrics field. Paste the text and use auto-scroll or set timing by block.", "en el campo de letra. Pega el texto y usa el desplazamiento automático o ajusta tiempos por bloque.")}
        </p>
        <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
          <img src="/screenshots/10.jpg" alt={t("Suporte para Cifras", "Chord support", "Soporte de acordes")} className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
        </div>
      </section>
    </div>
  );
}
