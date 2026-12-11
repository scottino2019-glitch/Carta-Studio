import {
  BubbleShape,
  PageFormat,
  PaperStyle,
  PlannerElement,
  PlannerProject,
  PostItVariant,
  SheetConfig,
  WashiPattern,
} from '../types/planner';

export const PAGE_DIMENSIONS: Record<
  PageFormat,
  { width: number; height: number; label: string; printSize: string }
> = {
  'a4-portrait': {
    width: 794,
    height: 1123,
    label: 'A4 Verticale (210 × 297 mm)',
    printSize: 'A4 portrait',
  },
  'a4-landscape': {
    width: 1123,
    height: 794,
    label: 'A4 Orizzontale (297 × 210 mm)',
    printSize: 'A4 landscape',
  },
  'a5-portrait': {
    width: 559,
    height: 794,
    label: 'A5 Verticale (148 × 210 mm)',
    printSize: 'A5 portrait',
  },
  'letter-portrait': {
    width: 816,
    height: 1056,
    label: 'Letter (216 × 279 mm)',
    printSize: 'letter portrait',
  },
};

export interface FontOption {
  name: string;
  family: string;
  category: 'Calligrafico' | 'Manoscritto' | 'Artistico' | 'Editoriale' | 'Pulito';
  sample: string;
}

export const PLANNER_FONTS: FontOption[] = [
  {
    name: 'Dancing Script',
    family: "'Dancing Script', cursive",
    category: 'Calligrafico',
    sample: 'Pianifica con stile',
  },
  {
    name: 'Sacramento',
    family: "'Sacramento', cursive",
    category: 'Calligrafico',
    sample: 'Appunti Eleganti',
  },
  {
    name: 'Satisfy',
    family: "'Satisfy', cursive",
    category: 'Calligrafico',
    sample: 'Settimana Creativa',
  },
  {
    name: 'Pacifico',
    family: "'Pacifico', cursive",
    category: 'Artistico',
    sample: 'Obiettivi del Mese',
  },
  {
    name: 'Caveat',
    family: "'Caveat', cursive",
    category: 'Manoscritto',
    sample: 'Nota veloce a mano',
  },
  {
    name: 'Patrick Hand',
    family: "'Patrick Hand', cursive",
    category: 'Manoscritto',
    sample: 'Diario & Quaderno',
  },
  {
    name: 'Amatic SC',
    family: "'Amatic SC', cursive",
    category: 'Artistico',
    sample: 'LAVAGNA CREATIVA',
  },
  {
    name: 'Playfair Display',
    family: "'Playfair Display', serif",
    category: 'Editoriale',
    sample: 'Calendario Mensile',
  },
  {
    name: 'Fraunces',
    family: "'Fraunces', serif",
    category: 'Editoriale',
    sample: 'Agenda Personale',
  },
  {
    name: 'Lora',
    family: "'Lora', serif",
    category: 'Editoriale',
    sample: 'Pensieri & Letture',
  },
  {
    name: 'Outfit',
    family: "'Outfit', sans-serif",
    category: 'Pulito',
    sample: 'Ordine & Chiarezza',
  },
  {
    name: 'Plus Jakarta Sans',
    family: "'Plus Jakarta Sans', sans-serif",
    category: 'Pulito',
    sample: 'Planner Moderno',
  },
];

export const PAPER_COLORS = [
  { name: 'Bianco Puro', color: '#FFFFFF', pattern: '#94A3B8' },
  { name: 'Avorio Caldo', color: '#FAF6EE', pattern: '#A89B84' },
  { name: 'Rosa Cipria', color: '#FDF2F4', pattern: '#D98A9C' },
  { name: 'Salvia Chiaro', color: '#F1F7F3', pattern: '#7BA88C' },
  { name: 'Carta da Zucchero', color: '#EFF6FC', pattern: '#7BA6D1' },
  { name: 'Lavanda Soft', color: '#F5F2FC', pattern: '#9D88CE' },
  { name: 'Burro Pastello', color: '#FEFBE8', pattern: '#C2B165' },
  { name: 'Pesca Morbido', color: '#FFF4ED', pattern: '#D49472' },
  { name: 'Kraft Naturale', color: '#DFC9A6', pattern: '#7D603B' },
  { name: 'Lavagna Ardesia', color: '#242A30', pattern: '#64748B' },
  { name: 'Lavagna Verde', color: '#1F3A2E', pattern: '#5A8772' },
  { name: 'Lavagna Blu Notte', color: '#1D293B', pattern: '#5E779C' },
];

export const INK_AND_ACCENT_COLORS = [
  '#1E2430',
  '#374151',
  '#FFFFFF',
  '#F9FAFB',
  '#DC2626',
  '#E11D48',
  '#D97706',
  '#CA8A04',
  '#16A34A',
  '#0D9488',
  '#2563EB',
  '#4F46E5',
  '#9333EA',
  '#7C2D12',
  '#FDE047',
  '#F9A8D4',
  '#93C5FD',
  '#86EFAC',
];

export const POSTIT_COLORS = [
  { name: 'Giallo Classico', bg: '#FFF59D', border: '#E6D972', text: '#292524' },
  { name: 'Rosa Pastello', bg: '#FBCFE8', border: '#F472B6', text: '#3B1228' },
  { name: 'Menta Fresca', bg: '#BBF7D0', border: '#4ADE80', text: '#143320' },
  { name: 'Azzurro Cielo', bg: '#BAE6FD', border: '#38BDF8', text: '#0F2C3D' },
  { name: 'Lavanda', bg: '#DDD6FE', border: '#A78BFA', text: '#2B1F4A' },
  { name: 'Pesca', bg: '#FED7AA', border: '#FB923C', text: '#431D08' },
  { name: 'Corallo', bg: '#FECACA', border: '#F87171', text: '#451212' },
  { name: 'Lavagna Gesso', bg: '#2C333A', border: '#E5E7EB', text: '#F8FAFC' },
];

export const EMOJI_CATEGORIES: { name: string; emojis: string[] }[] = [
  {
    name: 'Planner & Studio',
    emojis: ['📌', '📍', '📝', '✏️', '📅', '⏰', '✅', '⭐', '🌟', '💡', '🎯', '📚', '📖', '🔖', '📎', '✂️'],
  },
  {
    name: 'Meteo & Natura',
    emojis: ['☀️', '🌤️', '⛅', '🌧️', '❄️', '🌈', '🌸', '🌺', '🌻', '🌿', '🍀', '🌵', '🌙', '✨', '🦋', '🐝'],
  },
  {
    name: 'Umore & Cuori',
    emojis: ['😊', '🥳', '😎', '🥰', '😌', '💪', '🙌', '👏', '❤️', '🧡', '💛', '💚', '💙', '💜', '🤍', '💖'],
  },
  {
    name: 'Pausa & Viaggi',
    emojis: ['☕', '🍵', '🥐', '🍓', '🎂', '🎵', '🎨', '🧘', '🏃', '🚲', '✈️', '🏡', '🛍️', '🎁', '🎈', '🎉'],
  },
];

export const MONTH_NAMES_IT = [
  'Gennaio',
  'Febbraio',
  'Marzo',
  'Aprile',
  'Maggio',
  'Giugno',
  'Luglio',
  'Agosto',
  'Settembre',
  'Ottobre',
  'Novembre',
  'Dicembre',
];

export const WEEKDAYS_IT_MON = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica'];
export const WEEKDAYS_IT_SUN = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'];

export function uid(prefix = 'el'): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}_${Date.now().toString(36).slice(-4)}`;
}

export function createDefaultSheet(overrides?: Partial<SheetConfig>): SheetConfig {
  return {
    format: 'a4-portrait',
    paperStyle: 'blank',
    backgroundColor: '#FFFFFF',
    secondaryBgColor: '#EFF6FC',
    patternColor: '#94A3B8',
    patternOpacity: 0.85,
    patternSize: 28,
    showMarginLine: false,
    showHolePunches: false,
    borderStyle: 'none',
    borderColor: '#94A3B8',
    ...overrides,
  };
}

export function createEmptyProject(name = 'Foglio senza titolo'): PlannerProject {
  return {
    id: uid('proj'),
    name,
    updatedAt: Date.now(),
    sheet: createDefaultSheet(),
    elements: [],
  };
}

export function getLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return 1;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

export function isDarkColor(hex: string): boolean {
  return getLuminance(hex) < 0.45;
}

export function createElementFactory(
  type: PlannerElement['type'],
  zIndex: number,
  sheetIsDark: boolean,
  options?: {
    postitVariant?: PostItVariant;
    postitColors?: { bg: string; border: string; text: string };
    bubbleShape?: BubbleShape;
    emoji?: string;
    washiPattern?: WashiPattern;
    washiColor?: string;
    washiSecondary?: string;
    textPreset?: 'title' | 'body' | 'chalk';
  }
): PlannerElement {
  const defaultInk = sheetIsDark ? '#F8FAFC' : '#1E2430';
  const defaultSurface = sheetIsDark ? '#2B333C' : '#FFFFFF';
  const defaultBorder = sheetIsDark ? '#94A3B8' : '#334155';

  switch (type) {
    case 'text': {
      const isTitle = options?.textPreset === 'title';
      const isChalk = options?.textPreset === 'chalk' || sheetIsDark;
      return {
        id: uid('txt'),
        type: 'text',
        label: isTitle ? 'Titolo Calligrafico' : 'Testo Libero',
        x: 90,
        y: 65,
        width: isTitle ? 460 : 280,
        height: isTitle ? 80 : 90,
        rotation: 0,
        zIndex,
        locked: false,
        opacity: 1,
        fontFamily: isTitle ? "'Dancing Script', cursive" : isChalk ? "'Amatic SC', cursive" : "'Caveat', cursive",
        fontSize: isTitle ? 46 : 24,
        fontColor: defaultInk,
        fontWeight: isTitle ? 'bold' : 'normal',
        fontStyle: 'normal',
        textAlign: isTitle ? 'center' : 'left',
        bgColor: 'transparent',
        borderColor: 'transparent',
        borderWidth: 0,
        accentColor: '#FDE047',
        textContent: isTitle ? 'Il Mio Planner' : '',
        textDecoration: 'none',
      };
    }

    case 'postit': {
      const variant = options?.postitVariant ?? 'classic';
      const palette =
        options?.postitColors ??
        (variant === 'chalk'
          ? POSTIT_COLORS[7]
          : POSTIT_COLORS[0]);
      return {
        id: uid('postit'),
        type: 'postit',
        label: `Post-it (${variant})`,
        x: 120,
        y: 140,
        width: 195,
        height: 195,
        rotation: variant === 'classic' ? -2 : variant === 'taped' ? 2 : 0,
        zIndex,
        locked: false,
        opacity: 1,
        fontFamily: variant === 'chalk' ? "'Amatic SC', cursive" : "'Caveat', cursive",
        fontSize: variant === 'chalk' ? 26 : 23,
        fontColor: palette.text,
        fontWeight: 'normal',
        fontStyle: 'normal',
        textAlign: 'left',
        bgColor: palette.bg,
        borderColor: palette.border,
        borderWidth: variant === 'chalk' ? 2 : 1,
        accentColor: '#F472B6',
        postitData: {
          variant,
          tapeColor: '#93C5FD',
          pinColor: '#DC2626',
          text: '',
        },
      };
    }

    case 'calendar': {
      const now = new Date();
      return {
        id: uid('cal'),
        type: 'calendar',
        label: 'Calendario Mensile',
        x: 52,
        y: 120,
        width: 690,
        height: 540,
        rotation: 0,
        zIndex,
        locked: false,
        opacity: 1,
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: 16,
        fontColor: defaultInk,
        fontWeight: 'normal',
        fontStyle: 'normal',
        textAlign: 'left',
        bgColor: sheetIsDark ? '#2A333D' : '#FFFFFF',
        borderColor: sheetIsDark ? '#94A3B8' : '#334155',
        borderWidth: 1.5,
        accentColor: sheetIsDark ? '#3B82F6' : '#2563EB',
        calendarData: {
          month: now.getMonth(),
          year: now.getFullYear(),
          startMonday: true,
          showHeaderBanner: true,
          entries: {},
        },
      };
    }

    case 'weekly': {
      return {
        id: uid('week'),
        type: 'weekly',
        label: 'Planner Settimanale',
        x: 52,
        y: 130,
        width: 690,
        height: 460,
        rotation: 0,
        zIndex,
        locked: false,
        opacity: 1,
        fontFamily: "'Patrick Hand', cursive",
        fontSize: 18,
        fontColor: defaultInk,
        fontWeight: 'normal',
        fontStyle: 'normal',
        textAlign: 'left',
        bgColor: defaultSurface,
        borderColor: defaultBorder,
        borderWidth: 1.5,
        accentColor: '#0D9488',
        weeklyData: {
          title: 'Settimana dal ___ al ___',
          layout: 'grid',
          days: {
            Lunedì: '',
            Martedì: '',
            Mercoledì: '',
            Giovedì: '',
            Venerdì: '',
            Sabato: '',
            Domenica: '',
          },
        },
      };
    }

    case 'daily': {
      return {
        id: uid('day'),
        type: 'daily',
        label: 'Agenda Oraria',
        x: 60,
        y: 150,
        width: 340,
        height: 540,
        rotation: 0,
        zIndex,
        locked: false,
        opacity: 1,
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 17,
        fontColor: defaultInk,
        fontWeight: 'normal',
        fontStyle: 'normal',
        textAlign: 'left',
        bgColor: defaultSurface,
        borderColor: defaultBorder,
        borderWidth: 1.5,
        accentColor: '#4F46E5',
        dailyData: {
          title: 'Programma del Giorno',
          startHour: 8,
          endHour: 20,
          entries: {},
        },
      };
    }

    case 'habit': {
      return {
        id: uid('habit'),
        type: 'habit',
        label: 'Habit Tracker',
        x: 70,
        y: 690,
        width: 440,
        height: 220,
        rotation: 0,
        zIndex,
        locked: false,
        opacity: 1,
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: 16,
        fontColor: defaultInk,
        fontWeight: 'normal',
        fontStyle: 'normal',
        textAlign: 'left',
        bgColor: defaultSurface,
        borderColor: defaultBorder,
        borderWidth: 1.5,
        accentColor: '#16A34A',
        habitData: {
          title: 'Abitudini della Settimana',
          daysCount: 7,
          habits: [
            { id: uid('hb'), name: '', checks: Array(7).fill(false) },
            { id: uid('hb'), name: '', checks: Array(7).fill(false) },
            { id: uid('hb'), name: '', checks: Array(7).fill(false) },
            { id: uid('hb'), name: '', checks: Array(7).fill(false) },
          ],
        },
      };
    }

    case 'todo': {
      return {
        id: uid('todo'),
        type: 'todo',
        label: 'Lista Cose da Fare',
        x: 420,
        y: 160,
        width: 280,
        height: 310,
        rotation: 0,
        zIndex,
        locked: false,
        opacity: 1,
        fontFamily: "'Caveat', cursive",
        fontSize: 21,
        fontColor: '#1E2430',
        fontWeight: 'normal',
        fontStyle: 'normal',
        textAlign: 'left',
        bgColor: '#FFFFFF',
        borderColor: '#94A3B8',
        borderWidth: 1.5,
        accentColor: '#E11D48',
        headerBgColor: '#E11D48',
        headerTextColor: '#FFFFFF',
        todoData: {
          title: 'Da Fare',
          checkStyle: 'square',
          items: [
            { id: uid('td'), text: '', checked: false },
            { id: uid('td'), text: '', checked: false },
            { id: uid('td'), text: '', checked: false },
            { id: uid('td'), text: '', checked: false },
            { id: uid('td'), text: '', checked: false },
          ],
        },
      };
    }

    case 'notebook-box': {
      return {
        id: uid('nb'),
        type: 'notebook-box',
        label: 'Riquadro Quaderno',
        x: 80,
        y: 660,
        width: 340,
        height: 270,
        rotation: 0,
        zIndex,
        locked: false,
        opacity: 1,
        fontFamily: "'Patrick Hand', cursive",
        fontSize: 19,
        fontColor: '#1E2430',
        fontWeight: 'normal',
        fontStyle: 'normal',
        textAlign: 'left',
        bgColor: '#FFFDF7',
        borderColor: '#94A3B8',
        borderWidth: 1.5,
        accentColor: '#0D9488',
        headerBgColor: '#0D9488',
        headerTextColor: '#FFFFFF',
        notebookBoxData: {
          title: 'Note & Appunti',
          pattern: 'lined',
          text: '',
        },
      };
    }

    case 'bubble': {
      const shape = options?.bubbleShape ?? 'cloud';
      const shapeLabels: Record<BubbleShape, string> = {
        cloud: 'Nuvola',
        thought: 'Nuvola Pensiero',
        'speech-round': 'Fumetto Tondo',
        'speech-square': 'Fumetto Riquadro',
        ribbon: 'Nastro / Banner',
        star: 'Stella',
        heart: 'Cuore',
      };
      return {
        id: uid('bub'),
        type: 'bubble',
        label: shapeLabels[shape],
        x: 220,
        y: 220,
        width: shape === 'ribbon' ? 320 : 230,
        height: shape === 'ribbon' ? 88 : 175,
        rotation: 0,
        zIndex,
        locked: false,
        opacity: 1,
        fontFamily: "'Caveat', cursive",
        fontSize: 22,
        fontColor: '#1E2430',
        fontWeight: 'bold',
        fontStyle: 'normal',
        textAlign: 'center',
        bgColor: shape === 'ribbon' ? '#FDE68A' : shape === 'heart' ? '#FECDD3' : '#EFF6FF',
        borderColor: shape === 'ribbon' ? '#D97706' : shape === 'heart' ? '#E11D48' : '#3B82F6',
        borderWidth: 2.5,
        accentColor: '#60A5FA',
        bubbleData: {
          shape,
          text: '',
          strokeStyle: 'solid',
        },
      };
    }

    case 'emoji': {
      return {
        id: uid('emo'),
        type: 'emoji',
        label: `Emoji ${options?.emoji ?? '⭐'}`,
        x: 340,
        y: 300,
        width: 72,
        height: 72,
        rotation: -6,
        zIndex,
        locked: false,
        opacity: 1,
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: 52,
        fontColor: '#1E2430',
        fontWeight: 'normal',
        fontStyle: 'normal',
        textAlign: 'center',
        bgColor: 'transparent',
        borderColor: 'transparent',
        borderWidth: 0,
        accentColor: '#F59E0B',
        emojiData: {
          emoji: options?.emoji ?? '⭐',
          shadow: true,
        },
      };
    }

    case 'washi': {
      return {
        id: uid('washi'),
        type: 'washi',
        label: 'Nastro Washi Tape',
        x: 240,
        y: 120,
        width: 150,
        height: 34,
        rotation: -12,
        zIndex,
        locked: false,
        opacity: 0.88,
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: 12,
        fontColor: '#1E2430',
        fontWeight: 'normal',
        fontStyle: 'normal',
        textAlign: 'center',
        bgColor: options?.washiColor ?? '#F9A8D4',
        borderColor: 'transparent',
        borderWidth: 0,
        accentColor: '#FFFFFF',
        washiData: {
          pattern: options?.washiPattern ?? 'stripes',
          secondaryColor: options?.washiSecondary ?? '#FFFFFF',
        },
      };
    }
  }
}

export function getPaperBackgroundStyle(sheet: SheetConfig): {
  backgroundColor: string;
  backgroundImage?: string;
  backgroundSize?: string;
  backgroundPosition?: string;
} {
  const { paperStyle, backgroundColor, secondaryBgColor, patternColor, patternOpacity, patternSize } = sheet;

  const rgbaPattern = hexToRgba(patternColor, patternOpacity);

  if (paperStyle === 'lined') {
    const lineWidth = 1.5;
    return {
      backgroundColor,
      backgroundImage: `linear-gradient(to bottom, transparent 0, transparent ${patternSize - lineWidth}px, ${rgbaPattern} ${patternSize - lineWidth}px, ${rgbaPattern} ${patternSize}px)`,
      backgroundSize: `100% ${patternSize}px`,
    };
  }

  if (paperStyle === 'grid') {
    const lineWidth = 1.5;
    return {
      backgroundColor,
      backgroundImage: `linear-gradient(to right, ${rgbaPattern} 0, ${rgbaPattern} ${lineWidth}px, transparent ${lineWidth}px), linear-gradient(to bottom, ${rgbaPattern} 0, ${rgbaPattern} ${lineWidth}px, transparent ${lineWidth}px)`,
      backgroundSize: `${patternSize}px ${patternSize}px`,
    };
  }

  if (paperStyle === 'dots') {
    return {
      backgroundColor,
      backgroundImage: `radial-gradient(circle, ${rgbaPattern} 1.7px, transparent 2px)`,
      backgroundSize: `${patternSize}px ${patternSize}px`,
    };
  }

  if (paperStyle === 'pastel-wash') {
    return {
      backgroundColor,
      backgroundImage: `radial-gradient(circle at 18% 15%, ${hexToRgba(secondaryBgColor, 0.85)} 0%, transparent 55%), radial-gradient(circle at 82% 85%, ${hexToRgba(secondaryBgColor, 0.7)} 0%, transparent 55%)`,
    };
  }

  return { backgroundColor };
}

export function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return `rgba(148, 163, 184, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export const STARTER_TEMPLATES: {
  id: string;
  title: string;
  subtitle: string;
  create: () => PlannerProject;
}[] = [
  {
    id: 'blank',
    title: 'Foglio Vuoto',
    subtitle: 'Inizia da zero con la massima libertà creativa',
    create: () => createEmptyProject('Foglio senza titolo'),
  },
  {
    id: 'chalkboard-postit',
    title: 'Lavagna con Post-it & Nuvole',
    subtitle: 'Sfondo ardesia effetto gesso, post-it colorati e nuvole pensiero',
    create: () => {
      const sheet = createDefaultSheet({
        format: 'a4-portrait',
        paperStyle: 'chalkboard',
        backgroundColor: '#242A30',
        patternColor: '#64748B',
        borderStyle: 'chalk-frame',
        borderColor: '#E2E8F0',
      });
      const title = createElementFactory('text', 10, true, { textPreset: 'title' });
      title.x = 70;
      title.y = 42;
      title.width = 654;
      title.height = 75;
      title.fontFamily = "'Amatic SC', cursive";
      title.fontSize = 54;
      title.textContent = 'LA MIA LAVAGNA DELLA SETTIMANA';

      const weekly = createElementFactory('weekly', 5, true);
      weekly.x = 52;
      weekly.y = 140;
      weekly.width = 690;
      weekly.height = 420;
      weekly.bgColor = 'rgba(30, 38, 46, 0.65)';
      weekly.borderColor = '#CBD5E1';
      weekly.accentColor = '#38BDF8';

      const p1 = createElementFactory('postit', 22, true, {
        postitVariant: 'taped',
        postitColors: POSTIT_COLORS[0],
      });
      p1.x = 65;
      p1.y = 605;
      p1.rotation = -3;
      p1.postitData!.text = 'Priorità:\n• Finire progetto\n• Prenotare visita';

      const p2 = createElementFactory('postit', 23, true, {
        postitVariant: 'pinned',
        postitColors: POSTIT_COLORS[1],
      });
      p2.x = 295;
      p2.y = 615;
      p2.rotation = 2;
      p2.postitData!.text = 'Spesa:\n• Caffè\n• Quaderni nuovi\n• Frutta';

      const cloud = createElementFactory('bubble', 24, true, { bubbleShape: 'cloud' });
      cloud.x = 515;
      cloud.y = 605;
      cloud.width = 225;
      cloud.height = 175;
      cloud.bgColor = '#2C3540';
      cloud.borderColor = '#F8FAFC';
      cloud.fontColor = '#F8FAFC';
      cloud.bubbleData!.text = 'Idea creativa!\nNon dimenticare ✨';
      cloud.bubbleData!.strokeStyle = 'dashed';

      const e1 = createElementFactory('emoji', 30, true, { emoji: '📌' });
      e1.x = 640;
      e1.y = 48;
      e1.width = 54;
      e1.height = 54;

      const e2 = createElementFactory('emoji', 31, true, { emoji: '🌟' });
      e2.x = 82;
      e2.y = 50;
      e2.width = 52;
      e2.height = 52;

      return {
        id: uid('proj'),
        name: 'Lavagna Settimanale',
        updatedAt: Date.now(),
        sheet,
        elements: [weekly, title, p1, p2, cloud, e1, e2],
      };
    },
  },
  {
    id: 'notebook-monthly',
    title: 'Quaderno & Calendario Mensile',
    subtitle: 'Foglio a quadretti con calendario scrivibile, post-it ed emoji',
    create: () => {
      const sheet = createDefaultSheet({
        format: 'a4-portrait',
        paperStyle: 'grid',
        backgroundColor: '#FAF6EE',
        patternColor: '#C5BBA8',
        patternOpacity: 0.55,
        patternSize: 24,
        showMarginLine: true,
        showHolePunches: true,
      });

      const title = createElementFactory('text', 10, false, { textPreset: 'title' });
      title.x = 90;
      title.y = 40;
      title.width = 614;
      title.height = 70;
      title.fontFamily = "'Dancing Script', cursive";
      title.fontSize = 48;
      title.fontColor = '#7C2D12';
      title.textContent = 'Pianificazione del Mese';

      const cal = createElementFactory('calendar', 4, false);
      cal.x = 76;
      cal.y = 125;
      cal.width = 668;
      cal.height = 510;
      cal.accentColor = '#D97706';
      cal.borderColor = '#B45309';

      const nb = createElementFactory('notebook-box', 6, false);
      nb.x = 76;
      nb.y = 660;
      nb.width = 390;
      nb.height = 285;
      nb.accentColor = '#0D9488';

      const postit = createElementFactory('postit', 25, false, {
        postitVariant: 'classic',
        postitColors: POSTIT_COLORS[2],
      });
      postit.x = 510;
      postit.y = 690;
      postit.rotation = 3;
      postit.postitData!.text = 'Obiettivo del mese:\nPrendersi tempo per sé 🌿';

      const washi = createElementFactory('washi', 26, false, {
        washiPattern: 'dots',
        washiColor: '#FDBA74',
        washiSecondary: '#FFFFFF',
      });
      washi.x = 535;
      washi.y = 672;
      washi.rotation = -8;

      const star = createElementFactory('emoji', 28, false, { emoji: '🌸' });
      star.x = 670;
      star.y = 52;
      star.width = 56;
      star.height = 56;

      return {
        id: uid('proj'),
        name: 'Quaderno Mensile',
        updatedAt: Date.now(),
        sheet,
        elements: [cal, nb, title, postit, washi, star],
      };
    },
  },
];
