import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { SitePreferencesProvider } from "@/components/site-preferences";
import { getLocale } from "@/lib/server-locale";
import { messages } from "@/lib/messages";
import { authorName, siteUrl } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { title, description } = messages[locale].metadata;
  return {
    title,
    description,
    metadataBase: new URL(siteUrl),
    alternates: { canonical: "/" },
    authors: [{ name: authorName, url: siteUrl }],
    creator: authorName,
    // The preview image comes from app/opengraph-image.tsx.
    openGraph: { type: "website", siteName: "JLRV.dev", title, description, url: "/" },
    twitter: { card: "summary_large_image", title, description },
  };
}

// Light is the initial theme; SitePreferences updates this colour when the theme changes.
export const viewport: Viewport = { themeColor: "#fafafa" };

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  return (
    // Browser extensions may inject attributes such as data-mbtss-nonce here.
    // Keep the exception at the document root; descendants still report mismatches.
    <html lang={locale} className="scroll-smooth" suppressHydrationWarning>
      <body className={`${manrope.variable} ${manrope.className} antialiased`}>
        <SitePreferencesProvider locale={locale}>{children}</SitePreferencesProvider>
      </body>
    </html>
  );
}
