import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Accounting Services | Cost & Free Quote',
  description: 'Get professional accounting services. Compare costs and get a free quote.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

