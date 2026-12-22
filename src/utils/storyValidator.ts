import { type StoryEnvelope } from '../data/envelopes';

export const MAX_SENTENCES = 5;

const UKR_WORD_CHAR = 'а-яіїєґ';

/**
 * Normalizes Ukrainian apostrophes and casing for reliable matching.
 */
function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[’ʼ`´]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Splits text into Ukrainian word tokens with their sentence index
 * so phrase checks tolerate natural grammar and word order without false matches.
 */
function tokenizeBySentence(text: string): string[][] {
  const normalized = normalizeText(text);
  if (!normalized) return [];

  const masked = maskAbbreviations(normalized);
  const rawSentences = masked.split(/[.!?…]+/);
  const result: string[][] = [];

  for (const s of rawSentences) {
    const cleaned = s.replace(/__DOT__/g, '.');
    const tokens = cleaned.match(new RegExp(`[${UKR_WORD_CHAR}a-z0-9'-]+`, 'gi'));
    if (tokens && tokens.length > 0) {
      result.push(tokens.map((t) => t.replace(/^-+|-+$/g, '')).filter(Boolean));
    }
  }
  return result;
}

/**
 * Masks common Ukrainian abbreviations so they are not counted as separate sentences.
 */
function maskAbbreviations(text: string): string {
  return text
    .replace(/(^|\s)(р|м|с|вул|ім|просп|пров|кв|буд|ст|див|пор|обл|р-н|т\.?\s?д|т\.?\s?ін|н\.?\s?е|св)\./gi, '$1$2__DOT__')
    .replace(/(\d)\.(\d)/g, '$1__DOT__$2');
}

/**
 * Counts sentences in a Ukrainian story draft.
 */
export function countSentences(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;

  const masked = maskAbbreviations(trimmed);
  const segments = masked.split(/[.!?…]+/);
  let count = 0;

  for (const segment of segments) {
    const restored = segment.replace(/__DOT__/g, '.');
    if (/[a-zA-Zа-яА-ЯіїєґІЇЄҐ0-9]/.test(restored)) {
      count += 1;
    }
  }
  return count;
}

function tokensHaveNear(
  sentence: string[],
  patterns: RegExp[],
  maxSpan: number
): boolean {
  const positions: number[][] = patterns.map((pattern) => {
    const hits: number[] = [];
    sentence.forEach((tok, idx) => {
      if (pattern.test(tok)) hits.push(idx);
    });
    return hits;
  });

  if (positions.some((p) => p.length === 0)) return false;
  if (patterns.length === 1) return true;

  // Check if there is a choice of one index per pattern within maxSpan
  const search = (groupIdx: number, minPos: number, maxPos: number): boolean => {
    if (groupIdx === positions.length) {
      return maxPos - minPos <= maxSpan;
    }
    for (const pos of positions[groupIdx]) {
      const nextMin = Math.min(minPos, pos);
      const nextMax = Math.max(maxPos, pos);
      if (nextMax - nextMin <= maxSpan && search(groupIdx + 1, nextMin, nextMax)) {
        return true;
      }
    }
    return false;
  };

  for (const firstPos of positions[0]) {
    if (search(1, firstPos, firstPos)) return true;
  }
  return false;
}

/**
 * Checks whether a single magic word or phrase appears in the story (including inflected Ukrainian forms).
 */
export function isWordUsedInStory(wordId: string, story: string): boolean {
  const normalized = normalizeText(story);
  if (!normalized) return false;

  const sentences = tokenizeBySentence(story);

  switch (wordId) {
    case 'zoria':
      return sentences.some((s) =>
        s.some((t) =>
          /^(?:зор[яіїюе]|зорею|зорей|зорям|зорями|зорях|зореньк[а-яіїєґ]*|зороньк[а-яіїєґ]*|зорь)$/i.test(
            t
          )
        )
      );

    case 'snihova-kulia':
      return sentences.some((s) =>
        tokensHaveNear(
          s,
          [/^снігов[а-яіїєґ]*$/i, /^кул(?:я|і|ю|ею|ь|ям|ями|ях)$/i],
          4
        )
      );

    case 'charivnyi-kliuch':
      return sentences.some((s) =>
        tokensHaveNear(
          s,
          [/^чарівн(?!ик|иц)[а-яіїєґ]*$/i, /^ключ(?:а|у|ем|еві|і|ів|ам|ами|ах)?$/i],
          4
        )
      );

    case 'koliada':
      return sentences.some((s) =>
        s.some((t) => /^коляд[а-яіїєґ]*$/i.test(t))
      );

    case 'pampukh':
      return sentences.some((s) =>
        s.some((t) => /^пампу(?:х|ш)[а-яіїєґ]*$/i.test(t))
      );

    case 'svichka':
      return sentences.some((s) =>
        s.some((t) => /^свіч(?:а|і|у|ею|к[а-яіїєґ]*|ок|ечк[а-яіїєґ]*|еньк[а-яіїєґ]*)$/i.test(t))
      );

    case 'zamerzlyi-hodynnyk':
      return sentences.some((s) =>
        tokensHaveNear(s, [/^замерзл[а-яіїєґ]*$/i, /^годинник[а-яіїєґ]*$/i], 4)
      );

    case 'lyst-bez-adresy':
      return sentences.some((s) =>
        tokensHaveNear(
          s,
          [/^лист(?!ок|оч)[а-яіїєґ]*$/i, /^без$/i, /^адрес[а-яіїєґ]*$/i],
          5
        )
      );

    case 'teplo-podaruvaty':
      // Accept both the exact phrase and natural child phrasing within the same sentence
      return sentences.some((s) => {
        const hasWarmth = s.some((t) => /^тепл[аоуеиі][а-яіїєґ]*$|^тепло$/i.test(t));
        const hasGive = s.some((t) => /^(?:по)?дар[уо][а-яіїєґ]*$/i.test(t));
        return hasWarmth && hasGive;
      });

    default:
      return false;
  }
}

export interface WordMatchStatus {
  wordId: string;
  label: string;
  insertText: string;
  hintExample: string;
  used: boolean;
}

export interface StoryValidationResult {
  isValid: boolean;
  sentenceCount: number;
  usedWordsCount: number;
  totalWordsCount: number;
  hasTitle: boolean;
  hasStory: boolean;
  withinSentenceLimit: boolean;
  wordStatuses: WordMatchStatus[];
  hints: string[];
}

export function validateStory(
  envelope: StoryEnvelope,
  title: string,
  story: string
): StoryValidationResult {
  const hasTitle = title.trim().length >= 2;
  const trimmedStory = story.trim();
  const hasStory = /[a-zA-Zа-яА-ЯіїєґІЇЄҐ]/.test(trimmedStory);
  const sentenceCount = countSentences(trimmedStory);
  const withinSentenceLimit = sentenceCount >= 1 && sentenceCount <= MAX_SENTENCES;

  const wordStatuses: WordMatchStatus[] = envelope.words.map((w) => ({
    wordId: w.id,
    label: w.label,
    insertText: w.insertText,
    hintExample: w.hintExample,
    used: isWordUsedInStory(w.id, trimmedStory),
  }));

  const usedWordsCount = wordStatuses.filter((w) => w.used).length;
  const totalWordsCount = wordStatuses.length;
  const missingWords = wordStatuses.filter((w) => !w.used);

  const hints: string[] = [];

  if (!hasTitle) {
    hints.push('Придумай для своєї історії назву та впиши її у поле зверху.');
  }

  if (!hasStory) {
    hints.push('Поле для історії ще порожнє — напиши, будь ласка, свою маленьку різдвяну казку.');
  } else if (sentenceCount > MAX_SENTENCES) {
    const excess = sentenceCount - MAX_SENTENCES;
    const wordForm =
      excess === 1 ? 'речення' : excess >= 2 && excess <= 4 ? 'речення' : 'речень';
    hints.push(
      `Зараз у твоїй історії ${sentenceCount} речень, а потрібно не більше ${MAX_SENTENCES}. Спробуй скоротити або об’єднати ${excess} ${wordForm}.`
    );
  }

  if (hasStory && missingWords.length > 0) {
    const names = missingWords.map((w) => `«${w.label}»`).join(', ');
    hints.push(
      missingWords.length === 1
        ? `Додай ще одне чарівне слово з конверта: ${names} (можна у будь-якій формі).`
        : `Додай, будь ласка, слова з конверта, яких ще бракує: ${names} (можна у будь-якій формі).`
    );
  }

  const isValid =
    hasTitle && hasStory && withinSentenceLimit && missingWords.length === 0;

  return {
    isValid,
    sentenceCount,
    usedWordsCount,
    totalWordsCount,
    hasTitle,
    hasStory,
    withinSentenceLimit,
    wordStatuses,
    hints,
  };
}

/**
 * Ukrainian plural form helper for «речення».
 */
export function formatSentenceCountLabel(count: number): string {
  return `${count} ${count === 1 ? 'речення' : count >= 2 && count <= 4 ? 'речення' : 'речень'}`;
}
