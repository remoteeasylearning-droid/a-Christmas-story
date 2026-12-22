import { useState } from 'react';
import { type StoryEnvelope } from '../data/envelopes';
import {
  MAX_SENTENCES,
  formatSentenceCountLabel,
  type StoryValidationResult,
} from '../utils/storyValidator';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Wand2,
} from 'lucide-react';

interface StoryWorkshopProps {
  envelope: StoryEnvelope;
  title: string;
  story: string;
  validation: StoryValidationResult;
  checkedOnce: boolean;
  onTitleChange: (val: string) => void;
  onStoryChange: (val: string) => void;
  onCheckStory: () => void;
  onBackToEnvelopes: () => void;
}

export function StoryWorkshop({
  envelope,
  title,
  story,
  validation,
  checkedOnce,
  onTitleChange,
  onStoryChange,
  onCheckStory,
  onBackToEnvelopes,
}: StoryWorkshopProps) {
  const [imageError, setImageError] = useState(false);
  const [tipsOpen, setTipsOpen] = useState(false);
  const { palette } = envelope;

  const overLimit = validation.sentenceCount > MAX_SENTENCES;
  const sentenceProgressPct = Math.min(
    100,
    (validation.sentenceCount / MAX_SENTENCES) * 100
  );

  return (
    <section className="stage-reveal mx-auto w-full max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
      {/* Subtle top action row */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToEnvelopes}
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#5C4B3E] transition-colors hover:text-[#2D231C] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C48F2D] rounded-lg px-2 -ml-2"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Назад до конвертів</span>
        </button>

        <div className="text-xs font-medium text-[#7C6A5B]">
          <span>{envelope.numberLabel}</span>
          <span aria-hidden="true" className="mx-2">·</span>
          <span className="font-semibold" style={{ color: palette.accentText }}>
            «{envelope.title}»
          </span>
        </div>
      </div>

      {/* Main Two-Zone Workshop Layout */}
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        {/* Left Zone: Opened Letter & Required Words */}
        <aside className="flex flex-col lg:col-span-5">
          <div
            className="shadow-storybook flex h-full flex-col rounded-2xl p-6 sm:p-8"
            style={{
              backgroundColor: palette.paperInner,
              border: `1px solid ${palette.border}`,
            }}
          >
            <div className="text-xs font-semibold text-[#7C6A5B]">
              Лист із чарівного конверта
            </div>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#2D231C] sm:text-[28px] leading-tight">
              «{envelope.title}»
            </h2>

            {/* Storybook spot illustration */}
            <div className="mt-5 overflow-hidden rounded-xl bg-[#FFFDF9] border border-[#E9DEC9]/70">
              {!imageError ? (
                <img
                  src={envelope.imagePath}
                  alt={envelope.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="aspect-[4/3] w-full object-contain p-1"
                />
              ) : (
                <div
                  className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 p-6 text-center"
                  style={{ backgroundColor: palette.accentSoft }}
                >
                  <Sparkles className="h-8 w-8" style={{ color: palette.accentText }} />
                  <span className="font-display text-lg font-bold text-[#2D231C]">
                    {envelope.title}
                  </span>
                </div>
              )}
            </div>

            {/* Required magic words interactive checklist */}
            <div className="mt-6 flex items-baseline justify-between gap-2">
              <h3 className="text-sm font-bold text-[#2D231C]">
                Твої три слова-підказки
              </h3>
              <span
                className="tabular-nums text-xs font-semibold"
                style={{
                  color:
                    validation.usedWordsCount === validation.totalWordsCount
                      ? '#1B6B73'
                      : '#7C6A5B',
                }}
              >
                Використано {validation.usedWordsCount} / {validation.totalWordsCount}
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#7C6A5B]">
              Можеш змінювати форму слів у своїй історії.
            </p>

            <ul className="mt-4 divide-y divide-[#5C4B3E]/10 border-y border-[#5C4B3E]/10">
              {validation.wordStatuses.map((word) => (
                <li key={word.wordId} className="py-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      {word.used ? (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#1B6B73]"
                          aria-hidden="true"
                        />
                      ) : (
                        <span
                          className="h-4 w-4 shrink-0 rounded-full border border-[#C48F2D]/70"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`text-[15px] font-semibold leading-snug ${
                          word.used ? 'text-[#134E54]' : 'text-[#2D231C]'
                        }`}
                      >
                        {word.label}
                      </span>
                    </div>
                    <div className="mt-0.5 pl-6 text-xs text-[#7C6A5B]">
                      {word.used ? 'Уже у твоїй історії' : `Наприклад: ${word.hintExample}`}
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Rules checklist (clean text, no thick left bars or pills) */}
            <div className="mt-6 pt-1">
              <h3 className="text-sm font-bold text-[#2D231C]">
                Умови завдання
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#5C4B3E]">
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 text-xs font-bold tabular-nums" style={{ color: palette.accentText }}>1.</span>
                  <span>Використай усі три слова або словосполучення з конверта.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 text-xs font-bold tabular-nums" style={{ color: palette.accentText }}>2.</span>
                  <span>Історія має містити <strong className="font-semibold text-[#2D231C]">не більше 5 речень</strong>.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 text-xs font-bold tabular-nums" style={{ color: palette.accentText }}>3.</span>
                  <span>Придумай цікавий початок і несподіване або зворушливе завершення.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 text-xs font-bold tabular-nums" style={{ color: palette.accentText }}>4.</span>
                  <span>Дай своїй історії назву.</span>
                </li>
              </ul>
            </div>
          </div>
        </aside>

        {/* Right Zone: Writing Desk */}
        <div className="flex flex-col lg:col-span-7">
          <div className="shadow-storybook flex h-full flex-col rounded-2xl border border-[#5C4B3E]/15 bg-[#FFFDF9] p-6 sm:p-8">
            <div className="border-b border-[#5C4B3E]/12 pb-5">
              <h1 className="font-display text-2xl font-bold leading-snug text-[#2D231C] sm:text-3xl [text-wrap:balance]">
                Тепер ти — автор різдвяної історії!
              </h1>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#5C4B3E]">
                Використай усі три запропоновані слова та створи власну цікаву історію.
              </p>
            </div>

            {/* Title input */}
            <div className="mt-6">
              <label
                htmlFor="story-title"
                className="block text-sm font-semibold text-[#2D231C]"
              >
                Назва твоєї історії
              </label>
              <input
                id="story-title"
                type="text"
                maxLength={80}
                value={title}
                onChange={(e) => onTitleChange(e.target.value)}
                placeholder="Наприклад: Таємниця зимового вечора"
                className="mt-2 w-full rounded-xl border border-[#5C4B3E]/20 bg-[#FBF7F0]/70 px-4 py-3 text-base font-medium text-[#2D231C] placeholder:text-[#9A897A] transition-colors focus:border-[#C48F2D] focus:bg-[#FFFDF9] focus:outline-none focus:ring-2 focus:ring-[#C48F2D]/25"
              />
            </div>

            {/* Story textarea */}
            <div className="mt-6 flex flex-1 flex-col">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label
                  htmlFor="story-body"
                  className="text-sm font-semibold text-[#2D231C]"
                >
                  Твоя різдвяна історія
                </label>
                <span className="text-xs text-[#7C6A5B]">
                  Головний автор — саме ти
                </span>
              </div>

              <textarea
                id="story-body"
                value={story}
                onChange={(e) => onStoryChange(e.target.value)}
                rows={7}
                placeholder="Одного тихого різдвяного вечора..."
                className="story-paper-lines mt-2 min-h-[252px] w-full flex-1 resize-y rounded-xl border border-[#5C4B3E]/20 px-4 py-2 text-[16px] text-[#2D231C] placeholder:text-[#9A897A] transition-colors focus:border-[#C48F2D] focus:outline-none focus:ring-2 focus:ring-[#C48F2D]/25"
              />

              {/* Live counters row */}
              <div className="mt-4 grid grid-cols-1 gap-4 rounded-xl bg-[#FBF7F0] p-4 border border-[#5C4B3E]/10 sm:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#5C4B3E]">Лічильник речень</span>
                    <span
                      className={`tabular-nums ${
                        overLimit
                          ? 'text-[#A42B2B]'
                          : validation.sentenceCount > 0
                          ? 'text-[#1B6B73]'
                          : 'text-[#7C6A5B]'
                      }`}
                    >
                      {validation.sentenceCount} / {MAX_SENTENCES}
                      {overLimit ? ' · забагато' : ''}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E8DEC9]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${sentenceProgressPct}%`,
                        backgroundColor: overLimit
                          ? '#A42B2B'
                          : validation.sentenceCount === 0
                          ? '#C48F2D'
                          : '#1B6B73',
                      }}
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-[#7C6A5B]">
                    {validation.sentenceCount === 0
                      ? 'Можна написати до 5 речень.'
                      : overLimit
                      ? 'Спробуй об’єднати або трохи скоротити речення.'
                      : `Зараз ${formatSentenceCountLabel(validation.sentenceCount)}.`}
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#5C4B3E]">Слова-підказки</span>
                    <span
                      className={`tabular-nums ${
                        validation.usedWordsCount === validation.totalWordsCount
                          ? 'text-[#1B6B73]'
                          : 'text-[#7C6A5B]'
                      }`}
                    >
                      {validation.usedWordsCount} / {validation.totalWordsCount}
                    </span>
                  </div>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {validation.wordStatuses.map((w) => (
                      <div
                        key={w.wordId}
                        className="h-2 rounded-full transition-colors duration-300"
                        style={{
                          backgroundColor: w.used ? '#1B6B73' : '#E8DEC9',
                        }}
                        title={`${w.label}: ${w.used ? 'використано' : 'ще ні'}`}
                      />
                    ))}
                  </div>
                  <p className="mt-1.5 text-xs text-[#7C6A5B]">
                    {validation.usedWordsCount === validation.totalWordsCount
                      ? 'Чудово! Усі три слова знайдено!'
                      : `Залишилося додати: ${
                          validation.totalWordsCount - validation.usedWordsCount
                        }.`}
                  </p>
                </div>
              </div>
            </div>

            {/* Gentle collapsible writing inspiration (never writes the story for the child!) */}
            <div className="mt-4">
              <button
                type="button"
                onClick={() => setTipsOpen((prev) => !prev)}
                className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#7C6A5B] transition-colors hover:text-[#2D231C] cursor-pointer"
                aria-expanded={tipsOpen}
              >
                <Wand2 className="h-3.5 w-3.5 text-[#C48F2D]" />
                <span>Потрібна маленька підказка, з чого почати?</span>
                {tipsOpen ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>

              {tipsOpen && (
                <div className="stage-reveal mt-2 rounded-xl border border-[#C48F2D]/25 bg-[#FBF3DE]/55 p-4 text-xs leading-relaxed text-[#5C4B3E]">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div>
                      <div className="font-bold text-[#2D231C]">Початок (1 речення)</div>
                      <p className="mt-1">Хто герой твоєї казки? Де і коли це трапилося?</p>
                    </div>
                    <div>
                      <div className="font-bold text-[#2D231C]">Подія (2–3 речення)</div>
                      <p className="mt-1">Що несподіваного сталося? Вплети сюди чарівні слова.</p>
                    </div>
                    <div>
                      <div className="font-bold text-[#2D231C]">Фінал (1 речення)</div>
                      <p className="mt-1">Чим усе завершилось і що доброго залишилося на згадку?</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Gentle validation feedback after checking */}
            {checkedOnce && !validation.isValid && validation.hints.length > 0 && (
              <div
                role="status"
                aria-live="polite"
                className="stage-reveal mt-5 rounded-xl border border-[#A42B2B]/25 bg-[#F9EBEB]/80 p-4 text-sm text-[#5C2323]"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#A42B2B]" />
                  <div>
                    <div className="font-bold text-[#7F1F1F]">
                      Майже готово! Потрібно трошки допрацювати:
                    </div>
                    <ul className="mt-1.5 space-y-1 text-[13.5px] leading-relaxed">
                      {validation.hints.map((hint, idx) => (
                        <li key={idx}>• {hint}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Primary action button */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={onCheckStory}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl px-7 py-3 text-[15px] font-bold text-[#FFFDF9] shadow-[0_10px_22px_-10px_rgba(164,43,43,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8E2323] active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C48F2D] focus-visible:ring-offset-2"
                style={{ backgroundColor: '#A42B2B' }}
              >
                <Sparkles className="h-4 w-4 text-[#FBE2A0]" />
                <span>Перевірити мою історію</span>
              </button>

              <span className="text-xs text-[#7C6A5B]">
                Твоя історія зберігається лише у цьому вікні.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
