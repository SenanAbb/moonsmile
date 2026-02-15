import './globals.css';

import type { Metadata, Viewport } from 'next'
import { Inter, DM_Sans } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })

export const metadata: Metadata = {
  title: 'MoonSmile - Cuidado Bucodental Premium',
  description: 'Descubre MoonSmile: productos de higiene bucodental de alta calidad. Pasta dental, colutorio, gel protector y cepillo dental para una sonrisa radiante.',
  keywords: ['dental', 'higiene bucodental', 'pasta dental', 'colutorio', 'cepillo dental', 'MoonSmile'],
}

export const viewport: Viewport = {
  themeColor: '#1570EF',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
