import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Data Request | ProctAI',
  description: 'Submit a request to access, correct, or delete your personal data held by ProctAI.',
  alternates: {
    canonical: '/data-request',
  },
};

export default function DataRequestPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] py-20 px-4">
      <div className="max-w-[900px] mx-auto">

        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-[#64748B]">
          <Link href="/" className="hover:text-[#1E3A8A] transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-[#0F172A]">Data Request</span>
        </nav>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4 tracking-tight">
          Data Request
        </h1>
        <p className="text-sm text-[#64748B] mb-12">
          Exercise your privacy rights under applicable data protection law.
        </p>

        {/* Content */}
        <div className="prose prose-lg max-w-none prose-headings:text-[#0F172A] prose-headings:font-semibold prose-p:text-[#334155] prose-p:leading-relaxed prose-strong:text-[#0F172A]">

          <h2>Your Rights</h2>
          <p>
            Depending on your location, you may have the right to:
          </p>
          <ul className="text-[#334155]">
            <li><strong>Access</strong> — request a copy of the personal data we hold about you.</li>
            <li><strong>Correction</strong> — request that we correct inaccurate or incomplete data.</li>
            <li><strong>Deletion</strong> — request that we delete your personal data.</li>
            <li><strong>Portability</strong> — request your data in a machine-readable format.</li>
            <li><strong>Objection</strong> — object to certain types of processing.</li>
          </ul>

          <h2>How to Submit a Request</h2>
          <p>
            To submit a data request, please email us at{' '}
            <a href="mailto:adminproctai@gmail.com" className="text-[#2563EB] no-underline hover:underline">
              adminproctai@gmail.com
            </a>{' '}
            with the subject line <strong>&quot;Data Request&quot;</strong> and include:
          </p>
          <ul className="text-[#334155]">
            <li>Your full name and email address associated with your account.</li>
            <li>The type of request (access, correction, deletion, etc.).</li>
            <li>Any additional details to help us locate your data.</li>
          </ul>

          <h2>Response Timeline</h2>
          <p>
            We will acknowledge your request within <strong>72 hours</strong> and aim to fulfil it
            within <strong>30 days</strong> in accordance with applicable data protection laws.
            Complex requests may take up to 90 days; we will notify you if this applies.
          </p>

          <h2>Identity Verification</h2>
          <p>
            To protect your privacy, we may ask you to verify your identity before processing
            your request. We will not fulfil a request if we cannot reasonably verify that
            you are the person to whom the data relates.
          </p>

          <h2>Contact</h2>
          <p>
            For any questions about this process, contact us at{' '}
            <a href="mailto:adminproctai@gmail.com" className="text-[#2563EB] no-underline hover:underline">
              adminproctai@gmail.com
            </a>.
          </p>
        </div>

      </div>
    </div>
  );
}
