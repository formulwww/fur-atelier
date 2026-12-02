import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Меховое ателье | Ремонт и реставрация меховых изделий в Москве",
  description:
    "Профессиональный ремонт, реставрация и чистка меховых изделий. Кантемировская ул., 29, Москва. Звоните: +7 (925) 225-22-10",
  keywords: [
    "меховое ателье Москва",
    "ремонт меховых изделий",
    "реставрация шубы",
    "чистка шубы Москва",
    "ремонт меха",
    "Кантемировская ателье",
  ],
  openGraph: {
    title: "Меховое ателье — Ремонт и реставрация",
    description: "Профессиональный ремонт меховых изделий в Москве",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={`${inter.variable} ${montserrat.variable}`}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
