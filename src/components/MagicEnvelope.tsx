import { useState } from 'react';
import { type StoryEnvelope } from '../data/envelopes';
import { ArrowRight, Flame, Snowflake, Sparkles } from 'lucide-react';

interface MagicEnvelopeProps {
  envelope: StoryEnvelope;
  isOpening: boolean;
  isOpenPeek: boolean;
  peekMode: boolean;
  isAuthoredEnvelope?: boolean;
  onSelect: (envelope: StoryEnvelope) => void;
  onWriteFromPeek?: (envelope: StoryEnvelope) => void;
  disabled?: boolean;
}

function SealIcon({ accent }: { accent: StoryEnvelope['accent'] }) {
  if (accent === 'red') {
    return <Sparkles className="h-6 w-6 text-[#FBE5B0]" strokeWidth={1.7} />;
  }
  if (accent === 'gold') {
    return <Flame className="h-6 w-6 text-[#FFF7E2]" strokeWidth={1.7} />;
  }
  return <Snowflake className="h-6 w-6 text-[#F8E2A6]" strokeWidth={1.7} />;
}

export function MagicEnvelope({
  envelope,
  isOpening,
  isOpenPeek,
  peekMode,
  isAuthoredEnvelope = false,
  onSelect,
  onWriteFromPeek,
  disabled = false,
}: MagicEnvelopeProps) {
  const [imageError, setImageError] = useState(false);
  const openVisual = isOpening || isOpenPeek;
  const { palette } = envelope;

  return (
    <div className="flex flex-col items-center">
      {/* Tactile 3D Envelope Card */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => onSelect(envelope)}
        aria-label={`${envelope.numberLabel}: «${envelope.title}». ${
          peekMode ? 'Натисни, щоб переглянути слова' : 'Натисни, щоб відкрити конверт'
        }`}
        className={`group envelope-stage relative w-full max-w-[360px] text-left rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C48F2D] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FBF7F0] transition-transform duration-300 ease-out ${
          openVisual
            ? 'translate-y-1 cursor-default'
            : 'hover:-translate-y-2 cursor-pointer'
        } ${disabled && !isOpening ? 'opacity-55 cursor-not-allowed' : ''}`}
      >
        <div
          className={`relative aspect-[16/11] w-full rounded-xl transition-shadow duration-300 ${
            openVisual
              ? 'shadow-storybook'
              : 'shadow-envelope group-hover:shadow-envelope-hover'
          }`}
          style={{
            backgroundColor: palette.paperBase,
            border: `1px solid ${palette.border}`,
          }}
        >
          {/* Decorative corner sprig (top-left) */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute -top-3.5 -left-3 z-30 h-11 w-11 opacity-90 transition-transform duration-300 group-hover:rotate-[-6deg]"
            viewBox="0 0 48 48"
            fill="none"
          >
            <path
              d="M6 36 C 14 26, 22 18, 36 10"
              stroke="#254837"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path d="M14 27 L9 20 M14 27 L21 28" stroke="#254837" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M21 21 L17 14 M21 21 L28 21" stroke="#254837" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M28 15 L25 9 M28 15 L35 15" stroke="#254837" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="17" cy="24" r="2.6" fill={envelope.accent === 'turquoise' ? '#C48F2D' : '#A42B2B'} />
            <circle cx="22" cy="26" r="2.1" fill={envelope.accent === 'turquoise' ? '#E4BA66' : '#C64040'} />
          </svg>

          {/* Inner letter sheet that peeks up on open */}
          <div
            className={`envelope-letter absolute inset-x-4 bottom-3 top-4 z-10 flex flex-col items-center justify-start rounded-lg px-4 pt-3 text-center ${
              openVisual ? '-translate-y-12 opacity-100' : 'translate-y-2 opacity-0'
            }`}
            style={{
              backgroundColor: palette.paperInner,
              border: `1px solid ${palette.border}`,
              boxShadow: '0 8px 20px -8px rgba(45, 35, 28, 0.22)',
            }}
          >
            <div className="mb-1.5 text-[11px] font-semibold tracking-wider text-[#7C6A5B]">
              Три чарівні слова
            </div>
            <div className="flex flex-col gap-1 text-xs font-semibold text-[#2D231C]">
              {envelope.words.map((word) => (
                <span key={word.id} className="leading-snug">
                  {word.label}
                </span>
              ))}
            </div>
          </div>

          {/* Envelope inner back lining (visible when flap opens) */}
          <div
            className="absolute inset-0 overflow-hidden rounded-xl"
            style={{
              background: `linear-gradient(180deg, ${palette.paperFlap} 0%, ${palette.paperBase} 100%)`,
            }}
          >
            {/* Subtle diagonal lining pattern */}
            <div
              className="absolute inset-x-0 top-0 h-1/2 opacity-35"
              style={{
                backgroundImage: `repeating-linear-gradient(45deg, ${palette.border} 0px, ${palette.border} 1px, transparent 1px, transparent 12px)`,
              }}
            />
          </div>

          {/* Envelope front side folds (left + right + bottom pocket) */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-xl"
            viewBox="0 0 320 220"
            preserveAspectRatio="none"
          >
            {/* Left fold */}
            <polygon
              points="0,0 165,118 0,220"
              fill={palette.paperPocket}
              stroke={palette.border}
              strokeWidth="1"
            />
            {/* Right fold */}
            <polygon
              points="320,0 155,118 320,220"
              fill={palette.paperPocket}
              stroke={palette.border}
              strokeWidth="1"
            />
            {/* Bottom triangular fold */}
            <polygon
              points="0,220 160,104 320,220"
              fill={palette.paperBase}
              stroke={palette.border}
              strokeWidth="1"
            />
            {/* Delicate gold stitched line along bottom flap */}
            <line
              x1="28"
              y1="205"
              x2="160"
              y2="112"
              stroke={palette.sealRing}
              strokeOpacity="0.65"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <line
              x1="292"
              y1="205"
              x2="160"
              y2="112"
              stroke={palette.sealRing}
              strokeOpacity="0.65"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          </svg>

          {/* Subtle postage stamp motif (bottom-right of front pocket) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-3.5 bottom-3 z-20 flex h-10 w-9 items-center justify-center rounded-[3px] border border-dashed"
            style={{
              borderColor: palette.border,
              backgroundColor: palette.paperInner,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L14.4 9.2L22 12L14.4 14.8L12 22L9.6 14.8L2 12L9.6 9.2L12 2Z"
                fill={palette.sealBg}
                fillOpacity="0.75"
              />
            </svg>
          </div>

          {/* 3D Animated Top Flap */}
          <div
            className={`envelope-flap absolute inset-x-0 top-0 h-[56%] ${
              openVisual ? 'envelope-flap-open z-0' : 'z-20'
            }`}
          >
            <svg
              className="h-full w-full drop-shadow-[0_4px_8px_rgba(45,35,28,0.1)]"
              viewBox="0 0 320 124"
              preserveAspectRatio="none"
            >
              <path
                d="M 0 10 Q 0 0 10 0 L 310 0 Q 320 0 320 10 L 160 122 Z"
                fill={palette.paperFlap}
                stroke={palette.border}
                strokeWidth="1.2"
              />
              <path
                d="M 24 8 L 160 105 L 296 8"
                fill="none"
                stroke={palette.sealRing}
                strokeOpacity="0.75"
                strokeWidth="1.1"
                strokeDasharray="4 4"
              />
            </svg>
          </div>

          {/* Wax Seal */}
          <div
            aria-hidden="true"
            className={`envelope-seal absolute left-1/2 top-[53%] z-30 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full ${
              openVisual ? 'envelope-seal-open' : 'group-hover:scale-105'
            }`}
            style={{
              background: `radial-gradient(circle at 35% 30%, ${palette.sealBg} 0%, ${palette.sealBg} 68%, rgba(30,15,10,0.45) 100%)`,
              boxShadow:
                '0 6px 14px -4px rgba(45,35,28,0.42), inset 0 2px 4px rgba(255,255,255,0.28), inset 0 -3px 6px rgba(0,0,0,0.22)',
              border: `2px solid ${palette.sealRing}`,
            }}
          >
            <SealIcon accent={envelope.accent} />
          </div>

          {/* Quiet ribbon strip across bottom-left with envelope number */}
          <div
            className="pointer-events-none absolute left-4 bottom-3 z-20 text-xs font-semibold tracking-wide"
            style={{ color: palette.accentText }}
          >
            {envelope.numberLabel}
            {isAuthoredEnvelope && (
              <span className="text-[#5C4B3E] font-medium"> · твоя історія</span>
            )}
          </div>
        </div>
      </button>

      {/* Clean unboxed editorial caption directly below the envelope */}
      <div className="mt-5 w-full max-w-[360px] text-center">
        <div className="text-xs font-medium text-[#7C6A5B]">
          {envelope.numberLabel}
        </div>
        <h3 className="font-display mt-1 text-2xl font-bold text-[#2D231C]">
          «{envelope.title}»
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#5C4B3E]">
          {envelope.shortNote}
        </p>

        {/* Preview Drawer in Peek Mode (after completing a story) */}
        {isOpenPeek && peekMode ? (
          <div
            className="stage-reveal mt-5 rounded-xl p-5 text-left"
            style={{
              backgroundColor: '#FFFDF9',
              border: `1px solid ${palette.border}`,
              boxShadow: '0 10px 28px -14px rgba(45,35,28,0.16)',
            }}
          >
            <div className="mb-3 overflow-hidden rounded-lg bg-[#FFFDF9]">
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
                  className="flex aspect-[4/3] w-full items-center justify-center rounded-lg"
                  style={{ backgroundColor: palette.accentSoft }}
                >
                  <SealIcon accent={envelope.accent} />
                </div>
              )}
            </div>
            <div className="text-xs font-semibold text-[#7C6A5B]">
              Слова у цьому конверті:
            </div>
            <ul className="mt-2 space-y-1.5 text-sm font-semibold text-[#2D231C]">
              {envelope.words.map((word, idx) => (
                <li key={word.id} className="flex items-start gap-2">
                  <span
                    className="tabular-nums text-xs font-bold mt-0.5"
                    style={{ color: palette.accentText }}
                  >
                    {idx + 1}.
                  </span>
                  <span>{word.label}</span>
                </li>
              ))}
            </ul>
            {onWriteFromPeek && (
              <button
                type="button"
                onClick={() => onWriteFromPeek(envelope)}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                style={{
                  backgroundColor: palette.accentSoft,
                  color: palette.accentText,
                }}
              >
                <span>Спробувати з цим конвертом</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        ) : (
          <button
            type="button"
            disabled={disabled}
            onClick={() => onSelect(envelope)}
            className="mt-4 inline-flex items-center gap-2 border-b pb-0.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            style={{
              color: palette.accentText,
              borderColor: palette.border,
            }}
          >
            <span>{peekMode ? 'Переглянути слова' : 'Відкрити конверт'}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        )}
      </div>
    </div>
  );
}
