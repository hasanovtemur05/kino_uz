import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CustomThemeProvider from "@/src/providers/CustomTheme";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  metadataBase: new URL("https://kinobank.uz"),
  title: {
    default: "Kino Bank – Barcha kinolar va seriallarni online tomosha qilish",
    template: "%s | Kino Bank",
  },
  description:
    "Kino Bank – O'zbek, Rus va Ingliz tillarida kinolar va seriallarni online HD sifatda tomosha qiling. Tarjima kinolar, yangi kinolar, jangari, drama, komediya va boshqa janrlar bir joyda.",

  keywords: [
    "kino bank",
    "kinobank",
    "online kino",
    "uzbek kino",
    "russian movies online",
    "english movies online",
    "tarjima kinolar",
    "hd kinolar",
    "yangi kinolar 2026",
    "seriallar online",
    "jangari kino",
    "drama kino",
    "komediya kino",
    "kino uz",
    "movie streaming site",
    "watch movies online free",
  ],

  applicationName: "Kino Bank",
  generator: "Kino Bank",
  referrer: "origin-when-cross-origin",
  category: "entertainment",

  alternates: {
    canonical: "https://kinobank.uz",
    languages: {
      "uz-UZ": "/uz",
      "ru-RU": "/ru",
      "en-US": "/en",
    },
  },

  openGraph: {
    title: "Kino Bank – Online kinolar va seriallar",
    description:
      "HD sifatda kinolar va seriallarni bepul tomosha qiling. O'zbek, Rus va Ingliz tillarida.",
    url: "https://kinobank.uz",
    siteName: "Kino Bank",
    locale: "uz_UZ",
    type: "website",
    images: [
      {
        url: "https://kinobank.uz/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Kino Bank - Online kino platforma",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Kino Bank – Online kinolar",
    description:
      "Eng yangi kinolar va seriallarni HD sifatda tomosha qiling.",
    images: ["https://kinobank.uz/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  verification: {
    google: "GOOGLE_VERIFICATION_CODE",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >

        <CustomThemeProvider>

          {children}


        </CustomThemeProvider>

      </body>
    </html>
  );
}
