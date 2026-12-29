import { Quote } from 'lucide-react';
import type { ExecutiveNoteData } from '../types/company';
import { SafeImage } from './SafeImage';

export interface ExecutiveNoteProps {
  note: ExecutiveNoteData;
}

export function ExecutiveNote({ note }: ExecutiveNoteProps) {
  return (
    <section
      id="executive-note"
      aria-labelledby="executive-note-heading"
      className="py-5 border-t border-slate-border"
    >
      <div className="rounded-lg bg-white border border-slate-border p-4">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2 text-safety-600">
            <Quote className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-wider">
              Sepatah Kata
            </span>
          </div>
          {note.needsVerification && (
            <span className="rounded bg-slate-surface-alt border border-slate-border px-2 py-0.5 text-[10px] font-semibold text-slate-muted">
              [VERIFY 2026]
            </span>
          )}
        </div>

        <h2
          id="executive-note-heading"
          className="text-base font-bold text-navy-900 mb-1.5"
        >
          {note.title}
        </h2>

        <p className="text-xs font-semibold text-navy-800 mb-2">
          {note.greeting}
        </p>

        <div className="space-y-2 mb-4">
          {note.paragraphs.map((paragraph: string, idx: number) => (
            <p key={idx} className="text-xs leading-relaxed text-slate-700">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-border">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-slate-border">
              <SafeImage
                src={note.portraitSlot}
                alt={note.authorName}
                className="w-full h-full object-cover"
                placeholderLabel="DIR"
              />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-navy-900 truncate">
                {note.authorName}
              </p>
              <p className="text-xs text-slate-muted truncate">{note.authorRole}</p>
            </div>
          </div>
          <span className="shrink-0 rounded bg-navy-900 px-2 py-0.5 text-[10px] font-semibold text-white">
            ASME {note.asmeSince}
          </span>
        </div>
      </div>
    </section>
  );
}
