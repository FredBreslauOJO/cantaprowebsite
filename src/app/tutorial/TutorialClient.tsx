"use client";
import {useCopy} from "@/components/Locale";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";

// Importando seus módulos isolados
import BemVindo from "./conteudos/BemVindo";
import Instalacao from "./conteudos/Instalacao";
import Conta from "./conteudos/Conta";
import Basico from "./conteudos/Basico";
import Avancado from "./conteudos/Avancado";
import Cifras from "./conteudos/Cifras";

export default function TutorialClient() {
  const {t}=useCopy();
  const topics = [
  {
    "id": "bem-vindo",
    "label": t("Bem-vindo ao CANTA.PRO", "Welcome to CANTA.PRO", "Bienvenido a CANTA.PRO")
  },
  {
    "id": "instalacao",
    "label": t("Instalação (PWA)", "Installation (PWA)", "Instalación (PWA)")
  },
  {
    "id": "instalacao-ios",
    "label": t("iPhone e iPad (iOS)", "iPhone and iPad (iOS)", "iPhone y iPad (iOS)")
  },
  {
    "id": "instalacao-android",
    "label": t("Celulares Android", "Android phones", "Móviles Android")
  },
  {
    "id": "instalacao-pc",
    "label": t("Computadores (Chrome/Edge)", "Computers (Chrome/Edge)", "Ordenadores (Chrome/Edge)")
  },
  {
    "id": "conta",
    "label": t("Criando sua Conta", "Create your account", "Crea tu cuenta")
  },
  {
    "id": "basico",
    "label": t("O Processo Básico", "The basics", "Primeros pasos")
  },
  {
    "id": "avancado",
    "label": t("Recursos Avançados", "Advanced features", "Funciones avanzadas")
  },
  {
    "id": "avancado-compartilhar",
    "label": t("Compartilhar Link", "Share a link", "Compartir enlace")
  },
  {
    "id": "avancado-pdf",
    "label": t("Impressão em PDF", "Print a PDF", "Imprimir PDF")
  },
  {
    "id": "avancado-busca",
    "label": t("Busca na Web", "Web search", "Búsqueda web")
  },
  {
    "id": "avancado-offline",
    "label": t("Modo Offline", "Offline mode", "Modo sin conexión")
  },
  {
    "id": "avancado-timecode",
    "label": t("Editor de Timecode", "Timecode editor", "Editor de tiempos")
  },
  {
    "id": "cifras",
    "label": t("Bônus: Suporte para Cifras", "Bonus: chords", "Extra: acordes")
  }
];
  const [activeTab, setActiveTab] = useState("bem-vindo");
  const contentRef = useRef<HTMLElement>(null);
  const hasNavigated = useRef(false);
  const topicIndex = topics.findIndex(topic => topic.id === activeTab);
  const previousTopic = topics[topicIndex - 1];
  const nextTopic = topics[topicIndex + 1];

  const navigateTopic = (id: string) => {
    hasNavigated.current = true;
    setActiveTab(id);
  };

  useEffect(() => {
    if (!hasNavigated.current) return;
    contentRef.current?.focus({ preventScroll: true });
    contentRef.current?.scrollIntoView({
      behavior: 'instant',
      block: 'start',
    });
  }, [activeTab]);

  const renderActiveContent = () => {
    switch (activeTab) {
      case "bem-vindo": return <BemVindo />;

      case "instalacao": return <Instalacao />;
      case "instalacao-ios": return <Instalacao subTab="ios" />;
      case "instalacao-android": return <Instalacao subTab="android" />;
      case "instalacao-pc": return <Instalacao subTab="pc" />;

      case "conta": return <Conta />;
      case "basico": return <Basico />;

      case "avancado": return <Avancado />;
      case "avancado-compartilhar": return <Avancado subTab="compartilhar" />;
      case "avancado-pdf": return <Avancado subTab="pdf" />;
      case "avancado-busca": return <Avancado subTab="busca" />;
      case "avancado-offline": return <Avancado subTab="offline" />;
      case "avancado-timecode": return <Avancado subTab="timecode" />;

      case "cifras": return <Cifras />;

      default: return <BemVindo />;
    }
  };

  const getMenuClass = (tabId: string, isSubMenu = false) => {
    return `block w-full text-left py-1.5 transition-all hover:translate-x-1 ${isSubMenu ? 'text-sm pl-4' : 'text-sm font-bold'} ${
      activeTab === tabId ? "text-yellow-600 underline font-black" : "text-gray-700 hover:text-black"
    }`;
  };

  return (
    <div className="flex flex-col w-full bg-white text-black font-sans antialiased">

      {/* SESSÃO HERO */}
      <section className="bg-yellow-400 border-b-8 border-black py-16 px-6">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <div className="inline-block bg-black text-yellow-400 border-4 border-black font-black text-xs uppercase tracking-widest px-4 py-1 mb-6 shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]">
            {t("Central de Treinamento", "Training center", "Centro de formación")}
          </div>
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter text-black text-center leading-[0.9] mb-4">
            {t("Guia rápido", "Quick guide", "Guía rápida")}
          </h1>
          <p className="text-lg md:text-xl text-black text-center max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
            {t("Veja como preparar um show em três minutos.", "Watch the three-minute demo to see how to prepare a show.", "Mira la demostración de tres minutos para preparar tu show.")}
          </p>

          <div className="w-full bg-white border-4 border-black p-2 md:p-4 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] max-w-3xl transition-transform hover:-translate-y-1">
            <div className="relative w-full aspect-video bg-zinc-900 border-4 border-black overflow-hidden">
              <iframe
                className="absolute inset-0 w-full h-full z-10"
                src="https://www.youtube.com/embed/VIDEO_ID_AQUI"
                title={t("Apresentação Oficial CANTA.PRO", "Official CANTA.PRO demo", "Demostración oficial de CANTA.PRO")}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <div className="min-h-[80vh] bg-gray-50 flex flex-col md:flex-row w-full max-w-7xl mx-auto border-x-4 border-black">

        {/* SIDEBAR DE NAVEGAÇÃO INTERATIVA (MENU) */}
        <aside className="w-full md:w-80 bg-white border-b-4 md:border-b-0 md:border-r-4 border-black p-6 md:sticky md:top-24 md:h-[calc(100vh-6rem)] overflow-y-auto shrink-0 z-10">
          <h2 className="font-black text-xl uppercase tracking-tighter mb-6 flex items-center gap-2">
            <BookOpen size={24} /> {t("Índice Geral", "Contents", "Índice")}
          </h2>
          <nav className="space-y-6">

            <div>
              <h3 className="font-black text-xs text-gray-400 uppercase tracking-widest mb-2">{t("Introdução", "Introduction", "Introducción")}</h3>
              <ul className="space-y-1">
                <button aria-current={activeTab === "bem-vindo" ? "step" : undefined} onClick={() => navigateTopic("bem-vindo")} className={getMenuClass("bem-vindo")}>{t("Bem-vindo ao CANTA.PRO", "Welcome to CANTA.PRO", "Bienvenido a CANTA.PRO")}</button>

                <div className="pt-2">
                  <button aria-current={activeTab === "instalacao" ? "step" : undefined} onClick={() => navigateTopic("instalacao")} className={getMenuClass("instalacao")}>{t("Instalação (PWA)", "Installation (PWA)", "Instalación (PWA)")}</button>
                  <div className="flex flex-col items-start border-l-2 border-gray-200 ml-2 mt-1 space-y-1">
                    <button aria-current={activeTab === "instalacao-ios" ? "step" : undefined} onClick={() => navigateTopic("instalacao-ios")} className={getMenuClass("instalacao-ios", true)}>{t("↳ iPhone e iPad (iOS)", "↳ iPhone and iPad (iOS)", "↳ iPhone y iPad (iOS)")}</button>
                    <button aria-current={activeTab === "instalacao-android" ? "step" : undefined} onClick={() => navigateTopic("instalacao-android")} className={getMenuClass("instalacao-android", true)}>{t("↳ Celulares Android", "↳ Android phones", "↳ Móviles Android")}</button>
                    <button aria-current={activeTab === "instalacao-pc" ? "step" : undefined} onClick={() => navigateTopic("instalacao-pc")} className={getMenuClass("instalacao-pc", true)}>{t("↳ Computadores (Chrome/Edge)", "↳ Computers (Chrome/Edge)", "↳ Ordenadores (Chrome/Edge)")}</button>
                  </div>
                </div>
              </ul>
            </div>

            <div>
              <h3 className="font-black text-xs text-gray-400 uppercase tracking-widest mb-2">{t("Treinamento Base", "Basics", "Fundamentos")}</h3>
              <ul className="space-y-1">
                <button aria-current={activeTab === "conta" ? "step" : undefined} onClick={() => navigateTopic("conta")} className={getMenuClass("conta")}>{t("Criando sua Conta", "Create your account", "Crea tu cuenta")}</button>
                <button aria-current={activeTab === "basico" ? "step" : undefined} onClick={() => navigateTopic("basico")} className={getMenuClass("basico")}>{t("O Processo Básico", "The basics", "Primeros pasos")}</button>

                <div className="pt-2">
                  <button aria-current={activeTab === "avancado" ? "step" : undefined} onClick={() => navigateTopic("avancado")} className={getMenuClass("avancado")}>{t("Recursos Avançados", "Advanced features", "Funciones avanzadas")}</button>
                  {/* SUB-MENU ANINHADO DOS RECURSOS */}
                  <div className="flex flex-col items-start border-l-2 border-gray-200 ml-2 mt-1 space-y-1">
                    <button aria-current={activeTab === "avancado-compartilhar" ? "step" : undefined} onClick={() => navigateTopic("avancado-compartilhar")} className={getMenuClass("avancado-compartilhar", true)}>{t("↳ Compartilhar Link", "↳ Share a link", "↳ Compartir enlace")}</button>
                    <button aria-current={activeTab === "avancado-pdf" ? "step" : undefined} onClick={() => navigateTopic("avancado-pdf")} className={getMenuClass("avancado-pdf", true)}>{t("↳ Impressão em PDF", "↳ Print a PDF", "↳ Imprimir PDF")}</button>
                    <button aria-current={activeTab === "avancado-busca" ? "step" : undefined} onClick={() => navigateTopic("avancado-busca")} className={getMenuClass("avancado-busca", true)}>{t("↳ Busca na Web", "↳ Web search", "↳ Búsqueda web")}</button>
                    <button aria-current={activeTab === "avancado-offline" ? "step" : undefined} onClick={() => navigateTopic("avancado-offline")} className={getMenuClass("avancado-offline", true)}>{t("↳ Modo Offline", "↳ Offline mode", "↳ Modo sin conexión")}</button>
                    <button aria-current={activeTab === "avancado-timecode" ? "step" : undefined} onClick={() => navigateTopic("avancado-timecode")} className={getMenuClass("avancado-timecode", true)}>{t("↳ Editor de Timecode", "↳ Timecode editor", "↳ Editor de tiempos")}</button>
                  </div>
                </div>
              </ul>
            </div>

            <div>
              <h3 className="font-black text-xs text-gray-400 uppercase tracking-widest mb-2">{t("Dica Extra", "Extra tip", "Consejo extra")}</h3>
              <ul className="space-y-1">
                <button aria-current={activeTab === "cifras" ? "step" : undefined} onClick={() => navigateTopic("cifras")} className={getMenuClass("cifras")}>{t("Bônus: Suporte para Cifras", "Bonus: chords", "Extra: acordes")}</button>
              </ul>
            </div>

          </nav>
        </aside>

        {/* CONTAINER CENTRAL DOS CONTEÚDOS */}
        <section ref={contentRef} tabIndex={-1} aria-label={topics[topicIndex].label} className="tutorial-content flex-1 min-w-0 p-6 md:p-12 bg-white relative">
          {renderActiveContent()}
          <nav aria-label={t("Navegação entre tópicos", "Topic navigation", "Navegación entre temas")} className="tutorial-pagination mt-16 border-t-4 border-black pt-8">
            <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-5" aria-live="polite">{t("Tópico", "Topic", "Tema")} {topicIndex + 1} {t("de", "of", "de")} {topics.length}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {previousTopic ? (
                <button onClick={() => navigateTopic(previousTopic.id)} className="topic-button text-left">
                  <ArrowLeft size={24} aria-hidden="true" />
                  <span><span className="block text-xs uppercase tracking-widest mb-1">{t("Anterior", "Previous", "Anterior")}</span><span className="font-black">{previousTopic.label}</span></span>
                </button>
              ) : <div className="hidden sm:block" />}
              {nextTopic ? (
                <button onClick={() => navigateTopic(nextTopic.id)} className="topic-button topic-button-next text-left">
                  <span className="flex-1"><span className="block text-xs uppercase tracking-widest mb-1">{t("Próximo", "Next", "Siguiente")}</span><span className="font-black">{nextTopic.label}</span></span>
                  <ArrowRight size={24} aria-hidden="true" />
                </button>
              ) : <p className="flex items-center font-black text-lg">{t("Você chegou ao último tópico.", "You reached the last topic.", "Has llegado al último tema.")}</p>}
            </div>
          </nav>
        </section>

      </div>
    </div>
  );
}
