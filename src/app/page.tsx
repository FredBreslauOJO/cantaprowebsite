"use client";
import {useEffect,useRef,useState} from "react";
import {ArrowRight,ArrowLeft,ArrowUpRight,Search,Download,Music2,Share2,Check,Plus,Play,SlidersHorizontal,Library,Signal,BatteryFull,Wifi} from "lucide-react";
import {usePlans} from '@/lib/plans';
import {useCopy} from "@/components/Locale";

const tracks=["Sleepwalkers","Afterglow","Neon Radio","Slow Burn","Satellite"];
function Phone({step}:{step:number}){
 const {t}=useCopy();
 const Icon=[Download,Library,Share2][step];
 return <div className="art" aria-hidden="true">
 <div className="record"><div>CP<br/>✶</div></div>
 <div className="phone">
 <div className="glass">
 <div className="status">9:41<i/><Signal/><Wifi/><BatteryFull/></div>
 <div className="phonehead"><img src="/CantaProLogo.svg" alt="" width="112"/><SlidersHorizontal/></div>
 <div className="screen" key={step}>
 <h3>{[t("Buscar letras","Find lyrics","Buscar letras"),t("Biblioteca","Library","Biblioteca"),t("Repertório","Setlist","Repertorio")][step]}</h3>
 {step===0?<><div className="finder"><Search/>Sleepwalkers</div>
 <div className="sleeve"><div>HEAD OF CAESAR</div><strong>SLEEP<br/>WALKERS</strong></div>
 <strong>Sleepwalkers</strong><small>Head of Caesar</small>
 <div className="action"><Download/>{t("Baixar letra","Get lyrics","Descargar letra")}</div></>:
 <>{step===2?<div className="event">LIVE SESSION <Play fill="black"/></div>:<div className="finder"><Search/>{t("Música ou artista","Song or artist","Canción o artista")}</div>}
 {tracks.slice(0,step===2?3:5).map((name,i)=><div key={name} className="song"><i>{step===1?<Music2/>:"0"+(i+1)}</i>{name}<span>•••</span></div>)}
 <div className="action">{step===2?<><Share2/>{t("Convidar banda","Invite band","Invitar banda")}</>:<><Plus/>{t("Nova música","New song","Nueva canción")}</>}</div></>}
 </div><div className="homebar"/></div></div>
 <div className="burst"><Icon strokeWidth={2.6}/></div>
 <svg className="marks" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round"><path d="M41 71 6 61M57 50 30 13M78 41 84 7"/></svg>
 </div>
}
function Demo(){
 const {t,app}=useCopy();
 const slides=[
 [t("Baixe a","Get the","Descarga la"),t("letra.","lyrics.","letra."),t("Procure pelo título ou artista. Salve a letra e, quando disponível, leve também a versão sincronizada.","Search by title or artist. Save the lyrics, complete with timing when available.","Busca por título o artista. Guarda la letra con los tiempos sincronizados cuando estén disponibles."),"Free + Pro"],
 [t("Monte seu","Build your","Arma tu"),t("show.","setlist.","show."),t("Guarde suas músicas na biblioteca. Arraste para mudar a ordem e abra o teleprompter na hora de tocar.","Keep your songs in one library. Drag to reorder your set, then open the teleprompter when it’s showtime.","Guarda tus canciones en la biblioteca. Arrástralas para ordenar el show y abre el teleprónter al tocar."),"Free + Pro"],
 [t("Chame a","Invite the","Invita a la"),t("banda.","band.","banda."),t("Mudou a abertura? Envie um link no grupo. Todos veem a nova ordem e podem editar.","New opener? Drop a link in the group chat. Everyone can see and edit the new order.","¿Cambio de apertura? Envía un enlace al grupo. Todos ven el orden y pueden editarlo juntos."),"Free + Pro"]
 ];
 const ref=useRef<HTMLElement>(null);
 const [step,set]=useState(0);
 useEffect(()=>{
  const el=ref.current!;
  let frame=0;
  function update(){
   frame=0;
   const range=el.offsetHeight-el.firstElementChild!.getBoundingClientRect().height;
   const y=el.firstElementChild!.getBoundingClientRect().top-el.getBoundingClientRect().top;
   const p=Math.min(1,Math.max(0,y/Math.max(1,range)));
   el.style.setProperty("--progress",String(p));
   set(Math.min(2,Math.floor(3*p)));
  }
  function queue(){if(!frame)frame=requestAnimationFrame(update)}
  update();window.addEventListener("scroll",queue,{passive:true});window.addEventListener("resize",queue);
  return ()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",queue);window.removeEventListener("resize",queue)}
 },[]);
 function go(i:number){
  const el=ref.current!;
  const pin=el.firstElementChild!;
  window.scrollTo({top:scrollY+el.getBoundingClientRect().top-parseFloat(getComputedStyle(pin).top)+(el.offsetHeight-pin.getBoundingClientRect().height)*[0,.5,.94][i],behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})
 }
 const [title,word,body,plans]=slides[step];
 return <section id="features" ref={ref} className="demo" data-step={step}>
 <div className="pin"><div className="stage">
 <div className="pitch">
 <div className="eyebrow"><span/> {t("Teleprompter para músicos","Teleprompter for musicians","Teleprónter para músicos")}</div>
 <div key={step} className="verse" aria-live="polite">
 <h1>{title}<br/><em>{word}<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M2 16Q100 -3 298 9Q175 8 35 19" fill="currentColor"/></svg></em></h1>
 <p>{body}</p><small>{plans}</small></div>
 <a href={app} className="go">{t("Começar grátis","Start free","Empezar gratis")} <ArrowUpRight/></a>
 </div>
 <Phone step={step}/>
 <div className="transport">
 <button disabled={!step} onClick={()=>go(step-1)} aria-label={t("Anterior","Previous","Anterior")}><ArrowLeft/></button>
 <b>0{step+1} / 03</b>
 <button disabled={step===2} onClick={()=>go(step+1)} aria-label={t("Próximo","Next","Siguiente")}><ArrowRight/></button>
 <div className="wave">{Array.from({length:75},(_,i)=><i key={i} style={{height:(16+Math.abs(Math.sin(i*2.4)*Math.cos(i*.28))*84)+"%",opacity:i<25*(step+1)?1:.23}}/>)}</div>
 <a href="#pricing">{t("Ver planos","See plans","Ver planes")} ↓</a>
 </div></div></div></section>
}
export default function Home(){
 const {app,t}=useCopy();
 const tiers=usePlans();
 const faq=[
 [t("O app baixa áudio?","Does the app download audio?","¿La app descarga audio?"),t("O app baixa letras. No Free são 5 downloads por conta, sem renovação. Digitar, colar e consultar prévias não gasta créditos.","The app downloads lyrics. Free includes 5 lifetime downloads per account. Typing, pasting and previews don’t use credits.","La app descarga letras. Free incluye 5 descargas por cuenta sin renovación. Escribir, pegar y ver fragmentos no consume créditos.")],
 [t("A banda toda precisa pagar?","Does the whole band need to pay?","¿Tiene que pagar toda la banda?"),t("Não. Todos podem compartilhar e editar. Cada conta Free pode criar um repertório e receber convites à parte. Exclua o próprio para criar outro.","No. Everyone can share and edit. Free includes one setlist of your own, plus invitations. Delete your own setlist to create another.","No. Todos pueden compartir y editar. Free permite un repertorio propio más invitaciones. Elimina el tuyo para crear otro.")],
 [t("E se o palco ficar sem sinal?","What if the venue has no signal?","¿Y si no hay señal?"),t("Prepare o repertório com internet no aparelho do show. Teste em modo avião antes de subir ao palco.","Prepare your set online on the device you’ll use. Test in airplane mode before the show.","Prepara el repertorio con conexión en el dispositivo del show. Pruébalo en modo avión antes de subir al escenario.")],
 [t("Como instalo?","How do I install it?","¿Cómo se instala?"),t("Abra o app no navegador e escolha Adicionar à tela de início. No iPhone, a opção fica em Compartilhar no Safari.","Open the app in your browser and choose Add to Home Screen. On iPhone, use Share in Safari.","Abre la app en el navegador y elige Añadir a pantalla de inicio. En iPhone, usa Compartir en Safari.")]
 ];
 return <><Demo/><div className="gig">
 <section className="live"><div><h2>{t("Olho no público.","Eyes on the crowd.","Mira al público.")}<br/><em>{t("Letra na tela.","Lyrics on screen.","Letra en pantalla.")}</em></h2>
 <p>{t("Ajuste o tamanho da letra e a velocidade da rolagem. Com um pedal Bluetooth compatível, passe de música sem tirar a mão do instrumento.","Set your font size and scroll speed. Use a compatible Bluetooth pedal to switch songs hands-free.","Ajusta el tamaño y la velocidad del texto. Cambia de canción sin soltar el instrumento con un pedal Bluetooth compatible.")}</p>
 <a href="/tutorial">{t("Ver tutorial","See tutorial","Ver tutorial")} ↗</a></div></section>
 <section id="pricing"><h2>{t("Escolha seu plano.","Pick your plan.","Elige tu plan.")}</h2>
 <div className="tiers">{tiers.map(([name,price,...features],i)=><article key={name}>
 <h3>{name}</h3><strong>{price}</strong>{i>0&&t("/mês","/month","/mes")}
 <ul>{features.map(f=><li key={f}><Check/>{f}</li>)}</ul>
 <a className="go" href={app}>{i?t("Escolher ","Choose ","Elegir ")+name:t("Começar grátis","Start free","Empezar gratis")}<ArrowUpRight/></a></article>)}</div></section>
 <section id="faq"><h2>FAQ</h2>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
 </div></>
}
