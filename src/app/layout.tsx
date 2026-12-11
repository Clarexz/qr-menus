import type { Metadata, Viewport } from "next";
import { Saira_Stencil_One, Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const stencil = Saira_Stencil_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-condensed",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Soldier Wings Reynosa · Menú",
  description:
    "Menú digital de Soldier Wings Reynosa: alitas, boneless, costillas, hamburguesas y cerveza. Plaza H100 y Plaza Aeropuerto.",
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0E100C",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${stencil.variable} ${barlow.variable} ${barlowCondensed.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
