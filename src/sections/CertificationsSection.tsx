import { useState } from 'react';
import { Award, ExternalLink, Eye, FileText } from 'lucide-react';
import { CertificateModal } from '../components/CertificateModal';
import { SectionHeader } from '../components/SectionHeader';
import { certificationsList, hasValue } from '../data';
import type { CertificationItem } from '../types/portfolio';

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
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificationsList.map((cert) => {
            const hasFile = hasValue(cert.file);
            const hasVerify = hasValue(cert.verificationUrl);
            const hasImage = hasFile && isImagePath(cert);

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
                    <span className="rounded-lg border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs font-medium text-accent">
                      {cert.issuer}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold tracking-tight text-text">
                    {cert.title}
                  </h3>

                  <div className="mt-2 space-y-1 text-xs text-text-muted">
                    {hasValue(cert.issueDate) ? <p>Issued: {cert.issueDate}</p> : null}
                    {hasValue(cert.credentialId) ? (
                      <p className="font-mono">ID: {cert.credentialId}</p>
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
