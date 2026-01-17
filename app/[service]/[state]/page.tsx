import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SERVICES, STATE, STATE_DISPLAY, ServiceSlug } from '@/lib/config';
import { SERVICE_CONTENT } from '@/lib/serviceContent';
import { CITIES, citySlugToDisplay } from '@/lib/cities';
import PriceEstimator from '@/components/PriceEstimator';
import LeadForm from '@/components/LeadForm';
import HomeLink from '@/components/HomeLink';

interface PageProps {
  params: Promise<{
    service: string;
    state: string;
  }>;
}

function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export async function generateMetadata({ params }: PageProps) {
  const { service: serviceParam, state } = await params;
  const service = serviceParam as ServiceSlug;
  
  if (!SERVICES[service]) {
    return {};
  }

  const serviceName = SERVICES[service].displayName;
  const stateDisplay = capitalizeFirst(state);

  return {
    title: `${serviceName} in ${stateDisplay} – Costs, Services & Free Quote`,
    description: `${serviceName} services in ${stateDisplay}. ${SERVICE_CONTENT[service].costRange} per month. Get a free quote and cost estimate for ${stateDisplay}.`,
  };
}

export default async function StatePage({ params }: PageProps) {
  const { service: serviceParam, state } = await params;
  const service = serviceParam as ServiceSlug;

  if (!SERVICES[service]) {
    notFound();
  }

  const serviceInfo = SERVICES[service];
  const content = SERVICE_CONTENT[service];
  const stateDisplay = capitalizeFirst(state);

  return (
    <div className="container">
      <HomeLink />
      
      <div className="service-hero">
        <h1>{serviceInfo.displayName} in {stateDisplay}</h1>
        <p className="service-hero-description">
          Costs, Services & Free Quote
        </p>
      </div>

      <div className="section">
        <div className="card">
          <p>{content.description}</p>
          <p>In {stateDisplay}, businesses require reliable {serviceInfo.displayName.toLowerCase()} services to maintain compliance and optimize their financial operations.</p>
        </div>
      </div>

      <div className="section">
        <div className="card">
          <h2>Cost factors in {stateDisplay}</h2>
          <p>Several factors influence the cost of {serviceInfo.displayName.toLowerCase()} services in {stateDisplay}:</p>
          <ul>
            {content.costFactors.map((factor, index) => (
              <li key={index}>{factor}</li>
            ))}
          </ul>
          <p>State-specific regulations and local market conditions in {stateDisplay} may also affect pricing.</p>
        </div>
      </div>

      <div className="section">
        <PriceEstimator service={service} state={stateDisplay} />
      </div>

      <div className="section">
        <div className="card">
          <h2>Major Cities in {stateDisplay}</h2>
          <p>Find {serviceInfo.displayName.toLowerCase()} services in cities throughout {stateDisplay}:</p>
          <div className="cities-grid">
            {CITIES.map((citySlug) => {
              const cityDisplay = citySlugToDisplay(citySlug);
              return (
                <Link
                  key={citySlug}
                  href={`/${service}/${state}/${citySlug}`}
                  className="city-link"
                >
                  {cityDisplay}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="section">
        <div className="card card-cta">
          <Link href={`/${service}`} className="btn btn-secondary">
            ← Back to {serviceInfo.displayName} Services
          </Link>
        </div>
      </div>

      <div className="section">
        <div className="card">
          <LeadForm service={service} state={stateDisplay} compact={true} />
        </div>
      </div>
    </div>
  );
}

