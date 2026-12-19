import {useCopy} from "@/components/Locale";
export function usePlans(){
 const {t}=useCopy();
 const all=t("PDF, timecode, notas, colaboração e modo offline","PDF, timing, notes, collaboration and offline mode","PDF, tiempos, notas, colaboración y modo sin conexión");
 return [
 ["Free",t("Grátis","Free","Gratis"),t("Até 10 letras na biblioteca","Up to 10 lyrics in your library","Hasta 10 letras en la biblioteca"),
 t("5 downloads online por conta, sem renovação","5 lifetime online downloads per account","5 descargas por cuenta, sin renovación"),
 t("1 repertório próprio compartilhável, além dos convites recebidos","1 shareable setlist of your own, plus invitations","1 repertorio propio para compartir, más invitaciones"),all],
 ["Pro","R$ 5,99",t("Letras e downloads ilimitados","Unlimited lyrics and downloads","Letras y descargas ilimitadas"),
 t("Crie e compartilhe quantos repertórios quiser","Create and share unlimited setlists","Crea y comparte repertorios ilimitados"),all,
 t("Renovação mensal. Cancele quando quiser.","Monthly renewal. Cancel anytime.","Renovación mensual. Cancela cuando quieras.")]
 ];
}
