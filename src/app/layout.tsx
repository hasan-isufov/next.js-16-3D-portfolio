import ClientEnhancements from "@/components/client-enhancements";
import Footer from "@/components/footer/footer";
import Header from "@/components/header/header";
import Particles from "@/components/Particles";
import Preloader from "@/components/preloader";
import RemoteCursors from "@/components/realtime/remote-cursors";
import { StructuredData } from "@/components/structured-data";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import SocketContextProvider from "@/contexts/socketio";
import { config } from "@/data/config";
import { SiteSettingsProvider } from "@/contexts/site-settings";
import { getSiteSettings } from "@/sanity/lib/data";
import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Archivo_Black } from "next/font/google";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const siteUrl = settings.siteUrl || "https://hasanisufov.co.uk";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: settings.title,
      template: `%s | ${settings.title}`,
    },
    description: settings.longDescription,
    keywords: settings.keywords,
    authors: [{ name: settings.author, url: siteUrl }],
    creator: settings.author,
    publisher: settings.author,

    openGraph: {
      type: "website",
      locale: "en_GB",
      url: siteUrl,
      siteName: settings.title,
      title: settings.title,
      description: settings.shortDescription,
      images: [
        {
          url: config.ogImg,
          width: 1200,
          height: 630,
          alt: `${settings.author} Portfolio`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: settings.title,
      description: settings.shortDescription,
      images: [config.ogImg],
      creator: "@hasanisufov",
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    alternates: {
      canonical: siteUrl,
    },
  };
}

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: true,
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteSettings = await getSiteSettings();

  return (
    <html lang="en" className={archivoBlack.className} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://cdn.sanity.io" crossOrigin="" />
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
        <StructuredData />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <SiteSettingsProvider value={siteSettings}>
            <Particles
              className="fixed inset-0 -z-10 animate-fade-in"
              quantity={36}
            />
            <Preloader>
              <SocketContextProvider>
                <RemoteCursors />
                <TooltipProvider>
                  <Header />
                  {children}
                  <Footer author={siteSettings.author} />
                </TooltipProvider>
              </SocketContextProvider>
              <Toaster />
              <ClientEnhancements />
            </Preloader>
          </SiteSettingsProvider>
        </ThemeProvider>
        <GoogleAnalytics gaId="G-7HSCGSPV56" />
      </body>
    </html>
  );
}
