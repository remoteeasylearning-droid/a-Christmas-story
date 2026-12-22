/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { STORY_ENVELOPES, type StoryEnvelope } from './data/envelopes';
import { validateStory } from './utils/storyValidator';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { MagicEnvelope } from './components/MagicEnvelope';
import { StoryWorkshop } from './components/StoryWorkshop';
import { CompletionView } from './components/CompletionView';
import { ArrowLeft } from 'lucide-react';

type Stage = 'selection' | 'writing' | 'complete';

export default function App() {
  const [stage, setStage] = useState<Stage>('selection');
  const [selectedEnvelope, setSelectedEnvelope] = useState<StoryEnvelope | null>(null);
  const [openingId, setOpeningId] = useState<number | null>(null);
  const [peekMode, setPeekMode] = useState(false);
  const [openPeekIds, setOpenPeekIds] = useState<number[]>([]);
  const [title, setTitle] = useState('');
  const [story, setStory] = useState('');
  const [checkedOnce, setCheckedOnce] = useState(false);
  const [hasCompletedStory, setHasCompletedStory] = useState(false);

  const openTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const activeEnvelope = selectedEnvelope ?? STORY_ENVELOPES[0];

  const validation = useMemo(
    () => validateStory(activeEnvelope, title, story),
    [activeEnvelope, title, story]
  );

  const scrollTopSmooth = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectEnvelope = (envelope: StoryEnvelope) => {
    if (peekMode) {
      setOpenPeekIds((prev) =>
        prev.includes(envelope.id)
          ? prev.filter((id) => id !== envelope.id)
          : [...prev, envelope.id]
      );
      return;
    }

    if (openingId !== null) return;

    setOpeningId(envelope.id);
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
    }

    openTimerRef.current = window.setTimeout(() => {
      setSelectedEnvelope(envelope);
      setOpeningId(null);
      setCheckedOnce(false);
      // Reset draft only if switching to a different envelope
      if (selectedEnvelope && selectedEnvelope.id !== envelope.id) {
        setTitle('');
        setStory('');
        setHasCompletedStory(false);
      }
      setStage('writing');
      scrollTopSmooth();
    }, 820);
  };

  const handleWriteFromPeek = (envelope: StoryEnvelope) => {
    const isSameEnvelope = selectedEnvelope?.id === envelope.id;
    setSelectedEnvelope(envelope);
    setPeekMode(false);
    setOpenPeekIds([]);
    setCheckedOnce(false);
    if (!isSameEnvelope) {
      setTitle('');
      setStory('');
      setHasCompletedStory(false);
    }
    setStage('writing');
    scrollTopSmooth();
  };

  const handleCheckStory = () => {
    setCheckedOnce(true);
    if (validation.isValid) {
      setHasCompletedStory(true);
      setStage('complete');
      scrollTopSmooth();
    }
  };

  const handleBackToEnvelopes = () => {
    setStage('selection');
    setOpeningId(null);
    if (hasCompletedStory) {
      setPeekMode(true);
    } else {
      setPeekMode(false);
      setOpenPeekIds([]);
    }
    scrollTopSmooth();
  };

  const handleBrowseOtherEnvelopes = () => {
    setPeekMode(true);
    setOpenPeekIds(selectedEnvelope ? [selectedEnvelope.id] : []);
    setStage('selection');
    scrollTopSmooth();
  };

  const handleReturnToCompletedStory = () => {
    setPeekMode(false);
    setOpenPeekIds([]);
    setStage('complete');
    scrollTopSmooth();
  };

  const handleEditStory = () => {
    setCheckedOnce(false);
    setStage('writing');
    scrollTopSmooth();
  };

  const handleStartNewStory = () => {
    setSelectedEnvelope(null);
    setTitle('');
    setStory('');
    setCheckedOnce(false);
    setHasCompletedStory(false);
    setPeekMode(false);
    setOpenPeekIds([]);
    setOpeningId(null);
    setStage('selection');
    scrollTopSmooth();
  };

  const handleCopyStory = async (): Promise<boolean> => {
    const formatted = [
      title.trim(),
      '',
      story.trim(),
      '',
      `(${activeEnvelope.numberLabel} «${activeEnvelope.title}» — Майстерня різдвяних історій)`,
    ].join('\n');

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(formatted);
        return true;
      }
    } catch {
      // Fall back to hidden textarea copy below
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = formatted;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      return copied;
    } catch {
      return false;
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col text-[#2D231C]">
      <AmbientBackdrop />

      {/* Clean Minimal Header */}
      <header className="no-print relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-4 pt-9 pb-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={handleBackToEnvelopes}
          className="font-display text-lg font-bold tracking-tight text-[#2D231C] transition-colors hover:text-[#A42B2B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C48F2D] rounded-md sm:text-xl"
        >
          Майстерня різдвяних історій
        </button>

        {hasCompletedStory && stage === 'selection' && (
          <button
            type="button"
            onClick={handleReturnToCompletedStory}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#1B6B73]/30 bg-[#FFFDF9]/90 px-3.5 py-1.5 text-xs font-semibold text-[#14555C] transition-colors hover:bg-[#E8F3F4] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C48F2D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>До моєї історії</span>
          </button>
        )}
      </header>

      {/* Main Content Stages */}
      <main className="relative z-20 flex flex-1 flex-col justify-center">
        {stage === 'selection' && (
          <section className="stage-reveal mx-auto w-full max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-10 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="text-xs font-semibold tracking-wide text-[#1B6B73]">
                {peekMode
                  ? 'Огляд чарівних конвертів'
                  : 'Різдвяна творча вправа'}
              </div>

              <h1 className="font-display mt-3 text-3xl font-bold leading-tight text-[#2D231C] sm:text-5xl [text-wrap:balance]">
                {peekMode
                  ? 'Інші таємниці різдвяної майстерні'
                  : 'Майстерня різдвяних історій'}
              </h1>

              {/* Subtle golden ornament divider */}
              <div
                aria-hidden="true"
                className="mx-auto mt-5 flex w-36 items-center gap-3 text-[#C48F2D]"
              >
                <span className="h-px flex-1 bg-[#C48F2D]/40" />
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
                </svg>
                <span className="h-px flex-1 bg-[#C48F2D]/40" />
              </div>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#5C4B3E] sm:text-lg">
                {peekMode
                  ? 'Ти вже створив/створила власну чудову історію! Натисни на будь-який конверт, щоб переглянути його слова — писати нову історію необов’язково.'
                  : 'Три чарівні конверти чекають на тебе! У кожному заховані слова, з яких можна створити власну різдвяну історію. Обери лише один конверт і відкрий свою маленьку таємницю!'}
              </p>
            </div>

            {/* Three Magic Envelopes Grid */}
            <div className="mt-14 grid grid-cols-1 items-start gap-12 md:grid-cols-3 md:gap-8 lg:gap-12">
              {STORY_ENVELOPES.map((envelope) => (
                <MagicEnvelope
                  key={envelope.id}
                  envelope={envelope}
                  isOpening={openingId === envelope.id}
                  isOpenPeek={openPeekIds.includes(envelope.id)}
                  peekMode={peekMode}
                  isAuthoredEnvelope={
                    hasCompletedStory && selectedEnvelope?.id === envelope.id
                  }
                  onSelect={handleSelectEnvelope}
                  onWriteFromPeek={handleWriteFromPeek}
                  disabled={openingId !== null && openingId !== envelope.id}
                />
              ))}
            </div>
          </section>
        )}

        {stage === 'writing' && selectedEnvelope && (
          <StoryWorkshop
            envelope={selectedEnvelope}
            title={title}
            story={story}
            validation={validation}
            checkedOnce={checkedOnce}
            onTitleChange={setTitle}
            onStoryChange={setStory}
            onCheckStory={handleCheckStory}
            onBackToEnvelopes={handleBackToEnvelopes}
          />
        )}

        {stage === 'complete' && selectedEnvelope && (
          <CompletionView
            envelope={selectedEnvelope}
            title={title}
            story={story}
            sentenceCount={validation.sentenceCount}
            onCopyStory={handleCopyStory}
            onBrowseOtherEnvelopes={handleBrowseOtherEnvelopes}
            onEditStory={handleEditStory}
            onStartNewStory={handleStartNewStory}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="no-print relative z-20 mx-auto w-full max-w-6xl px-4 pb-8 pt-4 text-center text-xs text-[#7C6A5B] sm:px-6 lg:px-8">
        <span>Різдвяна творча вправа для учнів початкової школи</span>
        <span aria-hidden="true" className="mx-2">·</span>
        <span>Головний автор кожної історії — дитина</span>
      </footer>
    </div>
  );
}
