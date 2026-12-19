"use client";
import {useCopy} from "@/components/Locale";
import { Music } from "lucide-react";

export default function Basico() {
  const {t}=useCopy();
  return (
    <div className="animate-in fade-in duration-500 space-y-12">
      <section>
        <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-3 border-b-4 border-black pb-2 mb-6 text-black">
          <Music size={28} className="text-yellow-500 shrink-0" /> {t("O Processo Básico", "The basics", "Primeros pasos")}
        </h3>
        <p className="text-lg leading-relaxed text-gray-700 mb-8">
          {t("Com a sua conta criada, o fluxo do CANTA.PRO é muito simples. Veja como montar o seu primeiro show:", "Once signed in, prepare your first show in three steps.", "Tras entrar, prepara tu primer show en tres pasos.")}
        </p>

        <div className="space-y-16">
          {/* PASSO 1 */}
          <div>
            <h4 className="font-black text-xl uppercase mb-3 text-black">{t("Passo 1: Crie uma Música", "Step 1: Create a song", "Paso 1: Crea una canción")}</h4>
            <p className="text-base text-gray-700 leading-relaxed mb-6 font-medium">
              {t("O primeiro passo é colocar o seu material no app. Ao adicionar uma nova música, preencha o básico: Título e Artista.", "Add a song and enter its title and artist.", "Añade una canción e indica título y artista.")} <strong className="text-black font-black">{t("Dica de ouro:", "Tip:", "Consejo:")}</strong> {t("não esqueça de colocar a", "enter the approximate", "indica la")} <strong className="text-black font-black">{t("Duração", "duration", "duración")}</strong> {t("aproximada da música! É ela que ajuda o aplicativo a calcular a velocidade em que a tela vai rolar para você.", "to help calculate scrolling speed.", "aproximada para calcular la velocidad de desplazamiento.")} <br/><br/>
              {t("Depois, é só colar a sua letra (ou digitar) na caixa de texto e salvar. Faça isso com quantas músicas quiser criar.", "Type or paste the lyrics and save. Repeat for each song.", "Escribe o pega la letra y guarda. Repite con cada canción.")} <em>{t("(No plano Free, você pode adicionar até 10 letras para testar).", "(Free includes up to 10 lyrics.)", "(Free incluye hasta 10 letras).")}</em>
            </p>
            <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
              <img src="/screenshots/2.jpg" alt={t("Criando uma música", "Create a song", "Crear canción")} className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
            </div>
          </div>

          {/* PASSO 2 */}
          <div>
            <h4 className="font-black text-xl uppercase mb-3 text-black">{t("Passo 2: Crie um Repertório (Setlist)", "Step 2: Build a setlist", "Paso 2: Crea un repertorio")}</h4>
            <p className="text-base text-gray-700 leading-relaxed mb-6 font-medium">
              {t("Crie um repertório, dê nome ao evento e adicione músicas da biblioteca. Arraste para ordenar. No Free, você pode ter um repertório próprio por vez, além dos recebidos. Exclua o atual para criar outro ou assine Pro para manter vários.", "Name your setlist, add songs and drag to reorder. Free allows one setlist of your own plus invites. Delete it to create another or get Pro to keep several.", "Nombra tu repertorio, añade canciones y arrastra para ordenar. Free permite uno propio más invitaciones. Elimínalo para crear otro o usa Pro para conservar varios.")}
            </p>
            <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
              <img src="/screenshots/3.jpg" alt={t("Montando um Setlist", "Build a setlist", "Crear repertorio")} className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
            </div>
          </div>

          {/* PASSO 3 */}
          <div>
            <h4 className="font-black text-xl uppercase mb-3 text-black">{t("Passo 3: O Modo Performance (A Magia Acontece)", "Step 3: Performance mode", "Paso 3: Modo escenario")}</h4>
            <p className="text-base text-gray-700 leading-relaxed mb-6 font-medium">
              {t("É aqui que o CANTA.PRO brilha. Ao abrir seu repertório e entrar no Modo Performance, a tela se transforma em um teleprompter de alto contraste focado na sua leitura. Você tem total controle:", "Open the setlist in performance mode for a high-contrast teleprompter.", "Abre el repertorio en modo escenario para ver el teleprónter de alto contraste.")}
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-6 font-medium">
              <li>{t("Use os botões para dar Play, pular para a próxima música ou voltar.", "Use Play, Next and Previous to navigate.", "Usa Play, Siguiente y Anterior para navegar.")}</li>
              <li>{t("No menu superior, você pode abrir a lista do repertório rapidamente para pular para uma faixa específica.", "Open the top menu to jump to a song.", "Abre el menú superior para saltar a una canción.")}</li>
              <li>{t("No menu de configurações, você ajusta a", "In Settings, adjust the", "En Ajustes, cambia la")} <strong className="text-black font-black">{t("velocidade da rolagem", "scroll speed", "velocidad de desplazamiento")}</strong>{t(", o", "and", "y el")} <strong className="text-black font-black">{t("tamanho da fonte", "font size", "tamaño de letra")}</strong> {t("(para ler de longe) e pode ativar opções como comentários e Auto-play.", "and enable notes or autoplay.", "y activa notas o avance automático.")}</li>
            </ul>
            <div className="w-full bg-gray-100 border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <div className="bg-black px-4 py-2 border-b-4 border-black flex gap-2 items-center"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-black"></div><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-black"></div></div>
              <img src="/screenshots/4.jpg" alt={t("Modo Performance", "Performance mode", "Modo escenario")} className="w-full h-auto object-cover min-h-[200px] bg-zinc-200" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
