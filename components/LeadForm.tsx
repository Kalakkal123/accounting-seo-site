'use client';

import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { ServiceSlug } from '@/lib/config';

// Initialize EmailJS with public key
emailjs.init('FMeIydEhv3G2lPE2A');

interface LeadFormProps {
  service?: ServiceSlug;
  state?: string;
  city?: string;
  compact?: boolean;
}

export default function LeadForm({ service = 'accountant', state, city, compact = false }: LeadFormProps) {
  const [formData, setFormData] = useState({
    service: service || '',
    city: city || '',
    state: state || '',
    businessType: '',
    email: '',
    phone: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const form = e.currentTarget;

    try {
      // Send email using EmailJS with public key
      const result = await emailjs.sendForm(
        'service_mhqkf0j',
        'template_602ap5d',
        form,
        'FMeIydEhv3G2lPE2A'
      );

      console.log('EmailJS success:', result);
      setSubmitted(true);
      
      // Reset form after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          service: service || '',
          city: city || '',
          state: state || '',
          businessType: '',
          email: '',
          phone: '',
        });
        form.reset();
      }, 5000);
    } catch (err: any) {
      console.error('EmailJS error details:', err);
      let errorMessage = 'There was an error submitting your request. Please try again.';
      
      // Provide more specific error messages
      if (err?.text) {
        errorMessage = `Error: ${err.text}`;
      } else if (err?.message) {
        errorMessage = `Error: ${err.message}`;
      } else if (err?.status) {
        errorMessage = `Error ${err.status}: ${err.text || 'Failed to send email'}`;
      }
      
      setError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="card">
        <h2>Thank You!</h2>
        <p>We've received your request. A representative will contact you shortly.</p>
      </div>
    );
  }

  return (
    <div className={compact ? '' : 'card'}>
      {!compact && <h2>Get a Quote</h2>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Service</label>
          <select
            name="service"
            className="form-select"
            value={formData.service}
            onChange={handleChange}
            required
          >
            <option value="accountant">Accountant</option>
            <option value="tax-accountant">Tax Accountant</option>
            <option value="cpa">CPA</option>
            <option value="bookkeeper">Bookkeeper</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">State</label>
          <input
            type="text"
            name="state"
            className="form-input"
            value={formData.state}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">City</label>
          <input
            type="text"
            name="city"
            className="form-input"
            value={formData.city}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Business Type</label>
          <select
            name="businessType"
            className="form-select"
            value={formData.businessType}
            onChange={handleChange}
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
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className="form-input"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Phone</label>
          <input
            type="tel"
            name="phone"
            className="form-input"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        {error && (
          <div style={{ 
            marginBottom: '1.5rem', 
            padding: '1rem', 
            backgroundColor: '#7f1d1d', 
            border: '1px solid #991b1b',
            borderRadius: '3px',
            color: '#fca5a5'
          }}>
            {error}
          </div>
        )}

        <button 
          type="submit" 
          className="btn" 
          style={{ width: '100%' }}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Sending...' : 'Get Your Free Quote'}
        </button>
      </form>
    </div>
  );
}

