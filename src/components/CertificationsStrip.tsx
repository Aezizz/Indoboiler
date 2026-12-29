import { Award } from 'lucide-react';
import type { IndoboilerCertification } from '../types/indoboiler';
import { SafeImage } from './SafeImage';

export interface CertificationsStripProps {
  certifications: IndoboilerCertification[];
}

export function CertificationsStrip({
  certifications,
}: CertificationsStripProps) {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="py-5 border-t border-slate-border"
    >
      <div className="flex items-center gap-2 mb-3">
        <Award className="w-4 h-4 text-safety-500" aria-hidden="true" />
        <h2
          id="certifications-heading"
          className="text-base font-bold text-navy-900"
        >
          Certifications &amp; Compliance
        </h2>
      </div>

      <div className="space-y-2.5">
        {certifications.map((cert) => (
          <div
            key={cert.id}
            className="rounded-lg bg-white border border-slate-border p-3.5 flex items-start gap-3"
          >
            {cert.imageSlot && (
              <div className="w-14 h-11 rounded overflow-hidden shrink-0 border border-slate-border">
                <SafeImage
                  src={cert.imageSlot}
                  alt={cert.name}
                  className="w-full h-full object-cover"
                  placeholderLabel="CERT"
                />
              </div>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-bold text-navy-900 truncate">
                  {cert.name}
                </p>
                {cert.needsVerification && (
                  <span className="shrink-0 rounded bg-slate-surface-alt border border-slate-border px-1.5 py-0.5 text-[10px] font-semibold text-slate-muted">
                    [VERIFY 2026]
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-muted">{cert.issuer}</p>
              {cert.stampsOrCodes && cert.stampsOrCodes.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {cert.stampsOrCodes.map((code) => (
                    <span
                      key={code}
                      className="rounded bg-navy-900 px-1.5 py-0.5 text-[10px] font-semibold text-white"
                    >
                      {code}
                    </span>
                  ))}
                </div>
              )}
              {cert.verificationNote && (
                <p className="text-[11px] text-safety-600 mt-1">
                  {cert.verificationNote}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
