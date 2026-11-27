import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kisan Decision AI — Voice-First Agricultural Selling Intelligence',
  description:
    'An agent-driven, zero-complexity decision support platform helping small and marginal farmers decide when, where, and how to sell by voice.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hi">
      <body className="min-h-screen antialiased bg-[#FAF9F4] text-[#172338] selection:bg-[#299B62]/20 selection:text-[#0C3D2B]">
        {children}
      </body>
    </html>
  );
}
