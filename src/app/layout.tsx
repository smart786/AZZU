import type { Metadata } from "next";
import { Bebas_Neue, Poppins } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "MD. AZZARUDDIN | Cinematographer & Editor",
  description: "Official Portfolio of MD. AZZARUDDIN (TINKU DIGITALS) - Professional Cinematographer, Video Editor, and Drone Operator.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${bebas.variable} ${poppins.variable} font-poppins bg-[#050505] text-white antialiased`}
      >
        <div className="grain-overlay" />
        {children}
      </body>
    </html>
  );
}
