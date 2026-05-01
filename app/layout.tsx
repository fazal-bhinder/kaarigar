import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { LenisProvider } from '@/lib/useLenis';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  style: ['normal', 'italic'],
  variable: '--font-playfair-display',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant-garamond',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'KAARĪGAR — Indian Carpet Heritage',
  description:
    'Handwoven luxury carpets from India. Six centuries of Mughal artistry, Persian technique, and Indian soul — knotted into every fiber by master weavers.',
  openGraph: {
    title: 'KAARĪGAR — Indian Carpet Heritage',
    description: 'Handwoven luxury carpets from India. Six centuries of heritage in every knot.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#8B1A1A',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${cormorant.variable}`}>
      <head>
        <link rel="preload" as="video" href="/videos/opening_scene.mp4" />
      </head>
      <body className="bg-obsidian text-ivory overflow-x-hidden">
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
