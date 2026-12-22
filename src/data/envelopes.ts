import miracleEnvelopeArt from '../assets/images/miracle_envelope_art_1797963342325.jpg';
import cozyEnvelopeArt from '../assets/images/cozy_envelope_art_1797963342556.jpg';
import mysteryEnvelopeArt from '../assets/images/mystery_envelope_art_1797963344222.jpg';

export interface StoryWord {
  id: string;
  label: string;
  insertText: string;
  hintExample: string;
}

export type EnvelopeAccent = 'red' | 'gold' | 'turquoise';

export interface StoryEnvelope {
  id: 1 | 2 | 3;
  numberLabel: string;
  title: string;
  shortNote: string;
  accent: EnvelopeAccent;
  imagePath: string;
  imageAlt: string;
  words: StoryWord[];
  palette: {
    paperBase: string;
    paperFlap: string;
    paperPocket: string;
    paperInner: string;
    border: string;
    sealBg: string;
    sealRing: string;
    accentText: string;
    accentSoft: string;
    accentSolid: string;
  };
}

export const STORY_ENVELOPES: StoryEnvelope[] = [
  {
    id: 1,
    numberLabel: 'Конверт № 1',
    title: 'Різдвяне диво',
    shortNote: 'Сяйво ночі, зимова казка і таємничий замок',
    accent: 'red',
    imagePath: miracleEnvelopeArt,
    imageAlt: 'Ілюстрація: золота різдвяна зоря, скляна снігова куля та чарівний ключ',
    words: [
      {
        id: 'zoria',
        label: 'Зоря',
        insertText: 'зоря',
        hintExample: 'зоря, зорі, зорю, зорею',
      },
      {
        id: 'snihova-kulia',
        label: 'Снігова куля',
        insertText: 'снігова куля',
        hintExample: 'снігова куля, снігової кулі, снігову кулю',
      },
      {
        id: 'charivnyi-kliuch',
        label: 'Чарівний ключ',
        insertText: 'чарівний ключ',
        hintExample: 'чарівний ключ, чарівного ключа, чарівним ключем',
      },
    ],
    palette: {
      paperBase: '#FCF6EC',
      paperFlap: '#F4E8D4',
      paperPocket: '#F9F0E1',
      paperInner: '#FFFDF8',
      border: 'rgba(164, 43, 43, 0.24)',
      sealBg: '#A42B2B',
      sealRing: '#E4BA66',
      accentText: '#8C2323',
      accentSoft: '#F9ECEB',
      accentSolid: '#A42B2B',
    },
  },
  {
    id: 2,
    numberLabel: 'Конверт № 2',
    title: 'Затишна історія',
    shortNote: 'Тепле світло, святкова пісня й аромат домашньої випічки',
    accent: 'gold',
    imagePath: cozyEnvelopeArt,
    imageAlt: 'Ілюстрація: воскова свічка, тарілка з пампухами та колядницький ліхтар',
    words: [
      {
        id: 'koliada',
        label: 'Коляда',
        insertText: 'коляда',
        hintExample: 'коляда, коляди, коляду, колядкою',
      },
      {
        id: 'pampukh',
        label: 'Пампух',
        insertText: 'пампух',
        hintExample: 'пампух, пампуха, пампухи, пампушками',
      },
      {
        id: 'svichka',
        label: 'Свічка',
        insertText: 'свічка',
        hintExample: 'свічка, свічки, свічку, свічкою',
      },
    ],
    palette: {
      paperBase: '#FBF5E8',
      paperFlap: '#F0E3C7',
      paperPocket: '#F7ECD5',
      paperInner: '#FFFDF8',
      border: 'rgba(196, 143, 45, 0.34)',
      sealBg: '#BA8424',
      sealRing: '#F4DFB0',
      accentText: '#8E6215',
      accentSoft: '#FBF2DC',
      accentSolid: '#B07B1E',
    },
  },
  {
    id: 3,
    numberLabel: 'Конверт № 3',
    title: 'Таємниця Різдва',
    shortNote: 'Загадка часу, несподівана звістка і доброта серця',
    accent: 'turquoise',
    imagePath: mysteryEnvelopeArt,
    imageAlt: 'Ілюстрація: замерзлий кишеньковий годинник, лист без адреси та тепле сяйво',
    words: [
      {
        id: 'zamerzlyi-hodynnyk',
        label: 'Замерзлий годинник',
        insertText: 'замерзлий годинник',
        hintExample: 'замерзлий годинник, замерзлого годинника',
      },
      {
        id: 'lyst-bez-adresy',
        label: 'Лист без адреси',
        insertText: 'лист без адреси',
        hintExample: 'лист без адреси, листа без адреси',
      },
      {
        id: 'teplo-podaruvaty',
        label: 'Тепло, яке можна подарувати',
        insertText: 'тепло, яке можна подарувати',
        hintExample: 'тепло, яке можна подарувати, або подарувати тепло',
      },
    ],
    palette: {
      paperBase: '#F2F7F6',
      paperFlap: '#E1ECEA',
      paperPocket: '#EBF3F2',
      paperInner: '#FDFEFE',
      border: 'rgba(27, 107, 115, 0.25)',
      sealBg: '#1B6B73',
      sealRing: '#E4C06E',
      accentText: '#14555C',
      accentSoft: '#E6F2F3',
      accentSolid: '#1B6B73',
    },
  },
];
