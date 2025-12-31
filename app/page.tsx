import { NewsGrid } from "@/components/NewsGrid";

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsMediaOrganization',
    name: 'Gujarati Daily News',
    url: 'https://news-ochre-six.vercel.app',
    logo: {
      '@type': 'ImageObject',
      url: 'https://news-ochre-six.vercel.app/og-image.png', // Ideally should point to a real logo
      width: 112,
      height: 112
    },
    sameAs: [
      'https://twitter.com/gujaratidaily',
      'https://facebook.com/gujaratidaily'
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NewsGrid />
    </>
  );
}
