import type { Metadata, Viewport } from "next";
import { Archivo, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { company } from "@/data/company";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F6F4EF",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(company.websiteUrl),
  title: {
    default: `${company.name} — Precision Toilet Seat Cover Manufacturing`,
    template: `%s | ${company.name}`,
  },
  description:
    "International B2B toilet seat cover manufacturing, soft-close seats, heavy-duty commercial seating, and private-label OEM sanitaryware solutions.",
  keywords: [
    "toilet seat cover manufacturer",
    "OEM toilet seat manufacturing",
    "private label sanitaryware",
    "soft close toilet seat wholesale",
    "heavy duty commercial toilet seat",
    "B2B bathroom products exporter",
  ],
  openGraph: {
    type: "website",
    siteName: company.name,
    title: `${company.name} — Engineered for Everyday Comfort`,
    description:
      "Premium B2B toilet seat cover manufacturing, interactive 3D showcase, OEM customization, and global wholesale supply.",
    images: [{ url: "/images/product-premium.jpg", width: 1200, height: 900 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.name} — Toilet Seat Cover Manufacturing`,
    description:
      "Precision, comfort, and quality in B2B toilet seat cover & OEM manufacturing.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.legalName,
    url: company.websiteUrl,
    email: company.email,
    telephone: company.phone,
    description: company.shortDescription,
    logo: `${company.websiteUrl}/images/glint-innovation-logo.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      addressLocality: company.address.city,
      addressRegion: company.address.region,
      postalCode: company.address.postalCode,
      addressCountry: "IN",
    },
  };

  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} ${ibmMono.variable}`}
    >
      <body className="min-h-screen bg-[#F6F4EF] text-[#171717] antialiased selection:bg-[#E76F36] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <SmoothScroll>
          <Navbar />
          <main className="relative">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
