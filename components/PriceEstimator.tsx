'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ServiceSlug } from '@/lib/config';

interface PriceEstimatorProps {
  service: ServiceSlug;
  state?: string;
  city?: string;
}

export default function PriceEstimator({ service, state, city }: PriceEstimatorProps) {
  const [businessType, setBusinessType] = useState('');
  const [monthlyRevenue, setMonthlyRevenue] = useState('');
  const [transactions, setTransactions] = useState('');
  const [hasPayroll, setHasPayroll] = useState(false);
  const [taxComplexity, setTaxComplexity] = useState('');
  const [estimatedCost, setEstimatedCost] = useState<{ min: number; max: number } | null>(null);

  const calculateEstimate = () => {
    if (!businessType || !monthlyRevenue || !transactions || !taxComplexity) {
      return;
    }

    let baseCost = 0;
    const revenue = parseInt(monthlyRevenue);
    const transactionCount = parseInt(transactions);

    // Base cost by service
    switch (service) {
      case 'bookkeeper':
        baseCost = 100;
        break;
      case 'accountant':
        baseCost = 150;
        break;
      case 'tax-accountant':
        baseCost = 200;
        break;
      case 'cpa':
        baseCost = 300;
        break;
    }

    // Revenue multiplier
    if (revenue > 100000) {
      baseCost *= 1.5;
    } else if (revenue > 50000) {
      baseCost *= 1.3;
    } else if (revenue > 25000) {
      baseCost *= 1.15;
    }

    // Transaction multiplier
    if (transactionCount > 500) {
      baseCost *= 1.4;
    } else if (transactionCount > 200) {
      baseCost *= 1.2;
    } else if (transactionCount > 100) {
      baseCost *= 1.1;
    }

    // Payroll multiplier
    if (hasPayroll) {
      baseCost *= 1.3;
    }

    // Tax complexity multiplier
    if (taxComplexity === 'high') {
      baseCost *= 1.5;
    } else if (taxComplexity === 'medium') {
      baseCost *= 1.25;
    }

    const min = Math.round(baseCost * 0.8);
    const max = Math.round(baseCost * 1.4);

    setEstimatedCost({ min, max });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    calculateEstimate();
  };

  const locationText = city 
    ? `in ${city}${state ? `, ${state}` : ''}`
    : state 
    ? `in ${state}`
    : '';

  return (
    <div className="card">
      <h2>Price Estimator</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Business Type</label>
          <select
            className="form-select"
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
            required
          >
            <option value="">Select business type</option>
            <option value="sole-proprietor">Sole Proprietor</option>
            <option value="llc">LLC</option>
            <option value="s-corp">S-Corp</option>
            <option value="c-corp">C-Corp</option>
            <option value="partnership">Partnership</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Monthly Revenue</label>
          <select
            className="form-select"
            value={monthlyRevenue}
            onChange={(e) => setMonthlyRevenue(e.target.value)}
            required
          >
            <option value="">Select revenue range</option>
            <option value="10000">Under $10,000</option>
            <option value="25000">$10,000 - $25,000</option>
            <option value="50000">$25,000 - $50,000</option>
            <option value="100000">$50,000 - $100,000</option>
            <option value="200000">Over $100,000</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Number of Transactions per Month</label>
          <select
            className="form-select"
            value={transactions}
            onChange={(e) => setTransactions(e.target.value)}
            required
          >
            <option value="">Select transaction count</option>
            <option value="50">Under 50</option>
            <option value="100">50 - 100</option>
            <option value="200">100 - 200</option>
            <option value="500">200 - 500</option>
            <option value="1000">Over 500</option>
          </select>
        </div>

        <div className="form-group">
          <div className="checkbox-group">
            <input
              type="checkbox"
              id="payroll"
              className="checkbox-input"
              checked={hasPayroll}
              onChange={(e) => setHasPayroll(e.target.checked)}
            />
            <label htmlFor="payroll">Do you have payroll?</label>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Tax Complexity</label>
          <select
            className="form-select"
            value={taxComplexity}
            onChange={(e) => setTaxComplexity(e.target.value)}
            required
          >
            <option value="">Select complexity level</option>
            <option value="low">Low - Simple tax situation</option>
            <option value="medium">Medium - Some deductions and credits</option>
            <option value="high">High - Complex deductions, multiple states, etc.</option>
          </select>
        </div>

        <button type="submit" className="btn" style={{ width: '100%' }}>
          Estimate Your Cost {locationText}
        </button>
      </form>

      {estimatedCost && (
        <div style={{ 
          marginTop: '2.5rem', 
          paddingTop: '2.5rem', 
          borderTop: '2px solid #374151',
          backgroundColor: '#262626',
          padding: '2rem',
          borderRadius: '4px',
          border: '1px solid #374151'
        }}>
          <h3 style={{ marginTop: 0 }}>Estimated Monthly Cost</h3>
          <p style={{ 
            fontSize: '1.75rem', 
            fontWeight: '600', 
            color: '#f5f5f5', 
            marginBottom: '1rem',
            letterSpacing: '-0.02em'
          }}>
            ${estimatedCost.min.toLocaleString()} - ${estimatedCost.max.toLocaleString()}
          </p>
          <p style={{ marginBottom: '1.75rem', color: '#9ca3af', fontSize: '1rem' }}>
            Get an accurate quote tailored to your specific needs.
          </p>
          <Link 
            href={`/get-a-quote?service=${service}${state ? `&state=${encodeURIComponent(state)}` : ''}${city ? `&city=${encodeURIComponent(city)}` : ''}`} 
            className="btn"
          >
            Get a Quote
          </Link>
        </div>
      )}
    </div>
  );
}

