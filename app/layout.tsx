import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./cinema.css";
import MotionProvider from "../components/cinema/MotionProvider";

export const metadata: Metadata = {
  title: "Merxso | Next-Generation Enterprise Cloud ERP Platform",
  description:
    "Scale your enterprise with Merxso — the modern, multi-tenant Cloud ERP for Manufacturing, Wholesale, Retail, CRM, Financials, and Automated Workflows. Launching Q1 2027.",
  keywords: [
    "ERP", "Cloud ERP", "Enterprise Resource Planning", "SaaS ERP",
    "Multi-tenant ERP", "Manufacturing ERP", "Inventory Management",
    "Supply Chain ERP", "Financial Accounting", "CRM Software",
  ],
  authors: [{ name: "Merxso Team", url: "https://merxso.com" }],
  creator: "Merxso Software Systems",
  publisher: "Merxso",
  openGraph: {
    title: "Merxso | Next-Generation Enterprise Cloud ERP",
    description:
      "All-in-one Cloud ERP platform designed for modern enterprises. Unify Inventory, Finance, CRM, Purchasing, and Workflow Automations. Launching Q1 2027.",
    url: "https://merxso.com",
    siteName: "Merxso",
    images: [{ url: "https://merxso.com/og-image.png", width: 1200, height: 630, alt: "Merxso Enterprise Platform" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Merxso | Next-Generation Enterprise Cloud ERP",
    description: "Cloud ERP platform unifying Inventory, Finance, CRM, and Workflows for global enterprises. Launching Q1 2027.",
    images: ["https://merxso.com/twitter-card.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  alternates: { canonical: "https://merxso.com" },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#FFFDF7",
};

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://merxso.com/#organization",
      name: "Merxso",
      url: "https://merxso.com",
      logo: "https://merxso.com/logo.png",
      description: "Provider of modern, multi-tenant Cloud Enterprise Resource Planning (ERP) software.",
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://merxso.com/#software",
      name: "Merxso",
      operatingSystem: "Cloud / Web",
      applicationCategory: "BusinessApplication",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" className="h-full antialiased">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema).replace(/</g, '\\u003c') }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
