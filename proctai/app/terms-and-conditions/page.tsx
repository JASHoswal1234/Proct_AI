import { Metadata } from 'next';
import LegalContent from '@/components/legal/LegalContent';

export const metadata: Metadata = {
  title: 'Terms and Conditions | ProctAI',
  description: "Read ProctAI's Terms and Conditions for using our online assessment platform.",
  alternates: {
    canonical: '/terms-and-conditions',
  },
};

// Placeholder - Replace with actual Termly HTML export
const TERMS_HTML = `
<p>Terms and Conditions content will be inserted here from Termly export.</p>
`;

export default function TermsPage() {
  return (
    <LegalContent 
      title="Terms and Conditions" 
      htmlContent={TERMS_HTML}
    />
  );
}
