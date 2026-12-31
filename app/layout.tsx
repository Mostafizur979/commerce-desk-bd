import type { Metadata } from "next";
import { Anek_Bangla, Anek_Latin } from "next/font/google";
import "./globals.css";

const latin = Anek_Latin({ variable: "--font-latin", subsets: ["latin"], axes: ["wdth"] });
const bangla = Anek_Bangla({ variable: "--font-bn", subsets: ["bengali"], preload: false });

const title = "Commerce Desk BD: ERP, POS and online store in one system";
const description =
  "Run your counter, stock, courier cash, accounts and online store from one desk. Five storefront templates, themes you can change yourself, and an admin panel in English, Bangla, Hindi and Arabic.";

export const metadata: Metadata = { title, description, openGraph: { title, description, siteName: "Commerce Desk BD", type: "website" } };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${latin.variable} ${bangla.variable}`}>
      <body>{children}</body>
    </html>
  );
}
