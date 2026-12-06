import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingContact } from "@/components/FloatingContact";
import { getCategories, getSiteSettings } from "@/lib/repositories";
import { buildOrganizationSchema, getSiteUrl } from "@/lib/seo";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = getSiteSettings();
  const baseUrl = getSiteUrl();
  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: settings.defaultSeoTitle,
      template: "%s | NAM PHÁT",
    },
    description: settings.defaultSeoDescription,
    openGraph: {
      type: "website",
      locale: "vi_VN",
      siteName: settings.companyName,
      title: settings.defaultSeoTitle,
      description: settings.defaultSeoDescription,
      images: [
        {
          url: settings.heroBannerImage || "/images/banners/hero-factory-1.jpg",
          width: 1200,
          height: 630,
          alt: settings.companyName,
        },
      ],
    },
    alternates: {
      canonical: baseUrl,
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = getSiteSettings();
  const categories = getCategories();
  const orgSchema = buildOrganizationSchema(settings);

  return (
    <html lang="vi" className={beVietnamPro.variable}>
      <body className="min-h-screen flex flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <StoreProvider>
          <SiteHeader settings={settings} categories={categories} />
          <main className="flex-1">{children}</main>
          <SiteFooter settings={settings} categories={categories} />
          <FloatingContact hotline={settings.hotlinePrimary} zaloPhone={settings.zaloPhone} />
        </StoreProvider>
      </body>
    </html>
  );
}
