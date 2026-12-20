"use client";
import {useState} from "react";
import {Menu,X,ArrowUpRight} from "lucide-react";
import {Languages,useCopy} from "./Locale";
export default function Header(){
 const [open,toggle]=useState(false);
 const {app,t}=useCopy();
 return <header className="mast">
 <a href="/"><img width="164" height="22" src="/CantaProLogo.svg" alt="Canta.Pro"/></a>
 <nav className={open?"expanded":""} onClick={()=>toggle(false)}>
 <a href="/#features">{t("Como funciona","How it works","Cómo funciona")}</a>
 <a href="/#pricing">{t("Planos","Plans","Planes")}</a>
 <a href="/tutorial">Tutorial</a><a href="/#faq">FAQ</a>
 <a href="/parceiros">{t("Parceiros","Partners","Socios")}</a>
 <a href="/contato">{t("Contato","Contact","Contacto")}</a>
 </nav>
 <Languages/><a className="go" href={app}>{t("Abrir app","Open app","Abrir app")} <ArrowUpRight size={18}/></a>
 <button aria-label="Menu" aria-expanded={open} onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button></header>
}
