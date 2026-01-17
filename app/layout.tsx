import type { Metadata } from 'next';
import './globals.css';
import Navigation from '@/components/Navigation';

export const metadata: Metadata = {
  title: 'My Accountant Directory | Find Professional Accounting Services',
  description: 'Connect with qualified accountants, CPAs, and tax professionals across the United States. Get expert help with tax preparation, bookkeeping, and financial planning.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        {children}
      </body>
    </html>
  );
}

