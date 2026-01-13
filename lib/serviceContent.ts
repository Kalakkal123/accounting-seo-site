import { ServiceSlug } from './config';

export const SERVICE_CONTENT: Record<ServiceSlug, {
  description: string;
  costRange: string;
  whoNeeds: string[];
  costFactors: string[];
}> = {
  accountant: {
    description: 'An accountant handles your business financial records, prepares financial statements, and ensures compliance with accounting standards. They provide ongoing financial management and strategic advice.',
    costRange: '$150-$400 per month',
    whoNeeds: [
      'Small businesses needing regular financial oversight',
      'Companies requiring monthly financial statements',
      'Businesses that need help with accounts payable and receivable',
      'Organizations seeking financial planning and analysis'
    ],
    costFactors: [
      'Number of transactions per month',
      'Complexity of your accounting needs',
      'Frequency of reporting required',
      'Industry-specific requirements'
    ]
  },
  'tax-accountant': {
    description: 'A tax accountant specializes in tax preparation, planning, and compliance. They help minimize your tax liability while ensuring you meet all federal and state tax obligations.',
    costRange: '$200-$500 per month',
    whoNeeds: [
      'Businesses requiring tax planning and strategy',
      'Companies with complex tax situations',
      'Businesses needing help with quarterly tax filings',
      'Organizations seeking to maximize deductions'
    ],
    costFactors: [
      'Number of employees',
      'Business structure (LLC, S-Corp, etc.)',
      'Number of states where you operate',
      'Complexity of deductions and credits'
    ]
  },
  cpa: {
    description: 'A Certified Public Accountant (CPA) is a licensed professional who can provide auditing, tax preparation, financial planning, and consulting services. CPAs have met rigorous education and experience requirements.',
    costRange: '$300-$600 per month',
    whoNeeds: [
      'Businesses requiring audited financial statements',
      'Companies needing tax representation',
      'Organizations seeking financial consulting',
      'Businesses preparing for loans or investors'
    ],
    costFactors: [
      'Level of certification and expertise required',
      'Scope of services needed',
      'Industry specialization',
      'Frequency of consultation'
    ]
  },
  bookkeeper: {
    description: 'A bookkeeper maintains your day-to-day financial records, tracks income and expenses, reconciles bank accounts, and prepares basic financial reports. They handle the foundational accounting tasks.',
    costRange: '$100-$300 per month',
    whoNeeds: [
      'Small businesses needing transaction recording',
      'Companies requiring bank reconciliation',
      'Businesses that need accounts payable management',
      'Organizations seeking organized financial records'
    ],
    costFactors: [
      'Volume of transactions',
      'Number of accounts to manage',
      'Frequency of bookkeeping needed',
      'Complexity of your chart of accounts'
    ]
  }
};

