import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Gujarati } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { BottomNav } from "@/components/BottomNav";
import { ThemeProvider } from "@/components/ThemeProvider";
import { cn } from "@/lib/utils";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const gujarati = Noto_Sans_Gujarati({ 
  subsets: ["gujarati"], 
  variable: "--font-gujarati",
  weight: ["400", "500", "600", "700"] 
});

export const viewport: Viewport = {
  themeColor: 'black',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://news-ochre-six.vercel.app'), // Using the aliased URL from deployment
  title: {
    default: "Gujarati Daily News | તાજા સમાચાર | Top Stories",
    template: "%s | Gujarati Daily News"
  },
  description: "Stay updated with the latest news in Gujarati, English, and Hindi. Breaking news, politics, sports, business, and entertainment from top sources.",
  keywords: ["Gujarati News", "Gujarati Samachar", "Latest News", "India News", "Gujarat Politics", "સમાચાર", "ગુજરાતી", "Breaking News Gujarat"],
  authors: [{ name: "Maulik Kanzariya" }],
  creator: "Maulik Kanzariya",
  publisher: "Gujarati Daily News",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'gu_IN',
    url: 'https://news-ochre-six.vercel.app',
    title: 'Gujarati Daily News | તાજા સમાચાર',
    description: 'Read the latest news in Gujarati, Hindi and English. Your trusted source for real-time updates.',
    siteName: 'Gujarati Daily News',
    images: [
      {
        url: '/og-image.png', // We typically need to generate this, but defining it is good practice
        width: 1200,
        height: 630,
        alt: 'Gujarati Daily News',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gujarati Daily News',
    description: 'Latest Gujarati News and Updates',
    creator: '@gujaratidaily',
  },
  category: 'news',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="gu" suppressHydrationWarning>
      <head>
        <meta name="google-adsense-account" content="ca-pub-7500822934700671" />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7500822934700671"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className={cn(
        "min-h-screen bg-background font-sans antialiased",
        inter.variable,
        gujarati.variable
      )}>
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
          <Navbar />
          <main className="flex-1 pb-16 md:pb-0">
            {children}
          </main>
          <BottomNav />
        </ThemeProvider>
      </body>
    </html>
  );
}
