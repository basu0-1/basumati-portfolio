import { useState } from 'react';
import { Award, ExternalLink, Eye, FileText } from 'lucide-react';
import { CertificateModal } from '../components/CertificateModal';
import { SectionHeader } from '../components/SectionHeader';
import { certificationsList, hasValue } from '../data';
import type { CertificationCategory, CertificationItem } from '../types/portfolio';

type FilterOption = 'All Certifications' | CertificationCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All Certifications',
  'AI & Data Science',
  'Cloud & Core CS',
  'Hackathons & Events',
  'Business & Ethics',
];

function isImagePath(cert: CertificationItem): boolean {
  if (cert.fileType === 'image') {
    return true;
  }
  if (cert.fileType === 'pdf') {
    return false;
  }
  return /\.(png|jpe?g|webp|gif|svg)$/i.test(cert.file ?? '');
}

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All Certifications');

  const filteredCerts =
    activeFilter === 'All Certifications'
      ? certificationsList
      : certificationsList.filter((cert) => cert.category === activeFilter);

  const getCount = (option: FilterOption) =>
    option === 'All Certifications'
      ? certificationsList.length
      : certificationsList.filter((cert) => cert.category === option).length;

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-t border-border bg-surface/35 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="certifications-heading"
          eyebrow="Certifications"
          title="Credentials & Training"
          subtitle="Verified technical credentials, academic coursework, and hackathon participations."
        />

        <div
          role="group"
          aria-label="Filter certifications by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option;
            const count = getCount(option);
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(option)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? 'border-primary bg-primary text-white'
                    : 'border-border bg-surface text-text-muted hover:border-primary/50 hover:text-text'
                }`}
              >
                <span>{option}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-surface-elevated text-text-muted'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCerts.map((cert) => {
            const hasFile = hasValue(cert.file);
            const hasVerify = hasValue(cert.verificationUrl);
            const hasImage = hasFile && isImagePath(cert);
            const isExpired = Boolean(cert.isExpired);
            const statusText = hasValue(cert.status)
              ? cert.status
              : isExpired
                ? 'Expired'
                : 'Active';

            return (
              <article
                key={cert.id}
                className="portfolio-card flex h-full flex-col overflow-hidden rounded-2xl transition-colors hover:border-primary/40"
              >
                {hasImage ? (
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-elevated">
                    <img
                      src={cert.file}
                      alt={`${cert.title} certificate preview`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : null}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                      {hasFile && !hasImage ? (
                        <FileText className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Award className="h-5 w-5" aria-hidden="true" />
                      )}
                    </div>

                    <span
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                        isExpired ? 'badge-status-expired' : 'badge-status-active'
                      }`}
                    >
                      {statusText}
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-xs font-medium text-accent">
                    {cert.issuer}
                  </p>

                  <h3 className="mt-1.5 text-base font-bold tracking-tight text-text sm:text-lg">
                    {cert.title}
                  </h3>

                  <p className="mt-1.5 text-[11px] font-medium uppercase tracking-wider text-text-muted">
                    {cert.category}
                  </p>

                  <div className="mt-3 space-y-1 text-xs text-text-muted">
                    {hasValue(cert.issueDate) ? <p>Issued: {cert.issueDate}</p> : null}
                    {hasValue(cert.credentialId) ? (
                      <p className="break-all font-mono">
                        Credential ID: {cert.credentialId}
                      </p>
                    ) : null}
                  </div>

                  {hasFile || hasVerify ? (
                    <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
                      {hasFile ? (
                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-hover"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Preview</span>
                        </button>
                      ) : null}
                      {hasVerify ? (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-elevated px-3.5 py-2 text-xs font-semibold text-text transition-colors hover:border-accent hover:text-accent"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Verify</span>
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <CertificateModal
        certification={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
