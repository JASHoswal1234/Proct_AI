import Link from "next/link";

interface LegalContentProps {
  htmlContent: string;
  title: string;
  lastUpdated?: string;
}

export default function LegalContent({ htmlContent, title, lastUpdated }: LegalContentProps) {
  return (
    <div className="min-h-screen bg-[#FAFAF8] py-20 px-4">
      <div className="max-w-[900px] mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-[#64748B]">
          <Link href="/" className="hover:text-[#1E3A8A] transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-[#0F172A]">{title}</span>
        </nav>

        {/* Page Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4 tracking-tight">
          {title}
        </h1>

        {lastUpdated && (
          <p className="text-sm text-[#64748B] mb-12">
            Last Updated: {lastUpdated}
          </p>
        )}

        {/* Legal Content */}
        <div 
          className="prose prose-lg max-w-none prose-headings:text-[#0F172A] prose-headings:font-semibold prose-p:text-[#334155] prose-p:leading-relaxed prose-a:text-[#2563EB] prose-a:no-underline hover:prose-a:underline prose-strong:text-[#0F172A] prose-ul:text-[#334155] prose-ol:text-[#334155]"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      </div>
    </div>
  );
}
