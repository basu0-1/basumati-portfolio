import { useEffect, useRef } from 'react';
import { ExternalLink, FileText, X } from 'lucide-react';
import { hasValue } from '../data';
import type { CertificationItem } from '../types/portfolio';

interface CertificateModalProps {
  certification: CertificationItem | null;
  onClose: () => void;
}

function isPdfFile(certification: CertificationItem): boolean {
  if (certification.fileType === 'pdf') {
    return true;
  }
  if (certification.fileType === 'image') {
    return false;
  }
  return certification.file?.toLowerCase().endsWith('.pdf') ?? false;
}

export function CertificateModal({ certification, onClose }: CertificateModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!certification) {
      return;
    }

    const previousFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocused?.focus?.();
    };
  }, [certification, onClose]);

  if (!certification) {
    return null;
  }

  const hasFile = hasValue(certification.file);
  const hasVerify = hasValue(certification.verificationUrl);
  const isPdf = isPdfFile(certification);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="portfolio-card flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              {certification.issuer}
            </p>
            <h3 id="certificate-modal-title" className="mt-1 text-lg font-bold text-text">
              {certification.title}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-muted">
              {hasValue(certification.issueDate) ? (
                <span>Issued: {certification.issueDate}</span>
              ) : null}
              {hasValue(certification.credentialId) ? (
                <span className="break-all font-mono">
                  Credential ID: {certification.credentialId}
                </span>
              ) : null}
              {hasValue(certification.status) ? (
                <span
                  className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                    certification.isExpired ? 'badge-status-expired' : 'badge-status-active'
                  }`}
                >
                  {certification.status}
                </span>
              ) : null}
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-elevated text-text-muted transition-colors hover:border-primary hover:text-text"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-auto bg-surface-elevated p-4 sm:p-6">
          {hasFile ? (
            isPdf ? (
              <iframe
                src={certification.file}
                title={`${certification.title} PDF preview`}
                className="h-[65vh] w-full rounded-xl border border-border bg-white"
              />
            ) : (
              <img
                src={certification.file}
                alt={`${certification.title} certificate`}
                className="mx-auto max-h-[65vh] w-auto rounded-xl border border-border object-contain"
              />
            )
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <FileText className="h-10 w-10 text-text-muted" aria-hidden="true" />
              <p className="mt-3 text-sm font-medium text-text">
                Certificate preview file is not available yet.
              </p>
            </div>
          )}
        </div>

        {hasFile || hasVerify ? (
          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border px-6 py-3.5">
            {hasFile ? (
              <a
                href={certification.file}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-elevated px-4 py-2 text-xs font-semibold text-text transition-colors hover:border-primary hover:text-primary"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open File</span>
              </a>
            ) : null}
            {hasVerify ? (
              <a
                href={certification.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Verify Credential</span>
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
