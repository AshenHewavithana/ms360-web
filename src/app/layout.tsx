import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MS360 — Odoo ERP Implementation & Custom Software",
  description:
    "MS360 plans, implements and extends Odoo ERP — and builds the custom software your processes need around it.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-theme is set by the inline script before React hydrates, hence suppressHydrationWarning.
    <html lang="en" className={`${geistSans.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-w-[320px] font-sans">{children}</body>
    </html>
  );
}
