'use client';

import LeadForm from './LeadForm';
import { ServiceSlug } from '@/lib/config';

interface QuoteFormWrapperProps {
  service?: ServiceSlug;
  state?: string;
  city?: string;
}

export default function QuoteFormWrapper({ service, state, city }: QuoteFormWrapperProps) {
  return <LeadForm service={service} state={state} city={city} />;
}

