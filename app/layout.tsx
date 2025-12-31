import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const generalSans = localFont({
  src: [
    {
      path: './fonts/GeneralSans-Regular.woff',
      weight: '400',
      style: 'normal'
    },
    {
      path: './fonts/GeneralSans-Medium.woff',
      weight: '500',
      style: 'normal'
    },
    {
      path: './fonts/GeneralSans-Semibold.woff',
      weight: '600',
      style: 'normal'
    },
    {
      path: './fonts/GeneralSans-Bold.woff',
      weight: '700',
      style: 'normal'
    }
  ],
  variable: '--font-general-sans',
  display: 'swap',
  preload: true
});

export const metadata: Metadata = {
  title: 'Feeble - iMessage Automation for Teams and AI Workflows',
  description:
    '  Coup lets you, your team, or AI workflows send iMessages directly from your phone number, running securely on your Mac or Mac Mini.',
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${generalSans.className} antialiased`}>{children}</body>
    </html>
  );
}
