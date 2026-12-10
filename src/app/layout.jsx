import { Inter } from 'next/font/google'
import "./globals.css";
import { Footer, NavBar } from "@/app";
import { Toaster } from "sonner";
import { WppCircle } from '@/components';

export const metadata = {
  title: "Marine Broker",
  description: "Marine Broker: expertos en seguros marítimos e industriales. Protegemos grandes riesgos con soluciones a medida y asesoramiento especializado en Argentina.",
  // Genera <meta name="google" content="notranslate" />
  // Le indica a Chrome / Google Translate que no traduzca la página.
  other: {
    google: "notranslate",
  },
};

const inter = Inter({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
})

export default function RootLayout({ children }) {
  return (
    // lang="es": la página está en español (antes decía "en" y eso disparaba la traducción).
    // translate="no" + className="notranslate": bloquean la traducción automática del navegador.
    <html lang="es" translate="no" className="notranslate">
      <link rel="icon" href="/favicon.ico" sizes="any" />
      <body className={inter.className}>
        <Toaster richColors position="bottom-center" />
        <div className="fixed right-5 bottom-5 z-40">
          <WppCircle />
        </div>
        <NavBar />
        <div className="flex flex-col items-center">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}