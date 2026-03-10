import { Playfair_Display, Lato } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-lato',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://kamali-beauty-parlour.vercel.app'),
  title: 'Kamali Beauty Parlour & Academy | Thiruthuraipoondi',
  description:
    'Premium beauty services, bridal makeup, hair styling, and professional beauty academy in Thiruthuraipoondi, Tamil Nadu. Book your appointment today!',
  keywords:
    'beauty parlour, bridal makeup, hair salon, beauty academy, Thiruthuraipoondi, Tamil Nadu',
  openGraph: {
    title: 'Kamali Beauty Parlour & Academy',
    description: 'Premium beauty services and professional academy in Thiruthuraipoondi.',
    url: 'https://kamalibeautyparlour.com',
    siteName: 'Kamali Beauty Parlour',
    images: [
      {
        url: '/images/logo.png',
        width: 800,
        height: 600,
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kamali Beauty Parlour & Academy',
    description: 'Premium beauty services and professional academy in Thiruthuraipoondi.',
    images: ['/images/logo.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <head>
        <link rel="icon" href="/favicon.png" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
