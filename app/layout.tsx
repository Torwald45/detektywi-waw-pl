import type { Metadata } from "next";
import { Bebas_Neue, Geist } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  weight: "400",
  subsets: ["latin", "latin-ext"],
});

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Prywatny detektyw Warszawa - 783 064 940 | Licencjonowane biuro detektywistyczne",
  description: "Prywatny detektyw Warszawa. Licencjonowane biuro detektywistyczne. Dyskretne sprawdzenie, obserwacja, niewierność, sprawy rodzinne i firmowe. Zadzwoń: 783 064 940.",
  alternates: {
    canonical: "https://detektywi.waw.pl",
  },
  openGraph: {
    title: "Prywatny detektyw Warszawa - 783 064 940",
    description: "Licencjonowane biuro detektywistyczne. Dyskretne sprawdzenie, obserwacja, niewierność, sprawy rodzinne i firmowe.",
    url: "https://detektywi.waw.pl",
    siteName: "Prywatny detektyw Warszawa",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://detektywi.waw.pl/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prywatny detektyw Warszawa - 783 064 940",
    description: "Licencjonowane biuro detektywistyczne w Warszawie.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      className={`${bebasNeue.variable} ${geist.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
