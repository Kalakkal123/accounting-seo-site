import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SERVICES, ServiceSlug } from '@/lib/config';
import { SERVICE_CONTENT } from '@/lib/serviceContent';
import PriceEstimator from '@/components/PriceEstimator';
import LeadForm from '@/components/LeadForm';
import HomeLink from '@/components/HomeLink';

interface PageProps {
  params: {
    service: string;
    state: string;
    city: string;
  };
}

function capitalizeFirst(str: string): string {
  return str.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
  ).join(' ');
}

export async function generateMetadata({ params }: PageProps) {
  const service = params.service as ServiceSlug;
  const state = params.state;
  const city = params.city;
  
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

export default function CityPage({ params }: PageProps) {
  const service = params.service as ServiceSlug;
  const state = params.state;
  const city = params.city;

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
      <h1>{serviceInfo.displayName} in {cityDisplay}, {stateDisplay} – Costs, Services & Free Quote</h1>

      <div className="section">
        <h2>What this service does</h2>
        <p>{content.description}</p>
      </div>

      <div className="section">
        <h2>How much does it cost in {cityDisplay}?</h2>
        <p>In {cityDisplay}, {serviceInfo.displayName.toLowerCase()} services typically range from <strong>{content.costRange}</strong> per month.</p>
        <p>Local factors that may affect pricing in {cityDisplay} include:</p>
        <ul>
          {content.costFactors.map((factor, index) => (
            <li key={index}>{factor}</li>
          ))}
        </ul>
        <p>Market conditions and local business regulations in {cityDisplay} can also influence costs.</p>
      </div>

      <div className="section">
        <h2>When do you need this service?</h2>
        <p>Consider {serviceInfo.displayName.toLowerCase()} services in {cityDisplay} if:</p>
        <ul>
          {content.whoNeeds.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="section">
        <PriceEstimator service={service} state={stateDisplay} city={cityDisplay} />
      </div>

      <div className="section">
        <h2>Get a Quote</h2>
        <LeadForm service={service} state={stateDisplay} city={cityDisplay} />
      </div>

      <div className="section">
        <Link href={`/${service}`} style={{ marginRight: '1rem' }}>
          ← {serviceInfo.displayName} Services
        </Link>
        <Link href={`/${service}/${state}`}>
          ← {serviceInfo.displayName} in {stateDisplay}
        </Link>
      </div>
    </div>
  );
}

