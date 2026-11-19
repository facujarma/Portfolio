import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["200", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Facundo Jarma — Full Stack Developer",
  description:
    "Portfolio de Facundo Jarma, full stack developer y estudiante de UBA, basado en Buenos Aires.",
  openGraph: {
    title: "Facundo Jarma — Full Stack Developer",
    description:
      "Portfolio de Facundo Jarma, full stack developer y estudiante de UBA, basado en Buenos Aires.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${playfair.variable} h-full`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
