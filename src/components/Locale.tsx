"use client";
import {createContext,useState,useEffect,useContext} from "react";
type Lang="pt"|"en"|"es";
const Context=createContext<{lang:Lang;change:(l:Lang)=>void}>({lang:"pt",change:()=>{}});
export function Locale({children}:{children:React.ReactNode}){
 const [lang,set]=useState<Lang>("pt");
 function change(l:Lang){
   set(l);
   if(l!==document.documentElement.lang.slice(0,2)) document.title=({pt:"Canta.Pro | Letras e repertórios",en:"Canta.Pro | Lyrics and setlists",es:"Canta.Pro | Letras y repertorios"})[l];
   if(new URLSearchParams(location.search).has("lang")){const url=new URL(location.href);url.searchParams.set("lang",l);history.replaceState(history.state,"",url)}
   document.documentElement.lang=l==="pt"?"pt-BR":l;
   try{localStorage.setItem("canta-lang",l)}catch{}
 }
 useEffect(()=>{
   let l=new URLSearchParams(location.search).get("lang");
   try{l ||= localStorage.getItem("canta-lang")}catch{}
   l ||= navigator.language.slice(0,2);
   change(l==="en"||l==="es"?l:"pt")
 },[]);
 return <Context.Provider value={{lang,change}}>{children}</Context.Provider>
}
export function useCopy(){
 const {lang,change}=useContext(Context);
 const t=(pt:string,en:string,es:string)=>lang==="pt"?pt:lang==="en"?en:es;
 return {lang,change,t,app:"https://app.canta.pro/?lang="+lang}
}
export function Languages(){
 const {lang,change,t}=useCopy()
 return <select aria-label={t("Idioma","Language","Idioma")} value={lang} onChange={e=>change(e.target.value as Lang)}>
 <option value="pt">PT</option><option value="es">ES</option><option value="en">EN</option></select>
}
