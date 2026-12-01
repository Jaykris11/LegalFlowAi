import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store/store-provider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Sterling & Associates Family Law | LegalFlow AI",
    template: "%s | Sterling & Associates Family Law",
  },
  description:
    "Compassionate, experienced family law representation. Sterling & Associates Family Law — divorce, custody, support, and property division. Powered by LegalFlow AI.",
  keywords: [
    "family law",
    "divorce attorney",
    "child custody",
    "child support",
    "spousal support",
    "property division",
    "Sterling & Associates",
  ],
  openGraph: {
    title: "Sterling & Associates Family Law",
    description:
      "Compassionate, experienced family law representation. Powered by LegalFlow AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}