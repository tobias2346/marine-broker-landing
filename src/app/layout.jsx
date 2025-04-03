import { Inter } from 'next/font/google'
import "./globals.css";
import { Footer, NavBar } from "@/app";
import { Toaster } from "sonner";
import { WppCircle } from '@/components';

export const metadata = {
  title: "Marine Broker",
  description: "Marine Broker: expertos en seguros marítimos e industriales. Protegemos grandes riesgos con soluciones a medida y asesoramiento especializado en Argentina.",
};

const roboto = Inter({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
})

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <link rel="icon" href="/favicon.ico" sizes="any" />
      <body className={roboto.className} >
        <Toaster richColors position="bottom-center" />
        <div className="fixed right-5 bottom-5 z-40">
          <WppCircle />
        </div>
        <NavBar />
        <div className="flex flex-col items-center ">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
