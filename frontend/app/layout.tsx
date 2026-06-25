import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollProgressBar from '@/components/ui/ScrollProgressBar';
import PageLoader from '@/components/ui/PageLoader';
import FloatingBookButton from '@/components/ui/FloatingBookButton';
import ScrollToTop from '@/components/ui/ScrollToTop';
import ClientProviders from '@/components/providers/ClientProviders';
import {
  SITE_URL,
  SITE_NAME,
  SEO_KEYWORDS,
  GEO_META,
  DOCTOR_OG_IMAGE,
  DOCTOR_ALT,
  pageAlternates,
} from '@/lib/seo';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      'Dr. Abdullah Al Masud | Head of Department, Oral & Maxillofacial Surgery | Dhaka Dental College',
    template: '%s | Dr. Abdullah Al Masud',
  },
  description:
    'Dr. Abdullah Al Masud - Head of Department, Oral & Maxillofacial Surgery at Dhaka Dental College & Hospital. BDS, FCPS specialist in jaw surgery, oral cancer, dental implants, cleft lip & palate, TMJ surgery. Chamber at Dental & Maxillofacial Surgery Center, Zigatola, Dhaka. Appointment: +8801711236437',
  keywords: SEO_KEYWORDS,
  authors: [{ name: 'Dr. Abdullah Al Masud', url: SITE_URL }],
  creator: 'Dr. Abdullah Al Masud',
  publisher: 'Dr. Abdullah Al Masud',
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
    type: 'profile',
    locale: 'en_US',
    alternateLocale: 'bn_BD',
    url: SITE_URL,
    siteName: SITE_NAME,
    title:
      'Dr. Abdullah Al Masud | HOD Oral & Maxillofacial Surgery | Dhaka Dental College',
    description:
      'Head of Department, Oral & Maxillofacial Surgery at Dhaka Dental College & Hospital. Specialist in jaw surgery, oral cancer, dental implants & facial reconstruction. Book appointment: +8801711236437',
    images: [
      {
        url: DOCTOR_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: DOCTOR_ALT,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dr. Abdullah Al Masud | Oral & Maxillofacial Surgeon Bangladesh',
    description:
      'HOD Oral & Maxillofacial Surgery, Dhaka Dental College. Specialist in jaw surgery, oral cancer & facial reconstruction.',
    images: [DOCTOR_OG_IMAGE],
  },
  verification: {
    google: 'add-your-google-search-console-verification-code-here',
  },
  alternates: pageAlternates(),
  category: 'healthcare',
  other: GEO_META,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans`}>
        <PageLoader />
        <ScrollProgressBar />
        <Navbar />
        <ClientProviders>
          <main id="main-content">{children}</main>
        </ClientProviders>
        <Footer />
        <FloatingBookButton />
        <ScrollToTop />
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: '#ffffff',
              color: '#111827',
              border: '1px solid #e5e7eb',
            },
            success: {
              iconTheme: { primary: '#0d9e8a', secondary: '#fff' },
            },
          }}
        />
      </body>
    </html>
  );
}
