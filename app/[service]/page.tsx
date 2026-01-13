import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SERVICES, STATE, STATE_DISPLAY, ServiceSlug } from '@/lib/config';
import { SERVICE_CONTENT } from '@/lib/serviceContent';
import PriceEstimator from '@/components/PriceEstimator';
import LeadForm from '@/components/LeadForm';
import HomeLink from '@/components/HomeLink';

interface PageProps {
  params: {
    service: string;
  };
}

export async function generateMetadata({ params }: PageProps) {
  const service = params.service as ServiceSlug;
  
  if (!SERVICES[service]) {
    return {};
  }

  const serviceName = SERVICES[service].displayName;

  return {
    title: `${serviceName} Services | Cost & Free Quote`,
    description: `Professional ${serviceName.toLowerCase()} services. ${SERVICE_CONTENT[service].costRange} per month. Get a free quote and cost estimate.`,
  };
}

export default function ServicePage({ params }: PageProps) {
  const service = params.service as ServiceSlug;

  if (!SERVICES[service]) {
    notFound();
  }

  const serviceInfo = SERVICES[service];
  const content = SERVICE_CONTENT[service];

  return (
    <div className="container">
      <HomeLink />
      <h1>{serviceInfo.displayName} Services</h1>

      <div className="section">
        <p>{content.description}</p>
      </div>

      <div className="section">
        <h2>How much does it cost?</h2>
        <p>Typical costs range from <strong>{content.costRange}</strong> per month, depending on your specific needs.</p>
        <p>Factors that affect pricing include:</p>
        <ul>
          {content.costFactors.map((factor, index) => (
            <li key={index}>{factor}</li>
          ))}
        </ul>
      </div>

      <div className="section">
        <h2>Who needs this service?</h2>
        <ul>
          {content.whoNeeds.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="section">
        <PriceEstimator service={service} />
      </div>

      <div className="section">
        <Link href={`/${service}/${STATE}`}>
          View {serviceInfo.displayName} services in {STATE_DISPLAY}
        </Link>
      </div>

      <div className="section">
        <LeadForm service={service} />
      </div>
    </div>
  );
}

