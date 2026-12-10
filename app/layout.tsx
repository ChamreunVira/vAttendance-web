import type { Metadata } from 'next';

import './globals.css';
import { Geist } from 'next/font/google';
const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: 'vAttendance Management',
  description: "A clear, connected workspace for managing your team's attendance.",
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
