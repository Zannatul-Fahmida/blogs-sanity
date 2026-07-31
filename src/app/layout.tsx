import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { sanityFetch } from '@/lib/sanity/fetch';
import { siteSettingsQuery } from '@/lib/sanity/queries';
import type { SiteSettings } from '@/types/sanity.types';
import { generateOrganizationJsonLd } from '@/lib/seo/jsonLd';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  const siteSettings = await sanityFetch<SiteSettings | null>({
    query: siteSettingsQuery,
    tags: ['siteSettings'],
    revalidate: 3600,
  });

  const title = siteSettings?.siteTitle || 'Modern Blog Platform | Built with Next.js 16 & Sanity CMS';
  const description =
    siteSettings?.description ||
    'A production-ready, SEO-optimized, accessible blog application built with Next.js 16 App Router, React 19, Tailwind CSS 4, and Sanity CMS.';

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${siteSettings?.siteTitle || 'Modern Blog Platform'}`,
    },
    description,
    keywords: ['Next.js 16', 'React 19', 'Sanity CMS', 'Tailwind CSS 4', 'TypeScript', 'Blog', 'Software Engineering'],
    authors: [{ name: 'Blog Editorial Team' }],
    creator: 'Blog Platform',
    publisher: siteSettings?.siteTitle || 'Modern Blog Platform',
    alternates: {
      canonical: '/',
      types: {
        'application/rss+xml': `${siteUrl}/rss.xml`,
      },
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: siteUrl,
      siteName: siteSettings?.siteTitle || 'Modern Blog Platform',
      title,
      description,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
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
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const siteSettings = await sanityFetch<SiteSettings | null>({
    query: siteSettingsQuery,
    tags: ['siteSettings'],
    revalidate: 3600,
  });

  const orgJsonLd = generateOrganizationJsonLd(siteSettings, siteUrl);

  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 selection:bg-emerald-500 selection:text-white transition-colors duration-200"
      >
        <ThemeProvider>
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
