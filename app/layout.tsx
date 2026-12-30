import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500'], variable: '--serif' });
const sans = Manrope({ subsets: ['latin'], variable: '--sans' });
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Aashray Life | Companionship for your parents', template: '%s | Aashray Life' },
  description: 'Thoughtful companionship and family support for elderly parents.',
  openGraph: { siteName: 'Aashray Life', type: 'website', locale: 'en_IN' }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN" className={`${serif.variable} ${sans.variable}`}><body><a href="#main" className="skip">Skip to content</a><Header /><main id="main">{children}</main><Footer /></body></html>;
}
