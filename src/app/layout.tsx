import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store/store-provider";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display-serif",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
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
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}