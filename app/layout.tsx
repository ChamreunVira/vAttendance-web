import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const inter = localFont({
  src: [
    { path: '../public/fonts/inter-regular.otf', weight: '400', style: 'normal' },
    { path: '../public/fonts/inter-medium.otf', weight: '500', style: 'normal' },
    { path: '../public/fonts/inter-semibold.otf', weight: '600', style: 'normal' },
    { path: '../public/fonts/inter-bold.otf', weight: '700', style: 'normal' },
  ],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'vAttendance Management',
  description: "A clear, connected workspace for managing your team's attendance.",
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
