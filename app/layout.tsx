import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kisan Decision AI — Voice-First Post-Harvest Intelligence for Bharat',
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
      <body className="min-h-screen antialiased bg-[#fdfcf7] text-slate-800 selection:bg-emerald-200">
        {children}
      </body>
    </html>
  );
}
