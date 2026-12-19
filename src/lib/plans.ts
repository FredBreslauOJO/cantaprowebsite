import {useState,useEffect} from 'react';
import {useCopy} from "@/components/Locale";
export function usePlans(){
 const {t,lang}=useCopy();
 const {price}=useOffer('https://app.canta.pro/api/offer',lang);
 const all=t("PDF, timecode, notas, colaboração e modo offline","PDF, timing, notes, collaboration and offline mode","PDF, tiempos, notas, colaboración y modo sin conexión");
 return [
 ["Free",t("Grátis","Free","Gratis"),t("Até 10 letras na biblioteca","Up to 10 lyrics in your library","Hasta 10 letras en la biblioteca"),
 t("5 downloads online por conta, sem renovação","5 lifetime online downloads per account","5 descargas por cuenta, sin renovación"),
 t("1 repertório próprio compartilhável, além dos convites recebidos","1 shareable setlist of your own, plus invitations","1 repertorio propio para compartir, más invitaciones"),all],
 ["Pro",price,t("Letras e downloads ilimitados","Unlimited lyrics and downloads","Letras y descargas ilimitadas"),
 t("Crie e compartilhe quantos repertórios quiser","Create and share unlimited setlists","Crea y comparte repertorios ilimitados"),all,
 t('Quando disponível, escolha sua moeda no checkout. O valor convertido pode variar com o câmbio.', 'Choose your currency at checkout where available. The converted amount may vary with exchange rates.', 'Elige tu moneda al pagar cuando esté disponible. El importe convertido puede variar con el tipo de cambio.'),
 t("Renovação mensal. Cancele quando quiser.","Monthly renewal. Cancel anytime.","Renovación mensual. Cancela cuando quieras.")]
 ];
}

export function useOffer(url:string,lang:string){
 const [cents,setCents]=useState<number|null>(null);
 const [retry,setRetry]=useState(0);
 useEffect(()=>{
   if(!url)return;
   const controller=new AbortController();
   const timer=setTimeout(()=>{controller.abort();setCents(0)},10000);
   fetch(url,{cache:'no-store',signal:controller.signal}).then(r=>r.json()).then(data=>{
     if(!controller.signal.aborted)setCents([599,1199].includes(data.cents)?data.cents:0);
   }).catch(()=>{if(!controller.signal.aborted)setCents(0)}).finally(()=>clearTimeout(timer));
   return ()=>{clearTimeout(timer);controller.abort()};
 },[url,retry]);
 const price=cents?new Intl.NumberFormat(lang==='pt'?'pt-BR':lang==='es'?'es-ES':'en-US',{style:'currency',currency:'BRL',currencyDisplay:lang==='pt'?'symbol':'code'}).format(cents/100):cents===0?(lang==='pt'?'R$ 5,99 ou R$ 11,99':lang==='es'?'5,99 o 11,99 BRL':'BRL 5.99 or 11.99'):'…';
 return {cents,price,reload:()=>{setCents(null);setRetry(n=>n+1)}};
}
