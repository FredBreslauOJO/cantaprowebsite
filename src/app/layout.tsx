import "./globals.css";
import "./stage.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {Locale} from "@/components/Locale";

export const viewport={themeColor:"#ffda32"};
export const metadata={
 metadataBase:new URL("https://www.canta.pro"),
 title:"CANTA.PRO | Letras, repertórios e teleprompter para bandas",
 description:"Baixe letras, monte o repertório e compartilhe com a banda. Comece grátis com até 10 letras e um repertório.",
 openGraph:{siteName:"CANTA.PRO",images:["/og-image.jpg"]},
 icons:{icon:"/_favicon.svg"}
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="pt-BR"><body style={{paddingTop:"var(--mast)"}}>
 <Locale><Header/><main className="min-h-screen">{children}</main><Footer/></Locale>
 </body></html>
}
