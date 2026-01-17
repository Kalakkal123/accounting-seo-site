import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SERVICES, ServiceSlug } from '@/lib/config';
import { SERVICE_CONTENT } from '@/lib/serviceContent';
import PriceEstimator from '@/components/PriceEstimator';
import LeadForm from '@/components/LeadForm';
import HomeLink from '@/components/HomeLink';

interface PageProps {
  params: Promise<{
    service: string;
    state: string;
    city: string;
  }>;
}

function capitalizeFirst(str: string): string {
  return str.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
  ).join(' ');
}

export async function generateMetadata({ params }: PageProps) {
  const { service: serviceParam, state, city } = await params;
  const service = serviceParam as ServiceSlug;
  
  if (!SERVICES[service]) {
    return {};
  }

  const serviceName = SERVICES[service].displayName;
  const stateDisplay = capitalizeFirst(state);
  const cityDisplay = capitalizeFirst(city);

  return {
    title: `${serviceName} in ${cityDisplay}, ${stateDisplay} | Cost & Free Quote`,
    description: `${serviceName} services in ${cityDisplay}, ${stateDisplay}. Get cost estimates and a free quote for professional ${serviceName.toLowerCase()} services.`,
  };
}

export default async function CityPage({ params }: PageProps) {
  const { service: serviceParam, state, city } = await params;
  const service = serviceParam as ServiceSlug;

  if (!SERVICES[service]) {
    notFound();
  }

  const serviceInfo = SERVICES[service];
  const content = SERVICE_CONTENT[service];
  const stateDisplay = capitalizeFirst(state);
  const cityDisplay = capitalizeFirst(city);

  return (
    <div className="container">
      <HomeLink />
      
      <div className="service-hero">
        <h1>{serviceInfo.displayName} in {cityDisplay}, {stateDisplay}</h1>
        <p className="service-hero-description">
          Costs, Services & Free Quote
        </p>
      </div>

      <div className="section">
        <div className="card">
          <h2>What this service does</h2>
          <p>{content.description}</p>
        </div>
      </div>

      <div className="section">
        <div className="card">
          <h2>How much does it cost in {cityDisplay}?</h2>
          <p>In {cityDisplay}, {serviceInfo.displayName.toLowerCase()} services typically range from <strong className="cost-highlight">{content.costRange}</strong> per month.</p>
          <p>Local factors that may affect pricing in {cityDisplay} include:</p>
          <ul>
            {content.costFactors.map((factor, index) => (
              <li key={index}>{factor}</li>
            ))}
          </ul>
          <p>Market conditions and local business regulations in {cityDisplay} can also influence costs.</p>
        </div>
      </div>

      <div className="section">
        <div className="card">
          <h2>When do you need this service?</h2>
          <p>Consider {serviceInfo.displayName.toLowerCase()} services in {cityDisplay} if:</p>
          <ul>
            {content.whoNeeds.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="section">
        <PriceEstimator service={service} state={stateDisplay} city={cityDisplay} />
      </div>

      <div className="section">
        <div className="card">
          <LeadForm service={service} state={stateDisplay} city={cityDisplay} compact={true} />
        </div>
      </div>

      <div className="section">
        <div className="card card-cta">
          <Link href={`/${service}`} className="btn btn-secondary" style={{ marginRight: '1rem' }}>
            ← {serviceInfo.displayName} Services
          </Link>
          <Link href={`/${service}/${state}`} className="btn btn-secondary">
            ← {serviceInfo.displayName} in {stateDisplay}
          </Link>
        </div>
      </div>
    </div>
  );
}

