import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SERVICES, STATE, STATE_DISPLAY, ServiceSlug } from '@/lib/config';
import { SERVICE_CONTENT } from '@/lib/serviceContent';
import PriceEstimator from '@/components/PriceEstimator';
import LeadForm from '@/components/LeadForm';
import HomeLink from '@/components/HomeLink';

interface PageProps {
  params: Promise<{
    service: string;
  }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { service: serviceParam } = await params;
  const service = serviceParam as ServiceSlug;
  
  if (!SERVICES[service]) {
    return {};
  }

  const serviceName = SERVICES[service].displayName;

  return {
    title: `${serviceName} Services | Cost & Free Quote`,
    description: `Professional ${serviceName.toLowerCase()} services. ${SERVICE_CONTENT[service].costRange} per month. Get a free quote and cost estimate.`,
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { service: serviceParam } = await params;
  const service = serviceParam as ServiceSlug;

  if (!SERVICES[service]) {
    notFound();
  }

  const serviceInfo = SERVICES[service];
  const content = SERVICE_CONTENT[service];

  return (
    <div className="container">
      <HomeLink />
      
      <div className="service-hero">
        <h1>{serviceInfo.displayName} Services</h1>
        <p className="service-hero-description">{content.description}</p>
      </div>

      <div className="section">
        <div className="card">
          <h2>How much does it cost?</h2>
          <p>Typical costs range from <strong className="cost-highlight">{content.costRange}</strong> per month, depending on your specific needs.</p>
          <p>Factors that affect pricing include:</p>
          <ul>
            {content.costFactors.map((factor, index) => (
              <li key={index}>{factor}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="section">
        <div className="card">
          <h2>Who needs this service?</h2>
          <ul>
            {content.whoNeeds.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="section">
        <PriceEstimator service={service} />
      </div>

      <div className="section">
        <div className="card card-cta">
          <Link href={`/${service}/${STATE}`} className="btn btn-primary">
            View {serviceInfo.displayName} services in {STATE_DISPLAY} →
          </Link>
        </div>
      </div>

      <div className="section">
        <div className="card">
          <LeadForm service={service} compact={true} />
        </div>
      </div>
    </div>
  );
}

