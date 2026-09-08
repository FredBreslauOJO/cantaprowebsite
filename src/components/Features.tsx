import { Search, Zap, Music, Users } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <Search size={36} strokeWidth={2.5} />,
      title: "Importação Online",
      badge: "Basic e Pro",
      description: "Busque letras por título e artista. Importe texto e, quando disponíveis na fonte, tempos já marcados. A busca não importa cifras."
    },
    {
      icon: <Zap size={36} strokeWidth={2.5} />,
      title: "Teleprompter no Palco",
      badge: "Rolagem em todos os planos",
      description: "Controle a velocidade e o tamanho da letra no seu aparelho. No Pro, edite também os tempos de cada bloco de texto."
    },
    {
      icon: <Music size={36} strokeWidth={2.5} />,
      title: "Suporte para Cifras",
      badge: "",
      description: "Não é só letra! Adicione suas cifras e deixe rolar. A mesma facilidade adaptada sob medida para instrumentistas."
    },
    {
      icon: <Users size={36} strokeWidth={2.5} />,
      title: "Colaboração em Nuvem",
      badge: "Plano Basic e Pro",
      description: "Basic e Pro permitem enviar convites e editar repertórios compartilhados. Convidados Free têm acesso de leitura; cada pessoa controla seu teleprompter."
    }
  ];

  return (
    <section id="features" className="py-24 px-6 bg-yellow-400 border-b-8 border-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 text-black drop-shadow-[4px_4px_0px_rgba(255,255,255,1)]">
            Seu Show Organizado
          </h2>
          <p className="text-black font-black tracking-widest uppercase text-xl">
            Prepare o repertório e tenha suas letras à vista no palco.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white border-4 border-black rounded-[2rem] p-8 flex flex-col items-start shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-3 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 relative"
            >
              <div className="bg-yellow-400 text-black p-4 rounded-2xl border-2 border-black mb-4">
                {feature.icon}
              </div>

              {/* Tag de Exclusividade (Renderiza só se existir badge) */}
              {feature.badge && (
                <span className="bg-black text-white text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded mb-3">
                  {feature.badge}
                </span>
              )}
              
              <h3 className="text-2xl font-black uppercase tracking-tight mb-3 text-black leading-none">
                {feature.title}
              </h3>
              
              <p className="text-base font-bold text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}