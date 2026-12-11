import React, { useState } from 'react';
import {
  Calendar,
  Cloud,
  FileText,
  Grid3X3,
  Heart,
  ListChecks,
  MessageCircle,
  NotebookPen,
  Search,
  Smile,
  Sparkles,
  SquareCheck,
  Star,
  StickyNote,
  Type,
} from 'lucide-react';
import {
  EMOJI_CATEGORIES,
  PAPER_COLORS,
  POSTIT_COLORS,
  isDarkColor,
} from '../data/presets';
import {
  BubbleShape,
  PageFormat,
  PaperStyle,
  PlannerElement,
  PostItVariant,
  SheetConfig,
  WashiPattern,
} from '../types/planner';

interface Props {
  sheet: SheetConfig;
  onUpdateSheet: (patch: Partial<SheetConfig>) => void;
  onAddElement: (
    type: PlannerElement['type'],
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
  ) => void;
  onOpenTemplates: () => void;
}

type MenuTab = 'foglio' | 'calendari' | 'postit' | 'nuvole' | 'emoji';

export const LeftMenu: React.FC<Props> = ({
  sheet,
  onUpdateSheet,
  onAddElement,
  onOpenTemplates,
}) => {
  const [activeTab, setActiveTab] = useState<MenuTab>('foglio');
  const [emojiSearch, setEmojiSearch] = useState('');

  const tabs: { id: MenuTab; label: string; icon: React.ReactNode }[] = [
    { id: 'foglio', label: 'Foglio', icon: <FileText className="w-4 h-4" /> },
    { id: 'calendari', label: 'Calendari', icon: <Calendar className="w-4 h-4" /> },
    { id: 'postit', label: 'Post-it', icon: <StickyNote className="w-4 h-4" /> },
    { id: 'nuvole', label: 'Nuvole & Testi', icon: <Cloud className="w-4 h-4" /> },
    { id: 'emoji', label: 'Emoji', icon: <Smile className="w-4 h-4" /> },
  ];

  const paperStyles: { id: PaperStyle; label: string; desc: string }[] = [
    { id: 'blank', label: 'Foglio Liscio', desc: 'Pulito o tinta unita' },
    { id: 'lined', label: 'Quaderno Righe', desc: 'Linee orizzontali classiche' },
    { id: 'grid', label: 'Quaderno Quadretti', desc: 'Griglia per appunti e schemi' },
    { id: 'dots', label: 'Puntinato (Bullet)', desc: 'Punti leggeri per disegnare' },
    { id: 'chalkboard', label: 'Lavagna Gesso', desc: 'Effetto ardesia per gessi' },
    { id: 'kraft', label: 'Carta Kraft', desc: 'Effetto cartoncino caldo' },
    { id: 'pastel-wash', label: 'Sfumatura Acquerello', desc: 'Tocco morbido sfumato' },
  ];

  const applyPaperColor = (c: (typeof PAPER_COLORS)[number]) => {
    const dark = isDarkColor(c.color);
    onUpdateSheet({
      backgroundColor: c.color,
      patternColor: c.pattern,
      paperStyle: dark && sheet.paperStyle === 'blank' ? 'chalkboard' : sheet.paperStyle,
    });
  };

  return (
    <aside className="w-[290px] xl:w-[310px] shrink-0 bg-[#dfe3ea] border-r border-[#bcc3cf] flex flex-col h-full min-h-0 select-none no-print">
      {/* Category Selector Grid */}
      <div className="p-3 border-b border-[#bcc3cf] bg-[#d5dae3] shrink-0">
        <div className="grid grid-cols-2 gap-1.5">
          {tabs.map((tab, idx) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  idx === 4 ? 'col-span-2 justify-center' : ''
                } ${
                  active
                    ? 'bg-[#343b46] text-[#f4f6f9] shadow-sm'
                    : 'bg-[#eceff4] text-[#1c222d] hover:bg-[#e1e5ed] border border-[#c6cdd8]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Tab Content */}
      <div className="flex-1 min-h-0 overflow-y-auto studio-scroll p-4 pb-10 space-y-5">
        {activeTab === 'foglio' && (
          <>
            <div>
              <h3 className="text-base font-bold text-[#1c222d] mb-2.5">Formato Stampa</h3>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'a4-portrait', label: 'A4 Verticale' },
                    { id: 'a4-landscape', label: 'A4 Orizzontale' },
                    { id: 'a5-portrait', label: 'A5 Verticale' },
                    { id: 'letter-portrait', label: 'Letter USA' },
                  ] as { id: PageFormat; label: string }[]
                ).map((fmt) => (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => onUpdateSheet({ format: fmt.id })}
                    className={`px-3 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer text-left ${
                      sheet.format === fmt.id
                        ? 'bg-[#2b6cb0] text-white border-[#2b6cb0]'
                        : 'bg-[#eceff4] text-[#1c222d] border-[#c2c9d6] hover:bg-white'
                    }`}
                  >
                    {fmt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-base font-bold text-[#1c222d] mb-2.5">Stile del Foglio</h3>
              <div className="space-y-2">
                {paperStyles.map((ps) => {
                  const active = sheet.paperStyle === ps.id;
                  return (
                    <button
                      key={ps.id}
                      type="button"
                      onClick={() => {
                        if (ps.id === 'chalkboard') {
                          onUpdateSheet({
                            paperStyle: 'chalkboard',
                            backgroundColor: '#242A30',
                            patternColor: '#64748B',
                            borderStyle:
                              sheet.borderStyle === 'none' ? 'chalk-frame' : sheet.borderStyle,
                            borderColor: '#E2E8F0',
                          });
                        } else if (ps.id === 'kraft') {
                          onUpdateSheet({
                            paperStyle: 'kraft',
                            backgroundColor: '#DFC9A6',
                            patternColor: '#7D603B',
                          });
                        } else {
                          const wasDark = isDarkColor(sheet.backgroundColor);
                          onUpdateSheet({
                            paperStyle: ps.id,
                            backgroundColor: wasDark ? '#FFFFFF' : sheet.backgroundColor,
                            patternColor: wasDark ? '#94A3B8' : sheet.patternColor,
                            patternOpacity: Math.max(sheet.patternOpacity, 0.8),
                          });
                        }
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-lg border text-left transition-colors cursor-pointer flex items-center justify-between ${
                        active
                          ? 'bg-[#2b6cb0] text-white border-[#2b6cb0]'
                          : 'bg-[#eceff4] text-[#1c222d] border-[#c2c9d6] hover:bg-white'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold">{ps.label}</div>
                        <div
                          className={`text-xs ${
                            active ? 'text-blue-100' : 'text-[#4b5566]'
                          }`}
                        >
                          {ps.desc}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-base font-bold text-[#1c222d] mb-2.5">Colori & Lavagne</h3>
              <div className="grid grid-cols-4 gap-2">
                {PAPER_COLORS.map((c) => {
                  const active =
                    sheet.backgroundColor.toLowerCase() === c.color.toLowerCase();
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => applyPaperColor(c)}
                      title={c.name}
                      className={`h-10 rounded-lg border transition-transform cursor-pointer hover:scale-105 ${
                        active
                          ? 'ring-2 ring-[#2b6cb0] ring-offset-2 ring-offset-[#dfe3ea] border-[#2b6cb0]'
                          : 'border-[#9aa3b2]'
                      }`}
                      style={{ backgroundColor: c.color }}
                    />
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-[#bcc3cf]">
              <button
                type="button"
                onClick={onOpenTemplates}
                className="w-full py-2.5 px-4 rounded-lg bg-[#eceff4] hover:bg-white border border-[#b8c0ce] text-[#1c222d] text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#2b6cb0]" />
                <span>Scegli un Modello Pronto</span>
              </button>
            </div>
          </>
        )}

        {activeTab === 'calendari' && (
          <>
            <p className="text-sm text-[#3d4656] leading-relaxed bg-[#eceff4] p-3 rounded-lg border border-[#c6cdd8]">
              Clicca su un blocco per aggiungerlo al foglio. Una volta selezionato, potrai{' '}
              <strong>scrivere dentro ogni cella</strong> e attaccare post-it o emoji sopra!
            </p>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => onAddElement('calendar')}
                className="w-full p-3.5 rounded-lg bg-[#eceff4] hover:bg-white border border-[#c2c9d6] text-left transition-colors cursor-pointer flex items-start gap-3"
              >
                <div className="p-2 rounded-lg bg-[#2b6cb0]/15 text-[#2b6cb0] shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1c222d]">Calendario Mensile</div>
                  <div className="text-xs text-[#4b5566] mt-0.5">
                    Griglia mensile scrivibile giorno per giorno con scelta mese e anno
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onAddElement('weekly')}
                className="w-full p-3.5 rounded-lg bg-[#eceff4] hover:bg-white border border-[#c2c9d6] text-left transition-colors cursor-pointer flex items-start gap-3"
              >
                <div className="p-2 rounded-lg bg-teal-600/15 text-teal-700 shrink-0">
                  <Grid3X3 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1c222d]">Planner Settimanale</div>
                  <div className="text-xs text-[#4b5566] mt-0.5">
                    7 giorni da Lunedì a Domenica a riquadri o a righe
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onAddElement('daily')}
                className="w-full p-3.5 rounded-lg bg-[#eceff4] hover:bg-white border border-[#c2c9d6] text-left transition-colors cursor-pointer flex items-start gap-3"
              >
                <div className="p-2 rounded-lg bg-indigo-600/15 text-indigo-700 shrink-0">
                  <NotebookPen className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1c222d]">Agenda Oraria</div>
                  <div className="text-xs text-[#4b5566] mt-0.5">
                    Fasce orarie scrivibili per organizzare la giornata
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onAddElement('habit')}
                className="w-full p-3.5 rounded-lg bg-[#eceff4] hover:bg-white border border-[#c2c9d6] text-left transition-colors cursor-pointer flex items-start gap-3"
              >
                <div className="p-2 rounded-lg bg-emerald-600/15 text-emerald-700 shrink-0">
                  <SquareCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1c222d]">Tracker Abitudini</div>
                  <div className="text-xs text-[#4b5566] mt-0.5">
                    Tabella giornaliera per seguire buone abitudini e obiettivi
                  </div>
                </div>
              </button>
            </div>
          </>
        )}

        {activeTab === 'postit' && (
          <>
            <div>
              <h3 className="text-base font-bold text-[#1c222d] mb-2.5">Stili di Post-it</h3>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { v: 'classic', label: 'Classico Angolo', pIdx: 0 },
                    { v: 'taped', label: 'Con Nastro', pIdx: 1 },
                    { v: 'pinned', label: 'Con Puntina', pIdx: 2 },
                    { v: 'torn', label: 'Bordo Strappato', pIdx: 3 },
                    { v: 'chalk', label: 'Post-it Lavagna', pIdx: 7 },
                  ] as { v: PostItVariant; label: string; pIdx: number }[]
                ).map((item) => (
                  <button
                    key={item.v}
                    type="button"
                    onClick={() =>
                      onAddElement('postit', {
                        postitVariant: item.v,
                        postitColors: POSTIT_COLORS[item.pIdx],
                      })
                    }
                    className="p-3 rounded-lg border border-[#b8c0ce] hover:border-[#2b6cb0] transition-all cursor-pointer text-left flex flex-col gap-1.5 shadow-sm"
                    style={{
                      backgroundColor: POSTIT_COLORS[item.pIdx].bg,
                      color: POSTIT_COLORS[item.pIdx].text,
                    }}
                  >
                    <span className="text-sm font-bold">{item.label}</span>
                    <span className="text-xs opacity-80">+ Aggiungi</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-base font-bold text-[#1c222d] mb-2.5">Colori Rapidi Post-it</h3>
              <div className="grid grid-cols-4 gap-2">
                {POSTIT_COLORS.map((pc) => (
                  <button
                    key={pc.name}
                    type="button"
                    onClick={() =>
                      onAddElement('postit', {
                        postitVariant: pc.name.includes('Lavagna') ? 'chalk' : 'classic',
                        postitColors: pc,
                      })
                    }
                    title={`Aggiungi Post-it ${pc.name}`}
                    className="h-10 rounded-lg border shadow-sm hover:scale-105 transition-transform cursor-pointer"
                    style={{
                      backgroundColor: pc.bg,
                      borderColor: pc.border,
                    }}
                  />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-base font-bold text-[#1c222d] mb-2.5">Appunti & Liste</h3>
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => onAddElement('todo')}
                  className="w-full p-3.5 rounded-lg bg-[#eceff4] hover:bg-white border border-[#c2c9d6] text-left transition-colors cursor-pointer flex items-start gap-3"
                >
                  <div className="p-2 rounded-lg bg-rose-600/15 text-rose-700 shrink-0">
                    <ListChecks className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#1c222d]">Lista Cose da Fare</div>
                    <div className="text-xs text-[#4b5566] mt-0.5">
                      Righe con caselle quadrato, cerchio, cuore o stella
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onAddElement('notebook-box')}
                  className="w-full p-3.5 rounded-lg bg-[#eceff4] hover:bg-white border border-[#c2c9d6] text-left transition-colors cursor-pointer flex items-start gap-3"
                >
                  <div className="p-2 rounded-lg bg-amber-600/15 text-amber-700 shrink-0">
                    <NotebookPen className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#1c222d]">Riquadro Quaderno</div>
                    <div className="text-xs text-[#4b5566] mt-0.5">
                      Box per appunti a righe, quadretti o puntinato
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </>
        )}

        {activeTab === 'nuvole' && (
          <>
            <div>
              <h3 className="text-base font-bold text-[#1c222d] mb-2.5">Testi & Calligrafia</h3>
              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => onAddElement('text', { textPreset: 'title' })}
                  className="w-full p-3 rounded-lg bg-[#eceff4] hover:bg-white border border-[#c2c9d6] text-left transition-colors cursor-pointer flex items-center gap-3"
                >
                  <Type className="w-5 h-5 text-[#2b6cb0] shrink-0" />
                  <div>
                    <div
                      className="text-lg font-bold text-[#1c222d]"
                      style={{ fontFamily: "'Dancing Script', cursive" }}
                    >
                      Titolo Calligrafico
                    </div>
                    <div className="text-xs text-[#4b5566]">Intestazione artistica personalizzabile</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onAddElement('text', { textPreset: 'body' })}
                  className="w-full p-3 rounded-lg bg-[#eceff4] hover:bg-white border border-[#c2c9d6] text-left transition-colors cursor-pointer flex items-center gap-3"
                >
                  <Type className="w-5 h-5 text-[#4b5566] shrink-0" />
                  <div>
                    <div className="text-sm font-bold text-[#1c222d]">Testo Libero</div>
                    <div className="text-xs text-[#4b5566]">Casella di testo posizionabile ovunque</div>
                  </div>
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-base font-bold text-[#1c222d] mb-2.5">Nuvole, Fumetti & Forme</h3>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { shape: 'cloud', label: 'Nuvola', icon: <Cloud className="w-5 h-5" /> },
                    { shape: 'thought', label: 'Pensiero', icon: <Cloud className="w-5 h-5" /> },
                    {
                      shape: 'speech-round',
                      label: 'Bubble Tonda',
                      icon: <MessageCircle className="w-5 h-5" />,
                    },
                    {
                      shape: 'speech-square',
                      label: 'Bubble Quadra',
                      icon: <MessageCircle className="w-5 h-5" />,
                    },
                    { shape: 'ribbon', label: 'Banner Nastro', icon: <Sparkles className="w-5 h-5" /> },
                    { shape: 'star', label: 'Stella', icon: <Star className="w-5 h-5" /> },
                    { shape: 'heart', label: 'Cuore', icon: <Heart className="w-5 h-5" /> },
                  ] as { shape: BubbleShape; label: string; icon: React.ReactNode }[]
                ).map((b) => (
                  <button
                    key={b.shape}
                    type="button"
                    onClick={() => onAddElement('bubble', { bubbleShape: b.shape })}
                    className="p-3 rounded-lg bg-[#eceff4] hover:bg-white border border-[#c2c9d6] flex flex-col items-center justify-center gap-1.5 text-center transition-colors cursor-pointer text-[#1c222d]"
                  >
                    <span className="text-[#2b6cb0]">{b.icon}</span>
                    <span className="text-sm font-semibold">{b.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-base font-bold text-[#1c222d] mb-2.5">Nastri Adesivi (Washi Tape)</h3>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { pattern: 'stripes', color: '#F9A8D4', sec: '#FFFFFF', label: 'Rosa Righe' },
                    { pattern: 'dots', color: '#93C5FD', sec: '#FFFFFF', label: 'Azzurro Pois' },
                    { pattern: 'grid', color: '#A7F3D0', sec: '#047857', label: 'Menta Quadri' },
                    { pattern: 'hearts', color: '#FDBA74', sec: '#9A3412', label: 'Pesca Cuori' },
                  ] as {
                    pattern: WashiPattern;
                    color: string;
                    sec: string;
                    label: string;
                  }[]
                ).map((w) => (
                  <button
                    key={w.label}
                    type="button"
                    onClick={() =>
                      onAddElement('washi', {
                        washiPattern: w.pattern,
                        washiColor: w.color,
                        washiSecondary: w.sec,
                      })
                    }
                    className="p-2.5 rounded-lg bg-[#eceff4] hover:bg-white border border-[#c2c9d6] flex flex-col items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <div
                      className="w-full h-4 rounded-sm"
                      style={{ backgroundColor: w.color }}
                    />
                    <span className="text-xs font-semibold text-[#1c222d]">{w.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'emoji' && (
          <>
            <div className="relative">
              <Search className="w-4 h-4 text-[#4b5566] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={emojiSearch}
                onChange={(e) => setEmojiSearch(e.target.value)}
                placeholder="Cerca categoria o incolla emoji..."
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#eceff4] border border-[#b8c0ce] text-sm text-[#1c222d] outline-none focus:border-[#2b6cb0]"
              />
            </div>

            {emojiSearch.trim() && (
              <button
                type="button"
                onClick={() => {
                  onAddElement('emoji', { emoji: emojiSearch.trim() });
                  setEmojiSearch('');
                }}
                className="w-full py-2 px-3 rounded-lg bg-[#2b6cb0] text-white text-sm font-semibold cursor-pointer"
              >
                Attacca "{emojiSearch.trim()}" sul foglio
              </button>
            )}

            <div className="space-y-4">
              {EMOJI_CATEGORIES.filter(
                (cat) =>
                  !emojiSearch.trim() ||
                  cat.name.toLowerCase().includes(emojiSearch.toLowerCase()) ||
                  cat.emojis.some((em) => em.includes(emojiSearch.trim()))
              ).map((cat) => (
                <div key={cat.name}>
                  <h4 className="text-sm font-bold text-[#1c222d] mb-2">{cat.name}</h4>
                  <div className="grid grid-cols-4 gap-2">
                    {cat.emojis.map((em) => (
                      <button
                        key={em}
                        type="button"
                        onClick={() => onAddElement('emoji', { emoji: em })}
                        className="h-11 rounded-lg bg-[#eceff4] hover:bg-white border border-[#c2c9d6] text-2xl flex items-center justify-center transition-transform hover:scale-110 cursor-pointer"
                        title={`Attacca ${em}`}
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </aside>
  );
};
