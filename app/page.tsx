import Link from 'next/link';
import { SERVICES } from '@/lib/config';

export default function Home() {
  return (
    <div className="container">
      <h1>Accounting Services</h1>
      <p>Choose a service to get started:</p>
      <ul style={{ listStyle: 'none', marginLeft: 0 }}>
        {Object.values(SERVICES).map((service) => (
          <li key={service.slug} style={{ marginBottom: '1rem' }}>
            <Link href={`/${service.slug}`} style={{ fontSize: '1.125rem' }}>
              {service.displayName}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

