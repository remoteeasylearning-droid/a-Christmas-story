import { useState } from 'react';
import { type StoryEnvelope } from '../data/envelopes';
import { formatSentenceCountLabel } from '../utils/storyValidator';
import {
  Check,
  Copy,
  Edit3,
  MailOpen,
  Printer,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

interface CompletionViewProps {
  envelope: StoryEnvelope;
  title: string;
  story: string;
  sentenceCount: number;
  onCopyStory: () => Promise<boolean>;
  onBrowseOtherEnvelopes: () => void;
  onEditStory: () => void;
  onStartNewStory: () => void;
}

const BURST_STARS = [
  { id: 1, tx: '-140px', ty: '-72px', color: '#C48F2D', size: 16, delay: '0.05s' },
  { id: 2, tx: '-88px', ty: '-98px', color: '#1B6B73', size: 14, delay: '0.12s' },
  { id: 3, tx: '-36px', ty: '-112px', color: '#A42B2B', size: 15, delay: '0.08s' },
  { id: 4, tx: '28px', ty: '-110px', color: '#C48F2D', size: 18, delay: '0.06s' },
  { id: 5, tx: '86px', ty: '-94px', color: '#1B6B73', size: 14, delay: '0.14s' },
  { id: 6, tx: '138px', ty: '-68px', color: '#A42B2B', size: 16, delay: '0.1s' },
];

export function CompletionView({
  envelope,
  title,
  story,
  sentenceCount,
  onCopyStory,
  onBrowseOtherEnvelopes,
  onEditStory,
  onStartNewStory,
}: CompletionViewProps) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { palette } = envelope;

  const handleCopy = async () => {
    const ok = await onCopyStory();
    if (ok) {
      setCopied(true);
      setCopyError(false);
      window.setTimeout(() => setCopied(false), 2600);
    } else {
      setCopyError(true);
      window.setTimeout(() => setCopyError(false), 3200);
    }
  };

  return (
    <section className="stage-reveal mx-auto w-full max-w-4xl px-4 pb-16 pt-6 sm:px-6">
      {/* Celebratory Header with subtle star burst */}
      <div className="no-print relative text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-8 h-1 w-1 -translate-x-1/2"
        >
          {BURST_STARS.map((star) => (
            <svg
              key={star.id}
              width={star.size}
              height={star.size}
              viewBox="0 0 24 24"
              fill={star.color}
              className="celebration-star absolute left-0 top-0"
              style={
                {
                  '--tx': star.tx,
                  '--ty': star.ty,
                  animationDelay: star.delay,
                } as React.CSSProperties
              }
            >
              <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
            </svg>
          ))}
        </div>

        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1B6B73]">
          <Sparkles className="h-4 w-4 text-[#C48F2D]" />
          <span>Історію успішно створено</span>
        </div>

        <h1 className="font-display mt-2 text-3xl font-bold leading-tight text-[#2D231C] sm:text-5xl [text-wrap:balance]">
          Ти — творець різдвяних див!
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#5C4B3E] sm:text-lg">
          Браво! Ти створив/створила власну різдвяну історію! У твоїх словах
          народилося маленьке диво!
        </p>
      </div>

      {/* Heirloom Storybook Card */}
      <article
        className="print-card shadow-storybook relative mt-9 overflow-hidden rounded-2xl p-7 sm:p-12"
        style={{
          backgroundColor: '#FFFDF9',
          border: `1.5px solid rgba(196, 143, 45, 0.42)`,
        }}
      >
        {/* Delicate inner golden frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-xl border border-[#C48F2D]/25"
        />

        {/* Corner star accents */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-5 top-5 h-5 w-5 text-[#C48F2D]/65"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
        </svg>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute right-5 top-5 h-5 w-5 text-[#C48F2D]/65"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
        </svg>

        <div className="relative flex flex-col items-center text-center">
          <div className="text-xs font-semibold text-[#7C6A5B]">
            <span>{envelope.numberLabel}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span style={{ color: palette.accentText }}>«{envelope.title}»</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span className="tabular-nums">{formatSentenceCountLabel(sentenceCount)}</span>
          </div>

          <h2 className="font-display mt-3 max-w-2xl text-3xl font-bold leading-tight text-[#2D231C] sm:text-4xl [text-wrap:balance]">
            {title.trim()}
          </h2>

          {/* Illustrated emblem */}
          <div className="mt-6 w-full max-w-[260px] overflow-hidden rounded-xl bg-[#FFFDF9]">
            {!imageError ? (
              <img
                src={envelope.imagePath}
                alt={envelope.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="aspect-[4/3] w-full object-contain"
              />
            ) : (
              <div
                className="flex aspect-[4/3] w-full items-center justify-center rounded-xl"
                style={{ backgroundColor: palette.accentSoft }}
              >
                <Sparkles className="h-8 w-8" style={{ color: palette.accentText }} />
              </div>
            )}
          </div>

          {/* Story prose */}
          <div className="mt-6 max-w-2xl whitespace-pre-wrap text-left text-[17px] leading-[1.85] text-[#2D231C] sm:text-center sm:text-lg">
            {story.trim()}
          </div>

          {/* Subtle ornamental divider */}
          <div className="my-7 flex w-48 items-center gap-3 text-[#C48F2D]">
            <span className="h-px flex-1 bg-[#C48F2D]/35" />
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
            </svg>
            <span className="h-px flex-1 bg-[#C48F2D]/35" />
          </div>

          {/* Words used metadata (clean inline text, no pill clutter) */}
          <div className="text-xs leading-relaxed text-[#7C6A5B]">
            <span className="font-semibold text-[#5C4B3E]">Чарівні слова історії: </span>
            {envelope.words.map((w, idx) => (
              <span key={w.id}>
                {idx > 0 && <span aria-hidden="true"> · </span>}
                <span>{w.label}</span>
              </span>
            ))}
          </div>
          <div className="mt-1.5 text-xs italic text-[#7C6A5B]">
            Майстерня різдвяних історій
          </div>
        </div>
      </article>

      {/* Working Actions Bar */}
      <div className="no-print mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold text-[#FFFDF9] shadow-[0_10px_20px_-10px_rgba(27,107,115,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#134E54] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C48F2D] focus-visible:ring-offset-2"
          style={{ backgroundColor: '#1B6B73' }}
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          <span>{copied ? 'Скопійовано!' : 'Скопіювати історію'}</span>
        </button>

        <button
          type="button"
          onClick={onBrowseOtherEnvelopes}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#5C4B3E]/25 bg-[#FFFDF9] px-5 py-2.5 text-sm font-semibold text-[#2D231C] transition-colors hover:border-[#C48F2D] hover:bg-[#FBF3DE]/50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C48F2D]"
        >
          <MailOpen className="h-4 w-4 text-[#A42B2B]" />
          <span>Переглянути інші конверти</span>
        </button>

        <button
          type="button"
          onClick={onEditStory}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#5C4B3E]/20 bg-[#FFFDF9] px-5 py-2.5 text-sm font-semibold text-[#5C4B3E] transition-colors hover:text-[#2D231C] hover:border-[#5C4B3E]/40 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C48F2D]"
        >
          <Edit3 className="h-4 w-4" />
          <span>Редагувати історію</span>
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#5C4B3E]/20 bg-[#FFFDF9] px-4 py-2.5 text-sm font-semibold text-[#5C4B3E] transition-colors hover:text-[#2D231C] hover:border-[#5C4B3E]/40 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C48F2D]"
        >
          <Printer className="h-4 w-4" />
          <span>Роздрукувати</span>
        </button>
      </div>

      {copyError && (
        <p role="alert" className="no-print mt-3 text-center text-xs font-medium text-[#A42B2B]">
          Не вдалося скопіювати автоматично — виділи текст історії та скопіюй вручну.
        </p>
      )}

      <div className="no-print mt-6 text-center">
        <button
          type="button"
          onClick={onStartNewStory}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C6A5B] transition-colors hover:text-[#2D231C] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Почати нову історію з іншим конвертом</span>
        </button>
      </div>
    </section>
  );
}
