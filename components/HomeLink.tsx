import Link from 'next/link';

export default function HomeLink() {
  return (
    <div className="home-link-container">
      <Link href="/" className="home-link">
        ← Home
      </Link>
    </div>
  );
}

