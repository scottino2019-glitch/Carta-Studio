export type PageFormat = 'a4-portrait' | 'a4-landscape' | 'a5-portrait' | 'letter-portrait';

export type PaperStyle =
  | 'blank'
  | 'lined'
  | 'grid'
  | 'dots'
  | 'chalkboard'
  | 'kraft'
  | 'pastel-wash';

export type SheetBorderStyle = 'none' | 'simple' | 'double' | 'rounded' | 'chalk-frame';

export interface SheetConfig {
  format: PageFormat;
  paperStyle: PaperStyle;
  backgroundColor: string;
  secondaryBgColor: string;
  patternColor: string;
  patternOpacity: number;
  patternSize: number;
  showMarginLine: boolean;
  showHolePunches: boolean;
  borderStyle: SheetBorderStyle;
  borderColor: string;
}

export type ElementType =
  | 'text'
  | 'postit'
  | 'calendar'
  | 'weekly'
  | 'daily'
  | 'habit'
  | 'todo'
  | 'notebook-box'
  | 'bubble'
  | 'emoji'
  | 'washi';

export type PostItVariant = 'classic' | 'taped' | 'pinned' | 'chalk' | 'torn';

export type BubbleShape =
  | 'cloud'
  | 'thought'
  | 'speech-round'
  | 'speech-square'
  | 'ribbon'
  | 'star'
  | 'heart';

export type CheckStyle = 'square' | 'circle' | 'heart' | 'star';

export type WashiPattern = 'solid' | 'stripes' | 'dots' | 'grid' | 'hearts';

export interface TodoItem {
  id: string;
  text: string;
  checked: boolean;
}

export interface HabitRow {
  id: string;
  name: string;
  checks: boolean[];
}

export interface PlannerElement {
  id: string;
  type: ElementType;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  zIndex: number;
  locked: boolean;
  opacity: number;

  // Typography
  fontFamily: string;
  fontSize: number;
  fontColor: string;
  fontWeight: 'normal' | 'bold';
  fontStyle: 'normal' | 'italic';
  textAlign: 'left' | 'center' | 'right';

  // Surface
  bgColor: string;
  borderColor: string;
  borderWidth: number;
  accentColor: string;
  headerBgColor?: string;
  headerTextColor?: string;

  // Type-specific payloads
  textContent?: string;
  textDecoration?: 'none' | 'underline' | 'highlight';

  postitData?: {
    variant: PostItVariant;
    tapeColor: string;
    pinColor: string;
    text: string;
  };

  calendarData?: {
    month: number; // 0-11
    year: number;
    startMonday: boolean;
    showHeaderBanner: boolean;
    entries: Record<number, string>;
  };

  weeklyData?: {
    title: string;
    layout: 'grid' | 'rows';
    days: Record<string, string>;
  };

  dailyData?: {
    title: string;
    startHour: number;
    endHour: number;
    entries: Record<string, string>;
  };

  habitData?: {
    title: string;
    daysCount: number;
    habits: HabitRow[];
  };

  todoData?: {
    title: string;
    checkStyle: CheckStyle;
    items: TodoItem[];
  };

  notebookBoxData?: {
    title: string;
    pattern: 'lined' | 'grid' | 'dots';
    text: string;
  };

  bubbleData?: {
    shape: BubbleShape;
    text: string;
    strokeStyle: 'solid' | 'dashed';
  };

  emojiData?: {
    emoji: string;
    shadow: boolean;
  };

  washiData?: {
    pattern: WashiPattern;
    secondaryColor: string;
  };
}

export interface PlannerProject {
  id: string;
  name: string;
  updatedAt: number;
  sheet: SheetConfig;
  elements: PlannerElement[];
}
