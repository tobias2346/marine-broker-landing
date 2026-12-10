import { Inter } from 'next/font/google'
import "./globals.css";
import { Footer, NavBar } from "@/app";
import { Toaster } from "sonner";
import { WppCircle } from '@/components';

const SITE_URL = "https://www.marinebroker.com.ar";
const SITE_NAME = "Marine Broker";
const DESCRIPTION =
  "Marine Broker: expertos en seguros marítimos e industriales. Protegemos grandes riesgos con soluciones a medida y asesoramiento especializado en Argentina.";

export const metadata = {
  // Base para que todas las URLs relativas (imágenes OG, canonical) sean absolutas
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Marine Broker | Seguros marítimos e industriales en Mar del Plata",
    template: "%s | Marine Broker",
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "seguros marítimos",
    "broker de seguros",
    "productor asesor de seguros",
    "seguros de cascos",
    "seguro de embarcaciones",
    "protección e indemnización P&I",
    "seguro de transporte de mercaderías",
    "responsabilidad civil",
    "ART",
    "seguros industriales",
    "seguros Mar del Plata",
    "seguros Argentina",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "insurance",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Marine Broker | Seguros marítimos e industriales",
    description: DESCRIPTION,
    images: [
      {
        url: "/backGrounds/puertoB.jpeg",
        width: 800,
        height: 533,
        alt: "Puerto marítimo – Marine Broker, seguros marítimos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marine Broker | Seguros marítimos e industriales",
    description: DESCRIPTION,
    images: ["/backGrounds/puertoB.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    telephone: false, // evita que iOS convierta números en links con estilos propios
  },
  // Genera <meta name="google" content="notranslate" />
  other: {
    google: "notranslate",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

// Datos estructurados (Schema.org) para que Google entienda que es una agencia de seguros local
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "InsuranceAgency",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/marineBroker/logo.png`,
  image: `${SITE_URL}/backGrounds/puertoB.jpeg`,
  description: DESCRIPTION,
  email: "administracion@marinebroker.com.ar",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Leandro N. Alem 3463",
    addressLocality: "Mar del Plata",
    addressRegion: "Buenos Aires",
    postalCode: "B7600",
    addressCountry: "AR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -38.0256242,
    longitude: -57.5370313,
  },
  hasMap:
    "https://www.google.com/maps/dir//Leandro+N.+Alem+3463,+B7600+Mar+del+Plata,+Provincia+de+Buenos+Aires/@-38.0256242,-57.5370313,17z/",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
  ],
  areaServed: {
    "@type": "Country",
    name: "Argentina",
  },
  knowsAbout: [
    "Seguros marítimos",
    "Seguros de cascos",
    "Protección e indemnización (P&I)",
    "Seguros de transporte",
    "Responsabilidad civil",
    "Aseguradoras de riesgos del trabajo (ART)",
    "Seguros industriales",
  ],
};

const inter = Inter({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  display: 'swap',
})

export default function RootLayout({ children }) {
  return (
    <html lang="es" translate="no" className="notranslate">
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Toaster richColors position="bottom-center" />
        <div className="fixed right-5 bottom-5 z-40">
          <WppCircle />
        </div>
        <NavBar />
        <main className="flex flex-col items-center">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
