import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const inter = Inter({ subsets: ["latin"], weight: ["400", "700", "900"] });

// Configuração visual da barra do navegador em dispositivos móveis
export const viewport: Viewport = {
  themeColor: '#000000',
};

// Configuração completa de SEO e Redes Sociais
export const metadata: Metadata = {
  metadataBase: new URL('https://www.canta.pro'),
  title: 'CANTA.PRO | Descomplique seu Show e Foque na Performance',
  description: 'O app que tira o problema do caminho. Baixe letras, organize seu repertório, compartilhe com a banda e use nosso teleprompter profissional no palco.',
  keywords: [
    'teleprompter profissional', 
    'organizar repertório musical', 
    'baixar letras de música online', 
    'compartilhar setlist com a banda', 
    'editar letras e cifras', 
    'teleprompter para cantores e músicos',
    'gestão de setlist'
  ],
  openGraph: {
    title: 'CANTA.PRO | O Teleprompter Definitivo para Músicos',
    description: 'Descomplique seu show. Organize suas letras, crie repertórios e sincronize sua banda com a melhor ferramenta de palco.',
    url: 'https://www.canta.pro',
    siteName: 'CANTA.PRO',
    images: [
      {
        url: '/og-image.jpg', // Caminho relativo habilitado pelo metadataBase
        width: 1200,
        height: 630,
        alt: 'CANTA.PRO - Aplicativo para Músicos',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CANTA.PRO | O Fim da Dúvida na Hora de Cantar',
    description: 'Baixe letras, organize seu setlist e sincronize a banda inteira no palco.',
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${inter.className} bg-white text-black pt-24`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}