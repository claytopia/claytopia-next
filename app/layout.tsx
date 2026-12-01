import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Header } from './components/Header';
import { Footer } from './components/Footer';

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Claytopia - Keramik Werkraum",
  description: "Keramik-Werkraum, Keramik-Atelier in Rösrath. Clay Club, Brennservice, Workshops und Events.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${playfairDisplay.variable} ${montserrat.variable}`}>
      <body className="font-sans bg-background text-foreground antialiased">
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
        {process.env.NEXT_PUBLIC_UMAMI_URL && process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID && (
          <>
            {/* Besuche im Admin-Bereich nicht zählen (auch bei Navigation innerhalb der Seite) */}
            <Script id="umami-before-send" strategy="beforeInteractive">
              {`window.umamiBeforeSend = function (type, payload) {
  var path = location.pathname;
  try { if (payload && payload.url) path = new URL(payload.url, location.origin).pathname; } catch (e) {}
  var isAdmin = function (p) { return p === "/admin" || p.indexOf("/admin/") === 0; };
  return isAdmin(path) || isAdmin(location.pathname) ? false : payload;
};`}
            </Script>
            <Script
            defer
            src={`${process.env.NEXT_PUBLIC_UMAMI_URL}/script.js`}
            data-before-send="umamiBeforeSend"
            data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
            data-domains="claytopia.de,www.claytopia.de"
            strategy="afterInteractive"
            />
          </>
        )}
      </body>
    </html>
  );
}
