import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const inter = Inter({ subsets: ["latin"], weight: ["400", "700", "900"] });

export const metadata: Metadata = {
  title: 'CANTA.PRO | O Teleprompter Definitivo para Músicos',
  description: 'O fim da dúvida na hora de cantar. Baixe letras, organize seu setlist, sincronize a banda inteira e use o teleprompter offline no palco.',
  keywords: [
    'teleprompter para músicos', 
    'aplicativo de repertório', 
    'cifras offline no palco', 
    'organizar setlist de banda', 
    'app para cantores', 
    'letras de música no palco'
  ],
  openGraph: {
    title: 'CANTA.PRO | O Teleprompter Definitivo para Músicos',
    description: 'Chega de dar branco no palco. Organize seu repertório e sincronize sua banda com a melhor ferramenta para músicos.',
    url: 'https://www.canta.pro',
    siteName: 'CANTA.PRO',
    images: [
      {
        url: 'https://www.canta.pro/og-image.jpg',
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
    images: ['https://www.canta.pro/og-image.jpg'],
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