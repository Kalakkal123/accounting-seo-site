import Link from 'next/link';
import { SERVICES } from '@/lib/config';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Find Professional Accounting Services
          </h1>
          <p className="hero-subtitle">
            Connect with qualified accountants, CPAs, and tax professionals across the United States. 
            Get expert help with tax preparation, bookkeeping, and financial planning.
          </p>
          <div className="hero-cta">
            <Link href="/get-a-quote" className="btn btn-primary">
              Get a Quote
            </Link>
            <Link href="#services" className="btn btn-secondary">
              View Services
            </Link>
          </div>
        </div>
        <div className="hero-decoration"></div>
      </div>

      {/* Services Section */}
      <div className="container" id="services">
        <div className="services-header">
          <h2>Our Accounting Services</h2>
          <p>Choose from a range of professional accounting services tailored to your needs</p>
        </div>

        <div className="services-grid">
          {Object.values(SERVICES).map((service) => (
            <Link 
              key={service.slug} 
              href={`/${service.slug}`}
              className="service-card"
            >
              <div className="service-icon">
                {service.slug === 'accountant' && '📊'}
                {service.slug === 'tax-accountant' && '📋'}
                {service.slug === 'cpa' && '🎓'}
                {service.slug === 'bookkeeper' && '📖'}
              </div>
              <h3>{service.displayName}</h3>
              <p>
                {service.slug === 'accountant' && 'Professional accounting services for individuals and businesses'}
                {service.slug === 'tax-accountant' && 'Expert tax preparation and planning services'}
                {service.slug === 'cpa' && 'Certified Public Accountant services and consulting'}
                {service.slug === 'bookkeeper' && 'Daily financial record keeping and reconciliation'}
              </p>
              <span className="service-link">Get a price →</span>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <Link href="/get-a-quote" className="action-card">
            <div className="action-icon">💰</div>
            <h3>Get a Price</h3>
            <p>Get instant pricing estimates for your accounting needs</p>
          </Link>
          <Link href="/get-a-quote" className="action-card">
            <div className="action-icon">📝</div>
            <h3>Get a Quote</h3>
            <p>Receive a personalized quote from qualified professionals</p>
          </Link>
        </div>
      </div>
    </>
  );
}
