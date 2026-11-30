import type { Metadata } from 'next';
import { Be_Vietnam_Pro } from 'next/font/google';
import { MotionProvider } from '@/components/MotionProvider';
import './globals.css';

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ADLC Core Team — Hồ sơ năng lực & Đội ngũ',
  description:
    'Website giới thiệu tổng quan team và hồ sơ chi tiết 4 thành viên (PM, BA, FE, BE).',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${beVietnamPro.className} min-h-screen bg-white text-zinc-950 antialiased selection:bg-orange-100 selection:text-orange-950`}
      >
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
