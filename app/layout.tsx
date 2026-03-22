import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const barabara = localFont({
  src: "../Fonts/BARABARA-FINAL/BARABARA-final.otf",
  variable: "--font-barabara",
  display: "swap",
});

const barlowCondensed = localFont({
  src: [
    {
      path: "../Fonts/Barlow_Condensed/BarlowCondensed-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../Fonts/Barlow_Condensed/BarlowCondensed-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../Fonts/Barlow_Condensed/BarlowCondensed-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../Fonts/Barlow_Condensed/BarlowCondensed-Black.ttf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../Fonts/Barlow_Condensed/BarlowCondensed-ExtraBoldItalic.ttf",
      weight: "800",
      style: "italic",
    },
  ],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const caveat = localFont({
  src: "../Fonts/Caveat/static/Caveat-Bold.ttf",
  variable: "--font-caveat",
  display: "swap",
  preload: false,
});

const lavaPro = localFont({
  src: [
    {
      path: "../Fonts/lava pro grunge/LavaPro-Heavy.ttf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../Fonts/lava pro grunge/LavaPro-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-lava-pro",
  display: "swap",
  preload: false,
});

const lostInSouth = localFont({
  src: "../Fonts/lost-in-south/LostInSouth-4BM29.otf",
  variable: "--font-lost-in-south",
  display: "swap",
  preload: false,
});

const wcManoNegra = localFont({
  src: "../Fonts/wc mano negra/WCManoNegraBoldBta.ttf",
  variable: "--font-wc-mano-negra",
  display: "swap",
});

const zuume = localFont({
  src: [
    {
      path: "../Fonts/zuume/Zuume SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../Fonts/zuume/Zuume Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../Fonts/zuume/Zuume Black.ttf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../Fonts/zuume/Zuume ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-zuume",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Clutch Series",
  description: "Competitive esports tournaments and community platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barabara.variable} ${barlowCondensed.variable} ${caveat.variable} ${lavaPro.variable} ${lostInSouth.variable} ${wcManoNegra.variable} ${zuume.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
