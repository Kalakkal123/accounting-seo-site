import Link from 'next/link';
import LeadForm from '@/components/LeadForm';
import { ServiceSlug } from '@/lib/config';
import QuoteFormWrapper from '@/components/QuoteFormWrapper';
import HomeLink from '@/components/HomeLink';

function capitalizeFirst(str: string): string {
  if (!str) return '';
  return str.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
  ).join(' ');
}

interface PageProps {
  searchParams: Promise<{
    service?: string;
    state?: string;
    city?: string;
  }>;
}

export const metadata = {
  title: 'Get a Free Quote | Accounting Services',
  description: 'Get a free quote for professional accounting services. Fill out our form and receive a personalized estimate.',
};

export default async function QuotePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const service = params.service as ServiceSlug | undefined;
  const state = params.state || '';
  const city = params.city || '';

  return (
    <div className="container">
      <HomeLink />
      
      <div className="quote-hero">
        <h1>Get a Free Quote</h1>
        <p className="quote-hero-description">Fill out the form below to receive a personalized quote for your accounting needs. Our team will connect you with qualified professionals in your area.</p>
      </div>
      
      <div className="section">
        <div className="card">
          <QuoteFormWrapper
            service={service}
            state={state ? capitalizeFirst(state) : undefined}
            city={city ? capitalizeFirst(city) : undefined}
          />
        </div>
      </div>
    </div>
  );
}

