"use client";
import {useCopy} from "@/components/Locale";
import { Download } from "lucide-react";

export default function Instalacao({ subTab }: { subTab?: string }) {
  const {t}=useCopy();
  return (
    <div className="animate-in fade-in duration-500 space-y-12">
      <section>
        <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-6">
          <Download size={32} className="text-yellow-500 shrink-0" /> {t("Instalação (PWA)", "Installation (PWA)", "Instalación (PWA)")}
        </h2>
        <p className="text-lg leading-relaxed text-gray-700 mb-6">
          {t("O CANTA.PRO é um", "CANTA.PRO is a", "CANTA.PRO es una")} <strong className="text-black font-black">{t("Progressive Web App (PWA)", "Progressive Web App (PWA)", "aplicación web progresiva (PWA)")}</strong> {t("moderno. Isso significa que ele roda perfeitamente no seu navegador, mas", "that runs in your browser. We", "que funciona en tu navegador. Te")} <strong className="text-black font-black">{t("deve ser instalado", "recommend installation", "recomendamos instalarla")}</strong> {t("para a melhor experiência possível.", "for quick access.", "para acceder rápidamente.")}
        </p>
        <div className="bg-gray-100 p-6 border-l-8 border-yellow-400 rounded-r-xl mb-10 text-gray-700">
          <h4 className="font-black text-black uppercase tracking-widest text-sm mb-2">{t("Por que Instalar?", "Why install?", "¿Por qué instalar?")}</h4>
          <p className="font-medium">{t("Um PWA instalado funciona como um app nativo: remove as barras de endereço do navegador, oferece acesso direto pela tela inicial. Para usar sem internet, abra e teste seus repertórios previamente no mesmo aparelho.", "Launch from your home screen without the address bar. For offline use, first open and test your setlists on that device.", "Ábrela desde la pantalla de inicio sin barra de direcciones. Antes de usarla sin conexión, abre y prueba tus repertorios en ese dispositivo.")}</p>
        </div>

        <div className="space-y-16">
          {(!subTab || subTab === "ios") && (
            <div id="ios" className="scroll-mt-10">
              <h3 className="font-black text-2xl uppercase mb-3 text-black">{t("iPhone e iPad (iOS)", "iPhone and iPad (iOS)", "iPhone y iPad (iOS)")}</h3>
              <p className="text-base text-gray-700 leading-relaxed mb-4">{t("No ecossistema da Apple, você obrigatoriamente deve usar o", "On Apple devices use", "En dispositivos Apple usa")} <strong className="text-black font-black">Safari</strong> {t("para instalar:", "to install:", "para instalar:")}</p>
              <ul className="list-decimal pl-5 space-y-2 text-gray-700 mb-6 font-medium">
                <li>{t("Abra o CANTA.PRO no Safari do seu aparelho.", "Open CANTA.PRO in Safari.", "Abre CANTA.PRO en Safari.")}</li>
                <li>{t("Toque no botão central de", "Tap", "Toca")} <strong className="text-black font-black">{t("Compartilhar", "Share", "Compartir")}</strong> {t("(o quadrado com uma seta para cima, na base da tela).", "(the square with an up arrow).", "(el cuadrado con flecha hacia arriba).")}</li>
                <li>{t("Role o menu e selecione", "Scroll down and choose", "Desplázate y elige")} <strong className="text-black font-black">{t("Adicionar à Tela de Início", "Add to Home Screen", "Añadir a pantalla de inicio")}</strong> {t("(Add to Home Screen).", "(Add to Home Screen).", "(Add to Home Screen).")}</li>
              </ul>
              <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                <img src="/screenshots/12.jpg" alt={t("Instalando no iOS", "Install on iOS", "Instalar en iOS")} className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
              </div>
            </div>
          )}

          {(!subTab || subTab === "android") && (
            <div id="android" className="scroll-mt-10">
              <h3 className="font-black text-2xl uppercase mb-3 text-black">{t("Celulares Android", "Android phones", "Móviles Android")}</h3>
              <ul className="list-decimal pl-5 space-y-2 text-gray-700 mb-6 font-medium">
                <li>{t("Abra o site no", "Open the site in", "Abre el sitio en")} <strong className="text-black font-black">Google Chrome</strong>.</li>
                <li>{t("Toque no", "Tap the", "Toca el")} <strong className="text-black font-black">{t("Menu principal", "main menu", "menú principal")}</strong> {t("(três pontinhos no canto superior direito).", "(three dots at the top right).", "(tres puntos arriba a la derecha).")}</li>
                <li>{t("Selecione", "Choose", "Selecciona")} <strong className="text-black font-black">{t("Adicionar à tela inicial", "Add to Home screen", "Añadir a pantalla de inicio")}</strong> {t("ou", "or", "o")} <strong className="text-black font-black">{t("Instalar aplicativo", "Install app", "Instalar aplicación")}</strong>.</li>
              </ul>
              <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                <img src="/screenshots/13.jpg" alt={t("Instalando no Android", "Install on Android", "Instalar en Android")} className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
              </div>
            </div>
          )}

          {(!subTab || subTab === "pc" || subTab === "chrome" || subTab === "edge") && (
            <div id="computador" className="scroll-mt-10">
              <h3 className="font-black text-2xl uppercase mb-3 text-black">{t("Computadores (PC e Mac)", "Computers (PC and Mac)", "Ordenadores (PC y Mac)")}</h3>
              <p className="text-base text-gray-700 leading-relaxed mb-4">{t("Recomendamos usar o", "Use", "Usa")} <strong className="text-black font-black">Google Chrome</strong> {t("ou Microsoft Edge:", "or Microsoft Edge:", "o Microsoft Edge:")}</p>
              <ul className="list-decimal pl-5 space-y-2 text-gray-700 mb-6 font-medium">
                <li>{t("Abra o site no navegador e faça seu login.", "Open the site and sign in.", "Abre el sitio e inicia sesión.")}</li>
                <li>{t("Clique no Menu (três pontinhos) &gt;", "Open the menu (three dots) >", "Abre el menú (tres puntos) >")} <strong className="text-black font-black">{t("Transmitir, salvar e compartilhar", "Cast, save and share", "Enviar, guardar y compartir")}</strong> {t("&gt;", ">", ">")} <strong className="text-black font-black">{t("Instalar Canta Pro...", "Install Canta Pro…", "Instalar Canta Pro…")}</strong></li>
              </ul>
              <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
                <img src="/screenshots/11.jpg" alt={t("Instalando no Chrome", "Install on Chrome", "Instalar en Chrome")} className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
