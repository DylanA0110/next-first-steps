import type { Metadata } from 'next';
import { Montserrat_Alternates, Geist_Mono } from 'next/font/google';
import './globals.css';

const montserrat = Montserrat_Alternates({
  variable: '--font-montserrat',
  subsets: ['latin'],
  weight: ['400', '700'], // agrega los pesos que necesites
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Dylan Araica Home Page',
  description: 'Generated with love by vercel',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${montserrat.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
