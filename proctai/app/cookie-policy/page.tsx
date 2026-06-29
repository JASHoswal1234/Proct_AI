import { Metadata } from 'next';
import LegalContent from '@/components/legal/LegalContent';

export const metadata: Metadata = {
  title: 'Cookie Policy | ProctAI',
  description: "Read ProctAI's Cookie Policy to understand how we use cookies and similar tracking technologies.",
  alternates: {
    canonical: '/cookie-policy',
  },
};

// Placeholder - Replace with actual cookie policy HTML export
const COOKIE_POLICY_HTML = `
<p>Cookie Policy content will be inserted here.</p>
`;

export default function CookiePolicyPage() {
  return (
    <LegalContent
      title="Cookie Policy"
      htmlContent={COOKIE_POLICY_HTML}
    />
  );
}
