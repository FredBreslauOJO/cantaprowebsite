"use client";
import { useState } from "react";
import { BookOpen } from "lucide-react";

// Importando seus módulos isolados
import BemVindo from "./conteudos/BemVindo";
import Instalacao from "./conteudos/Instalacao";
import Conta from "./conteudos/Conta";
import Basico from "./conteudos/Basico";
import Avancado from "./conteudos/Avancado";
import Cifras from "./conteudos/Cifras";

export default function TutorialClient() {
  const [activeTab, setActiveTab] = useState("bem-vindo");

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
            Central de Treinamento
          </div>
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter text-black text-center leading-[0.9] mb-4">
            Manual de Sobrevivência
          </h1>
          <p className="text-lg md:text-xl text-black text-center max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
            Assista à nossa demonstração oficial abaixo para entender o ecossistema do app em 3 minutos. O fim da dúvida na hora de cantar começa aqui.
          </p>

          <div className="w-full bg-white border-4 border-black p-2 md:p-4 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] max-w-3xl transition-transform hover:-translate-y-1">
            <div className="relative w-full aspect-video bg-zinc-900 border-4 border-black overflow-hidden">
              <iframe 
                className="absolute inset-0 w-full h-full z-10"
                src="https://www.youtube.com/embed/VIDEO_ID_AQUI" 
                title="Apresentação Oficial CANTA.PRO" 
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
            <BookOpen size={24} /> Índice Geral
          </h2>
          <nav className="space-y-6">
            
            <div>
              <h3 className="font-black text-xs text-gray-400 uppercase tracking-widest mb-2">Introdução</h3>
              <ul className="space-y-1">
                <button onClick={() => setActiveTab("bem-vindo")} className={getMenuClass("bem-vindo")}>Bem-vindo ao CANTA.PRO</button>
                
                <div className="pt-2">
                  <button onClick={() => setActiveTab("instalacao")} className={getMenuClass("instalacao")}>Instalação (PWA)</button>
                  <div className="flex flex-col items-start border-l-2 border-gray-200 ml-2 mt-1 space-y-1">
                    <button onClick={() => setActiveTab("instalacao-ios")} className={getMenuClass("instalacao-ios", true)}>↳ iPhone e iPad (iOS)</button>
                    <button onClick={() => setActiveTab("instalacao-android")} className={getMenuClass("instalacao-android", true)}>↳ Celulares Android</button>
                    <button onClick={() => setActiveTab("instalacao-pc")} className={getMenuClass("instalacao-pc", true)}>↳ Computadores (Chrome/Edge)</button>
                  </div>
                </div>
              </ul>
            </div>

            <div>
              <h3 className="font-black text-xs text-gray-400 uppercase tracking-widest mb-2">Treinamento Base</h3>
              <ul className="space-y-1">
                <button onClick={() => setActiveTab("conta")} className={getMenuClass("conta")}>Criando sua Conta</button>
                <button onClick={() => setActiveTab("basico")} className={getMenuClass("basico")}>O Processo Básico</button>
                
                <div className="pt-2">
                  <button onClick={() => setActiveTab("avancado")} className={getMenuClass("avancado")}>Recursos Avançados</button>
                  {/* SUB-MENU ANINHADO DOS RECURSOS */}
                  <div className="flex flex-col items-start border-l-2 border-gray-200 ml-2 mt-1 space-y-1">
                    <button onClick={() => setActiveTab("avancado-compartilhar")} className={getMenuClass("avancado-compartilhar", true)}>↳ Compartilhar Link</button>
                    <button onClick={() => setActiveTab("avancado-pdf")} className={getMenuClass("avancado-pdf", true)}>↳ Impressão em PDF</button>
                    <button onClick={() => setActiveTab("avancado-busca")} className={getMenuClass("avancado-busca", true)}>↳ Busca na Web</button>
                    <button onClick={() => setActiveTab("avancado-offline")} className={getMenuClass("avancado-offline", true)}>↳ Modo Offline</button>
                    <button onClick={() => setActiveTab("avancado-timecode")} className={getMenuClass("avancado-timecode", true)}>↳ Editor de Timecode</button>
                  </div>
                </div>
              </ul>
            </div>

            <div>
              <h3 className="font-black text-xs text-gray-400 uppercase tracking-widest mb-2">Dica Extra</h3>
              <ul className="space-y-1">
                <button onClick={() => setActiveTab("cifras")} className={getMenuClass("cifras")}>Bônus: Suporte para Cifras</button>
              </ul>
            </div>

          </nav>
        </aside>

        {/* CONTAINER CENTRAL DOS CONTEÚDOS */}
        <main className="flex-1 p-6 md:p-12 bg-white relative">
          {renderActiveContent()}
        </main>
        
      </div>
    </div>
  );
}