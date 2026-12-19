"use client";
import Guide from "../Guide";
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
            <Guide scene={10} />
      </section>
    </div>
  );
}
