"use client";
import {useCopy} from "@/components/Locale";
import {ArrowRight,Check,Download,FileText,GripVertical,Link2,Mail,MailCheck,Mic2,MonitorDown,MoreVertical,MousePointer2,Music2,Pause,Play,Plus,Printer,Search,Share,Share2,SlidersHorizontal,Timer,Wifi,WifiOff,type LucideIcon} from "lucide-react";
import "./guide.css";

export default function Guide({scene}:{scene:number}){
 const {t}=useCopy();
 const row=(Icon:LucideIcon,label:string,active=false)=><div className={active?"g-row g-action":"g-row"}><Icon size={18} strokeWidth={2.5}/>{label}{active&&<MousePointer2 className="g-pointer" size={29} fill="white"/>}</div>;
 const song="Sleepwalkers", band="Head of Caesar", link="app.canta.pro", save=t("Salvar","Save","Guardar"),show=t("Show de sábado","Saturday show","Show del sábado");
 const set=<>{row(GripVertical,"01   "+song)}{row(GripVertical,"02   Afterglow")}</>;
 const verse=t("Acende a luz","Turn on the lights","Enciende la luz"),next=t("A noite é nossa","Tonight is ours","La noche es nuestra");
 const stage=<div className="g-stage"><small>01 / 02　 •　 00:18</small><strong>{verse}</strong>{next}<div><Pause size={15} fill="white"/><span/><SlidersHorizontal color="#ffce14" size={20}/></div></div>;
 const url=row(Search,link);
 const install=t("Instalar","Install","Instalar");
 const frames=[
 [[t("Monte o repertório","Build your set","Arma tu repertorio"),set],[t("Abra no palco","Open on stage","Abre en el escenario"),stage]],
 [[t("Cadastre seu e-mail","Register by email","Registra tu correo"),<>{row(Mail,"alex@example.com")}{row(Plus,t("Criar conta grátis","Create free account","Crear cuenta gratis"),true)}</>],[t("Abra o e-mail","Open the email","Abre el correo"),<>{row(MailCheck,"CANTA.PRO")}{row(Link2,t("Confirmar e-mail","Confirm email","Confirmar correo"),true)}</>]],
 [[t("Adicione uma música","Add a song","Añade una canción"),<>{row(Plus,t("Nova música","New song","Nueva canción"),true)}{row(Music2,song)}</>],[t("Cole a letra e salve","Paste lyrics and save","Pega la letra y guarda"),<><p>{verse}<br/>{next}</p>{row(Check,save,true)}</>]],
 [[t("Crie o setlist","Create a setlist","Crea un repertorio"),<>{row(Plus,show)}{row(Music2,t("Adicionar músicas","Add songs","Añadir canciones"),true)}</>],[t("Arraste para ordenar","Drag to reorder","Arrastra para ordenar"),<>{row(GripVertical,"01   Afterglow",true)}{row(GripVertical,"02   "+song)}</>]],
 [[t("Inicie o show","Start the show","Inicia el show"),<>{row(Mic2,show)}{row(Play,"Play",true)}</>],[t("Ajuste a velocidade","Adjust the speed","Ajusta la velocidad"),stage]],
 [[t("No seu setlist","In your setlist","En tu repertorio"),<>{row(Mic2,show)}{row(Share2,t("Compartilhar","Share","Compartir"),true)}</>],[t("Cole no grupo da banda","Paste in the band chat","Pega en el chat del grupo"),<><b>{band}</b><div className="g-chat">{show}<br/><u>{link}/…</u><Check size={15}/></div></>]],
 [[t("Abra o setlist","Open your setlist","Abre tu repertorio"),<>{row(Mic2,show)}{row(Printer,"PDF",true)}</>],[t("Confira a ordem","Check the order","Revisa el orden"),<div className="g-sheet"><b>{show}</b><hr/>01　{song}<br/>02　Afterglow<FileText size={22}/></div>]],
 [[t("Busque título e artista","Search title and artist","Busca título y artista"),<>{row(Music2,song)}{row(Search,band,true)}</>],[t("Confira antes de salvar","Preview before saving","Revisa antes de guardar"),<><p>{verse}<br/>{next}</p>{row(Download,save+" · "+t("1 crédito Free","1 Free credit","1 crédito Free"),true)}</>]],
 [[t("Abra com internet","Open while online","Abre con conexión"),<>{row(Wifi,show)}{row(Play,t("Abrir no teleprompter","Open teleprompter","Abrir teleprónter"),true)}</>],[t("Teste sem conexão","Test offline","Prueba sin conexión"),<>{row(WifiOff,"Offline")}<p>{verse}<br/>{next}</p></>]],
 [[t("Marque início e fim","Set start and end","Marca inicio y fin"),<>{row(Timer,"00:18 → 00:24",true)}<p>{verse}</p></>],[t("Adicione uma nota","Add a stage note","Añade una nota"),<div className="g-stage"><small>00:18</small><em>♪　{t("Entra a guitarra","Guitar in","Entra la guitarra")}</em><strong>{verse}</strong></div>]],
 [[t("Cole os acordes","Paste the chords","Pega los acordes"),<p>Am　　G<br/>{verse}<br/>F　　 C<br/>{next}</p>],[t("Leia no palco","Read on stage","Lee en el escenario"),<div className="g-stage"><em>Am　　 G</em><strong>{verse}</strong><em>F　　 C</em>{next}</div>]],
 [["Chrome / Edge",<>{url}{row(MonitorDown,install+" CANTA.PRO",true)}</>],[t("Confirme no navegador","Confirm in browser","Confirma en el navegador"),<>{row(Mic2,"CANTA.PRO")}{row(Check,install,true)}</>]],
 [["Safari",<>{url}{row(Share,t("Compartilhar","Share","Compartir"),true)}</>],[t("Adicione o atalho","Add the shortcut","Añade el acceso directo"),<>{row(Plus,t("Adicionar à Tela de Início","Add to Home Screen","Añadir a pantalla de inicio"))}{row(Plus,t("Adicionar","Add","Añadir"),true)}</>]],
 [["Chrome",<>{url}{row(MoreVertical,t("Menu","Menu","Menú"),true)}</>],[t("Instale o aplicativo","Install the app","Instala la aplicación"),<>{row(Mic2,"CANTA.PRO")}{row(Download,install,true)}</>]]
 ] as const;
 return <figure className="guide"><ol>{frames[scene].map(([title,body],i)=><li key={i}><div className="g-title"><span>0{i+1}</span>{title}</div><div className="g-panel"><div className="g-bar"><i/><i/><i/> CANTA.PRO</div><div className="g-body">{body}</div></div>{!i&&<ArrowRight className="g-next" size={34}/>}</li>)}</ol></figure>
}

