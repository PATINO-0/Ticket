import "./globals.css";
import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-montserrat"
});

export const metadata: Metadata = {
  title: "Boarding Pass",
  description: "Replica exacta de un pase de abordar"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body
        className={`${inter.variable} ${montserrat.variable} font-ui antialiased min-h-dvh bg-[linear-gradient(180deg,#E3912D_0%,#CF7D18_100%)]`}
      >
        {children}
      </body>
    </html>
  );
}
