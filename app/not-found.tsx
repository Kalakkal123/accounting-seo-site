import Link from 'next/link';
import HomeLink from '@/components/HomeLink';

export default function NotFound() {
  return (
    <div className="container" style={{ textAlign: 'center' }}>
      <div style={{ textAlign: 'left', marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid #e2e8f0' }}>
        <HomeLink />
      </div>
      <h1>404 - Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link href="/" className="btn" style={{ marginTop: '1rem' }}>
        Go Home
      </Link>
    </div>
  );
}

