import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import CookieNotice from "./components/CookieNotice";
import PageViewTracker from "./components/PageViewTracker";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, absoluteUrl } from "./site-config";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-display",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Rota Plena — A estrada começa perto", template: "%s | Rota Plena" },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Sávio Antonio Americano", url: absoluteUrl("/sobre") }],
  creator: "Sávio Antonio Americano",
  publisher: SITE_NAME,
  category: "Viagens",
  keywords: ["car camping", "primeira viagem de camping", "camping Vale do Paraíba", "Serra da Mantiqueira", "Litoral Norte", "viajar depois dos 50", "caravanismo", "motorhome"],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE_NAME,
    title: "Rota Plena — A estrada começa perto",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: [{ url: "/assets/visual/hero-vida-livre-og.jpg", width: 1200, height: 630, alt: "Nascer do sol sobre a Serra da Mantiqueira com carro preparado para acampar e duas cadeiras de frente para o vale" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rota Plena — A estrada começa perto",
    description: SITE_DESCRIPTION,
    images: ["/assets/visual/hero-vida-livre-og.jpg"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/rota-plena-logo-128.webp", type: "image/webp" },
    ],
    shortcut: "/favicon.svg",
    apple: "/rota-plena-logo-320.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${plusJakartaSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": `${SITE_URL}/#organization`,
                  name: SITE_NAME,
                  url: SITE_URL,
                  logo: { "@type": "ImageObject", url: absoluteUrl("/rota-plena-logo.png") },
                  founder: { "@type": "Person", name: "Sávio Antonio Americano" },
                  sameAs: ["https://www.instagram.com/rota_plena"],
                },
                {
                  "@type": "WebSite",
                  "@id": `${SITE_URL}/#website`,
                  url: SITE_URL,
                  name: SITE_NAME,
                  description: SITE_DESCRIPTION,
                  inLanguage: "pt-BR",
                  publisher: { "@id": `${SITE_URL}/#organization` },
                  potentialAction: {
                    "@type": "SearchAction",
                    target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/mapa/?busca={search_term_string}` },
                    "query-input": "required name=search_term_string",
                  },
                },
              ],
            }),
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: "if('serviceWorker' in navigator){navigator.serviceWorker.getRegistrations().then(function(r){r.forEach(function(x){x.unregister()})});if(window.caches){caches.keys().then(function(k){k.forEach(function(n){caches.delete(n)})})}}",
          }}
        />
      </head>
      <body
        className="antialiased"
      >
        {children}
        <PageViewTracker />
        <CookieNotice />
      </body>
    </html>
  );
}
