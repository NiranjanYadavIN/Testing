import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { getHreflangAlternates, BASE_URL } from "../i18n/config";
import "../index.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: "Free Online Tools for Developers & Creators | RevaTools Kit",
  description: "Use free online tools to format code, convert data, edit images, work with PDFs, create text and social assets, and calculate everyday values.",
  icons: {
    icon: "/favicon.svg",
  },
  alternates: {
    canonical: BASE_URL,
    languages: getHreflangAlternates("/"),
  },
  openGraph: {
    title: "Free Online Tools for Developers & Creators | RevaTools Kit",
    description: "Format code, convert data, edit images, work with PDFs, create text and social assets, and calculate everyday values with RevaTools Kit.",
    url: BASE_URL,
    siteName: "RevaTools Kit",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Online Tools | RevaTools Kit",
    description: "Free tools for code, data, images, PDFs, text, social content and everyday calculations.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <head>
        {/* Google tag (gtag.js) - Loaded asynchronously when main thread is idle */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', 'G-KTBV5TPLF8', {
                send_page_view: true
              });

              // Defer external analytics script to keep First Contentful Paint ultra-fast
              function loadGtagScript() {
                var script = document.createElement('script');
                script.async = true;
                script.src = 'https://www.googletagmanager.com/gtag/js?id=G-KTBV5TPLF8';
                document.head.appendChild(script);
              }
              if ('requestIdleCallback' in window) {
                requestIdleCallback(loadGtagScript);
              } else {
                window.addEventListener('load', loadGtagScript);
              }
            `,
          }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}

