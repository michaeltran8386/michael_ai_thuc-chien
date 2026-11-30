import type { Metadata } from 'next';
import './globals.css';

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
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
