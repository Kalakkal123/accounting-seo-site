import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link href="/" className="nav-logo">
          My Accountant Directory
        </Link>
        <div className="nav-links">
          <Link href="/get-a-quote" className="nav-link">Get a Quote</Link>
          <Link href="/get-a-quote" className="nav-link">Get a Price</Link>
        </div>
      </div>
    </nav>
  );
}

