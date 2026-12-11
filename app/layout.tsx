import type { Metadata } from "next";
import { Bodoni_Moda, Space_Grotesk } from "next/font/google";
import Providers from "@/components/Providers";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yousefaliraqi.vercel.app"),
  title: "Yousef Al Iraqi | Research, Engineering & Innovation Portfolio",
  description:
    "Explore Yousef Al Iraqi's academic journey, scientific research, engineering projects, achievements, publications, and experience at Ismailia STEM High School.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Yousef Al Iraqi | Research, Engineering & Innovation Portfolio",
    description:
      "Explore Yousef Al Iraqi's academic journey, scientific research, engineering projects, achievements, publications, and experience at Ismailia STEM High School.",
    url: "https://yousefaliraqi.vercel.app/",
    siteName: "Yousef Al Iraqi — Academic Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Yousef Al Iraqi | Research, Engineering & Innovation Portfolio",
    description:
      "Scientific research, engineering projects, achievements, publications, and the academic journey of an Ismailia STEM High School student.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bodoni.variable} ${grotesk.variable}`}>
      <body>
        <Providers>
          <div aria-hidden className="grain" />
          <div aria-hidden className="vignette" />
          <Cursor />
          <Nav />
          {children}
        </Providers>
      </body>
    </html>
  );
}
