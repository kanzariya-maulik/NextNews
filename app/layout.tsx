import type { Metadata, Viewport } from "next";
import "./globals.css";
import Script from "next/script";

export const viewport: Viewport = {
  themeColor: 'black',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://news-ochre-six.vercel.app'),
  title: {
    default: "Pulse - Real-time News Feed",
    template: "%s | Pulse"
  },
  description: "Stay connected with the pulse of the world. Real-time news updates in a beautiful Twitter-style interface.",
  keywords: ["News", "Real-time", "Breaking News", "World News", "Pulse", "Twitter-style", "News Feed"],
  authors: [{ name: "Maulik Kanzariya" }],
  creator: "Maulik Kanzariya",
  publisher: "Pulse News",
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
    locale: 'en_US',
    url: 'https://news-ochre-six.vercel.app',
    title: 'Pulse - Real-time News Feed',
    description: 'Stay connected with the pulse of the world. Real-time news updates in a beautiful interface.',
    siteName: 'Pulse',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Pulse News Feed',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pulse - Real-time News Feed',
    description: 'Stay connected with the pulse of the world',
    creator: '@pulse',
  },
  category: 'news',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="google-adsense-account" content="ca-pub-7500822934700671" />
      </head>
      <body className="bg-black text-white scrollbar-hide">
        <Script
          id="adsense-script"
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7500822934700671"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        {children}
      </body>
    </html>
  );
}
