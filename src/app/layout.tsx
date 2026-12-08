import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { contact, siteUrl } from "@/content/site";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const title = "MS360 — Odoo ERP Implementation & Custom Software";
const description =
  "MS360 plans, implements and extends Odoo ERP — and builds the custom software your processes need around it.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  // One canonical address, so Google doesn't split ranking between www and the bare domain.
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "MS360",
    title,
    description,
    images: [{ url: "/ms360-logo.png", alt: "MS360" }],
  },
};

// Tells Google who the business is (name, logo, contact) for the search result and knowledge panel.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MS360",
  url: siteUrl,
  logo: `${siteUrl}/ms360-logo.png`,
  description,
  email: contact.email,
  telephone: contact.phone,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-theme is set by the inline script before React hydrates, hence suppressHydrationWarning.
    <html lang="en" className={`${geistSans.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="min-w-[320px] font-sans">{children}</body>
    </html>
  );
}
