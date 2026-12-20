"use client";
import {useCopy} from "./Locale";
export default function Footer(){
 const {t}=useCopy()
 return <footer className="endbar"><a href="/"><img src="/CantaProLogo_branco.svg" width="155" alt="Canta.Pro"/></a>
 <a href="/parceiros">Parceiros</a>
 <a href="/termos">{t("Termos de uso","Terms of use","Términos de uso")}</a>
 <a href="/contato">{t("Fale com a gente","Get in touch","Contacto")}</a>
 <a href="https://www.instagram.com/canta.pro.app">Instagram ↗</a>
 <a href="https://ojo-studio.com">© OJO STUDIO</a></footer>
}
