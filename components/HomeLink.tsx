import Link from 'next/link';

export default function HomeLink() {
  return (
    <div style={{ marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid #374151' }}>
      <Link href="/" style={{ fontSize: '0.9375rem', fontWeight: '500' }}>
        ← Home
      </Link>
    </div>
  );
}

