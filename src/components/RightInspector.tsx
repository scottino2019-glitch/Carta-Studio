import React, { useEffect, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowUp,
  Bold,
  Italic,
  Layers,
  Palette,
  Plus,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Type,
} from 'lucide-react';
import {
  MONTH_NAMES_IT,
  PLANNER_FONTS,
  POSTIT_COLORS,
  getLuminance,
  isDarkColor,
  uid,
} from '../data/presets';
import {
  BubbleShape,
  CheckStyle,
  PlannerElement,
  PostItVariant,
  SheetBorderStyle,
  SheetConfig,
  WashiPattern,
} from '../types/planner';

interface Props {
  sheet: SheetConfig;
  elements: PlannerElement[];
  selectedElement: PlannerElement | null;
  onUpdateSheet: (patch: Partial<SheetConfig>) => void;
  onUpdateElement: (id: string, patch: Partial<PlannerElement>, commitHistory?: boolean) => void;
  onSelectElement: (id: string | null) => void;
  onLayerChange: (id: string, direction: 'up' | 'down') => void;
  onDeleteElement: (id: string) => void;
}

type ElementSubTab = 'colori' | 'testo' | 'opzioni';

export const RightInspector: React.FC<Props> = ({
  sheet,
  elements,
  selectedElement,
  onUpdateSheet,
  onUpdateElement,
  onSelectElement,
  onLayerChange,
  onDeleteElement,
}) => {
  const [tab, setTab] = useState<'props' | 'layers'>('props');
  const [subTab, setSubTab] = useState<ElementSubTab>('colori');

  useEffect(() => {
    if (!selectedElement) return;
    if (selectedElement.type === 'text') {
      setSubTab('testo');
    } else if (selectedElement.type === 'emoji') {
      setSubTab('opzioni');
    } else {
      setSubTab('colori');
    }
  }, [selectedElement?.id, selectedElement?.type]);

  const sortedLayers = [...elements].sort((a, b) => b.zIndex - a.zIndex);

  const quickSwatches = [
    '#1E2430',
    '#FFFFFF',
    '#FFFDF7',
    '#E11D48',
    '#D97706',
    '#0D9488',
    '#2563EB',
    '#7C3AED',
    '#FDE047',
    '#FBCFE8',
  ];

  const renderColorRow = (
    label: string,
    value: string,
    onChange: (hex: string) => void,
    includeTransparent = false
  ) => (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-[#1c222d] truncate">{label}</span>
        <div className="flex items-center gap-1.5 shrink-0">
          {includeTransparent && (
            <button
              type="button"
              onClick={() => onChange('transparent')}
              className={`px-2 py-0.5 text-xs rounded border cursor-pointer ${
                value === 'transparent'
                  ? 'bg-[#2b6cb0] text-white border-[#2b6cb0]'
                  : 'bg-[#eceff4] text-[#3d4656] border-[#bcc3cf]'
              }`}
            >
              Nessuno
            </button>
          )}
          <label
            className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#eceff4] border border-[#9aa3b2] cursor-pointer text-xs font-medium text-[#1c222d]"
            title="Apri selettore colore completo"
          >
            <input
              type="color"
              value={value.startsWith('#') && value.length === 7 ? value : '#ffffff'}
              onChange={(e) => onChange(e.target.value)}
              className="w-5 h-5 rounded border-0 cursor-pointer bg-transparent p-0"
            />
            <span>Altro</span>
          </label>
        </div>
      </div>
      <div className="grid grid-cols-10 gap-1">
        {quickSwatches.map((hex) => (
          <button
            key={hex}
            type="button"
            onClick={() => onChange(hex)}
            className={`h-6 rounded border cursor-pointer transition-transform hover:scale-105 ${
              value.toLowerCase() === hex.toLowerCase()
                ? 'ring-2 ring-[#2b6cb0] border-[#2b6cb0]'
                : 'border-[#9aa3b2]'
            }`}
            style={{ backgroundColor: hex }}
            title={hex}
          />
        ))}
      </div>
    </div>
  );

  const hasSeparateHeader =
    selectedElement?.type === 'todo' || selectedElement?.type === 'notebook-box';

  return (
    <aside className="w-[295px] xl:w-[320px] shrink-0 bg-[#dfe3ea] border-l border-[#bcc3cf] flex flex-col h-full min-h-0 select-none no-print">
      {/* Mode Switcher */}
      <div className="p-2.5 border-b border-[#bcc3cf] bg-[#d5dae3] grid grid-cols-2 gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => setTab('props')}
          className={`py-2 px-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
            tab === 'props'
              ? 'bg-[#343b46] text-[#f4f6f9]'
              : 'bg-[#eceff4] text-[#1c222d] border border-[#c6cdd8] hover:bg-white'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>Proprietà</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('layers')}
          className={`py-2 px-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
            tab === 'layers'
              ? 'bg-[#343b46] text-[#f4f6f9]'
              : 'bg-[#eceff4] text-[#1c222d] border border-[#c6cdd8] hover:bg-white'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Livelli ({elements.length})</span>
        </button>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto studio-scroll p-3.5 pb-8 space-y-4">
        {tab === 'layers' ? (
          <div className="space-y-2">
            {sortedLayers.length === 0 ? (
              <div className="p-4 rounded-lg bg-[#eceff4] border border-[#c6cdd8] text-sm text-[#4b5566] text-center">
                Nessun elemento sul foglio. Usa il menu a sinistra per aggiungere calendari, post-it, nuvole o emoji.
              </div>
            ) : (
              sortedLayers.map((el, layerIdx) => {
                const active = selectedElement?.id === el.id;
                const isTop = layerIdx === 0;
                const isBottom = layerIdx === sortedLayers.length - 1;
                return (
                  <div
                    key={el.id}
                    onClick={() => onSelectElement(el.id)}
                    className={`p-2.5 rounded-lg border flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#2b6cb0] text-white border-[#2b6cb0]'
                        : 'bg-[#eceff4] text-[#1c222d] border-[#c2c9d6] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`text-xs font-bold tabular-nums w-5 text-center shrink-0 ${
                          active ? 'text-blue-100' : 'text-[#4b5566]'
                        }`}
                      >
                        {sortedLayers.length - layerIdx}
                      </span>
                      <span className="text-sm font-medium truncate">{el.label}</span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={isTop}
                        onClick={(e) => {
                          e.stopPropagation();
                          onLayerChange(el.id, 'up');
                        }}
                        className="p-1 rounded hover:bg-black/15 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                        title="Porta sopra"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={isBottom}
                        onClick={(e) => {
                          e.stopPropagation();
                          onLayerChange(el.id, 'down');
                        }}
                        className="p-1 rounded hover:bg-black/15 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                        title="Porta sotto"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteElement(el.id);
                        }}
                        className="p-1 rounded hover:bg-rose-500/25 cursor-pointer"
                        title="Elimina"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        ) : !selectedElement ? (
          /* SHEET PROPERTIES */
          <div className="space-y-4">
            <div className="p-3 rounded-lg bg-[#eceff4] border border-[#c6cdd8]">
              <h3 className="text-base font-bold text-[#1c222d]">Personalizza il Foglio</h3>
              <p className="text-xs text-[#4b5566] mt-0.5">
                Clicca un elemento sul foglio per cambiare font e colori.
              </p>
            </div>

            {renderColorRow('Colore Sfondo Foglio', sheet.backgroundColor, (hex) => {
              const bgLum = getLuminance(hex);
              const patLum = getLuminance(sheet.patternColor);
              const patch: Partial<SheetConfig> = { backgroundColor: hex };
              if (Math.abs(bgLum - patLum) < 0.2) {
                patch.patternColor = isDarkColor(hex) ? '#94A3B8' : '#64748B';
              }
              onUpdateSheet(patch);
            })}

            {sheet.paperStyle === 'pastel-wash' &&
              renderColorRow('Colore Sfumatura', sheet.secondaryBgColor, (hex) =>
                onUpdateSheet({ secondaryBgColor: hex })
              )}

            {(sheet.paperStyle === 'lined' ||
              sheet.paperStyle === 'grid' ||
              sheet.paperStyle === 'dots') && (
              <div className="space-y-3 pt-2 border-t border-[#bcc3cf]">
                {renderColorRow('Colore Righe / Griglia', sheet.patternColor, (hex) =>
                  onUpdateSheet({ patternColor: hex })
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span>Spaziatura</span>
                      <span className="tabular-nums text-[#4b5566]">{sheet.patternSize}px</span>
                    </div>
                    <input
                      type="range"
                      min={16}
                      max={48}
                      value={sheet.patternSize}
                      onChange={(e) =>
                        onUpdateSheet({ patternSize: Number(e.target.value) })
                      }
                      className="w-full accent-[#2b6cb0]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span>Intensità</span>
                      <span className="tabular-nums text-[#4b5566]">
                        {Math.round(sheet.patternOpacity * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={15}
                      max={100}
                      value={Math.round(sheet.patternOpacity * 100)}
                      onChange={(e) =>
                        onUpdateSheet({ patternOpacity: Number(e.target.value) / 100 })
                      }
                      className="w-full accent-[#2b6cb0]"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-2 pt-2 border-t border-[#bcc3cf]">
              <h4 className="text-sm font-bold text-[#1c222d]">Dettagli Quaderno</h4>
              <label className="flex items-center justify-between p-2 rounded-lg bg-[#eceff4] border border-[#c2c9d6] cursor-pointer">
                <span className="text-sm font-medium">Margine rosso verticale</span>
                <input
                  type="checkbox"
                  checked={sheet.showMarginLine}
                  onChange={(e) => onUpdateSheet({ showMarginLine: e.target.checked })}
                  className="w-4 h-4 accent-[#2b6cb0]"
                />
              </label>

              <label className="flex items-center justify-between p-2 rounded-lg bg-[#eceff4] border border-[#c2c9d6] cursor-pointer">
                <span className="text-sm font-medium">Fori per raccoglitore</span>
                <input
                  type="checkbox"
                  checked={sheet.showHolePunches}
                  onChange={(e) => onUpdateSheet({ showHolePunches: e.target.checked })}
                  className="w-4 h-4 accent-[#2b6cb0]"
                />
              </label>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-[#bcc3cf]">
              <h4 className="text-sm font-bold text-[#1c222d]">Cornice del Foglio</h4>
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { id: 'none', label: 'Nessuna' },
                    { id: 'simple', label: 'Semplice' },
                    { id: 'double', label: 'Doppia' },
                    { id: 'rounded', label: 'Tonda' },
                    { id: 'chalk-frame', label: 'Tratti' },
                  ] as { id: SheetBorderStyle; label: string }[]
                ).map((bs) => (
                  <button
                    key={bs.id}
                    type="button"
                    onClick={() => onUpdateSheet({ borderStyle: bs.id })}
                    className={`px-2 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                      sheet.borderStyle === bs.id
                        ? 'bg-[#2b6cb0] text-white border-[#2b6cb0]'
                        : 'bg-[#eceff4] text-[#1c222d] border-[#c2c9d6] hover:bg-white'
                    }`}
                  >
                    {bs.label}
                  </button>
                ))}
              </div>
              {sheet.borderStyle !== 'none' &&
                renderColorRow('Colore Cornice', sheet.borderColor, (hex) =>
                  onUpdateSheet({ borderColor: hex })
                )}
            </div>
          </div>
        ) : (
          /* SELECTED ELEMENT PROPERTIES */
          <div className="space-y-3.5">
            <div className="p-2.5 rounded-lg bg-[#eceff4] border border-[#c6cdd8] flex items-center justify-between">
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#4b5566]">Selezionato</div>
                <div className="text-sm font-bold text-[#1c222d] truncate">
                  {selectedElement.label}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectElement(null)}
                className="text-xs font-semibold text-[#2b6cb0] hover:underline shrink-0 cursor-pointer"
              >
                Foglio →
              </button>
            </div>

            {/* Clean 3-tab switcher so ALL colors and controls fit cleanly without endless scrolling */}
            {selectedElement.type !== 'emoji' && (
              <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-[#cdd3de] border border-[#bcc3cf]">
                <button
                  type="button"
                  onClick={() => setSubTab('colori')}
                  className={`py-1.5 px-2 rounded-md text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                    subTab === 'colori'
                      ? 'bg-white text-[#1c222d] shadow-sm'
                      : 'text-[#3d4656] hover:text-[#1c222d]'
                  }`}
                >
                  <Palette className="w-3.5 h-3.5" />
                  <span>Colori</span>
                </button>
                {selectedElement.type !== 'washi' ? (
                  <button
                    type="button"
                    onClick={() => setSubTab('testo')}
                    className={`py-1.5 px-2 rounded-md text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                      subTab === 'testo'
                        ? 'bg-white text-[#1c222d] shadow-sm'
                        : 'text-[#3d4656] hover:text-[#1c222d]'
                    }`}
                  >
                    <Type className="w-3.5 h-3.5" />
                    <span>Testo</span>
                  </button>
                ) : (
                  <div />
                )}
                <button
                  type="button"
                  onClick={() => setSubTab('opzioni')}
                  className={`py-1.5 px-2 rounded-md text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                    subTab === 'opzioni'
                      ? 'bg-white text-[#1c222d] shadow-sm'
                      : 'text-[#3d4656] hover:text-[#1c222d]'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Opzioni</span>
                </button>
              </div>
            )}

            {/* SUB-TAB 1: COLORI */}
            {selectedElement.type !== 'emoji' && subTab === 'colori' && (
              <div className="space-y-3.5">
                {hasSeparateHeader ? (
                  <>
                    {renderColorRow(
                      'Colore Parte Superiore',
                      selectedElement.headerBgColor ?? selectedElement.accentColor,
                      (hex) => {
                        const patch: Partial<PlannerElement> = { headerBgColor: hex };
                        patch.headerTextColor = isDarkColor(hex) ? '#FFFFFF' : '#1E2430';
                        onUpdateElement(selectedElement.id, patch, true);
                      }
                    )}

                    {renderColorRow(
                      'Testo Parte Superiore',
                      selectedElement.headerTextColor ?? '#FFFFFF',
                      (hex) => onUpdateElement(selectedElement.id, { headerTextColor: hex }, true)
                    )}

                    {renderColorRow(
                      'Sfondo dove Scrivere',
                      selectedElement.bgColor,
                      (hex) => {
                        const patch: Partial<PlannerElement> = { bgColor: hex };
                        const bgLum = getLuminance(hex);
                        const fontLum = getLuminance(selectedElement.fontColor);
                        if (Math.abs(bgLum - fontLum) < 0.25) {
                          patch.fontColor = isDarkColor(hex) ? '#F8FAFC' : '#1E2430';
                        }
                        const borderLum = getLuminance(selectedElement.borderColor);
                        if (Math.abs(bgLum - borderLum) < 0.18) {
                          patch.borderColor = isDarkColor(hex) ? '#94A3B8' : '#64748B';
                        }
                        onUpdateElement(selectedElement.id, patch, true);
                      }
                    )}

                    {renderColorRow(
                      'Testo dove Scrivere',
                      selectedElement.fontColor,
                      (hex) => onUpdateElement(selectedElement.id, { fontColor: hex }, true)
                    )}

                    {renderColorRow('Bordo e Righe', selectedElement.borderColor, (hex) =>
                      onUpdateElement(selectedElement.id, { borderColor: hex }, true)
                    )}

                    {selectedElement.type === 'todo' &&
                      renderColorRow('Colore Spunte', selectedElement.accentColor, (hex) =>
                        onUpdateElement(selectedElement.id, { accentColor: hex }, true)
                      )}
                  </>
                ) : (
                  <>
                    {renderColorRow(
                      'Sfondo Elemento',
                      selectedElement.bgColor,
                      (hex) => onUpdateElement(selectedElement.id, { bgColor: hex }, true),
                      selectedElement.type === 'text'
                    )}

                    {selectedElement.type !== 'washi' &&
                      renderColorRow('Colore Testo / Inchiostro', selectedElement.fontColor, (hex) =>
                        onUpdateElement(selectedElement.id, { fontColor: hex }, true)
                      )}

                    {selectedElement.type !== 'washi' &&
                      renderColorRow('Colore Bordo', selectedElement.borderColor, (hex) =>
                        onUpdateElement(selectedElement.id, { borderColor: hex }, true)
                      )}

                    {(selectedElement.type === 'calendar' ||
                      selectedElement.type === 'weekly' ||
                      selectedElement.type === 'daily' ||
                      selectedElement.type === 'habit') &&
                      renderColorRow('Colore Testata / Accento', selectedElement.accentColor, (hex) =>
                        onUpdateElement(selectedElement.id, { accentColor: hex }, true)
                      )}

                    {selectedElement.type === 'washi' &&
                      selectedElement.washiData &&
                      renderColorRow(
                        'Colore Fantasia Nastro',
                        selectedElement.washiData.secondaryColor,
                        (hex) =>
                          onUpdateElement(
                            selectedElement.id,
                            { washiData: { ...selectedElement.washiData!, secondaryColor: hex } },
                            true
                          )
                      )}
                  </>
                )}
              </div>
            )}

            {/* SUB-TAB 2: TESTO & FONT */}
            {selectedElement.type !== 'emoji' &&
              selectedElement.type !== 'washi' &&
              subTab === 'testo' && (
                <div className="space-y-3.5">
                  <div>
                    <label className="text-sm font-semibold text-[#1c222d] block mb-1.5">
                      Font Calligrafico / Artistico
                    </label>
                    <select
                      value={selectedElement.fontFamily}
                      onChange={(e) =>
                        onUpdateElement(selectedElement.id, { fontFamily: e.target.value }, true)
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#eceff4] border border-[#b8c0ce] text-sm font-medium text-[#1c222d] outline-none focus:border-[#2b6cb0]"
                      style={{ fontFamily: selectedElement.fontFamily }}
                    >
                      {PLANNER_FONTS.map((f) => (
                        <option key={f.name} value={f.family} style={{ fontFamily: f.family }}>
                          {f.name} ({f.category})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#1c222d]">Dimensione Testo</span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateElement(
                              selectedElement.id,
                              { fontSize: Math.max(10, selectedElement.fontSize - 2) },
                              true
                            )
                          }
                          className="w-7 h-7 rounded bg-[#eceff4] hover:bg-white border border-[#b8c0ce] font-bold text-sm cursor-pointer"
                          title="Riduci testo"
                        >
                          −
                        </button>
                        <span className="tabular-nums text-sm font-bold w-11 text-center">
                          {selectedElement.fontSize}px
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateElement(
                              selectedElement.id,
                              { fontSize: Math.min(72, selectedElement.fontSize + 2) },
                              true
                            )
                          }
                          className="w-7 h-7 rounded bg-[#eceff4] hover:bg-white border border-[#b8c0ce] font-bold text-sm cursor-pointer"
                          title="Ingrandisci testo"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min={10}
                        max={72}
                        value={selectedElement.fontSize}
                        onChange={(e) =>
                          onUpdateElement(
                            selectedElement.id,
                            { fontSize: Number(e.target.value) },
                            false
                          )
                        }
                        className="flex-1 accent-[#2b6cb0]"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateElement(
                            selectedElement.id,
                            {
                              fontWeight:
                                selectedElement.fontWeight === 'bold' ? 'normal' : 'bold',
                            },
                            true
                          )
                        }
                        className={`p-2 rounded border cursor-pointer ${
                          selectedElement.fontWeight === 'bold'
                            ? 'bg-[#2b6cb0] text-white border-[#2b6cb0]'
                            : 'bg-[#eceff4] border-[#b8c0ce]'
                        }`}
                        title="Grassetto"
                      >
                        <Bold className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateElement(
                            selectedElement.id,
                            {
                              fontStyle:
                                selectedElement.fontStyle === 'italic' ? 'normal' : 'italic',
                            },
                            true
                          )
                        }
                        className={`p-2 rounded border cursor-pointer ${
                          selectedElement.fontStyle === 'italic'
                            ? 'bg-[#2b6cb0] text-white border-[#2b6cb0]'
                            : 'bg-[#eceff4] border-[#b8c0ce]'
                        }`}
                        title="Corsivo"
                      >
                        <Italic className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { a: 'left', icon: <AlignLeft className="w-4 h-4" />, label: 'Sinistra' },
                        { a: 'center', icon: <AlignCenter className="w-4 h-4" />, label: 'Centro' },
                        { a: 'right', icon: <AlignRight className="w-4 h-4" />, label: 'Destra' },
                      ] as const
                    ).map((item) => (
                      <button
                        key={item.a}
                        type="button"
                        onClick={() =>
                          onUpdateElement(selectedElement.id, { textAlign: item.a }, true)
                        }
                        className={`py-1.5 rounded border flex items-center justify-center gap-1 text-xs font-medium cursor-pointer ${
                          selectedElement.textAlign === item.a
                            ? 'bg-[#2b6cb0] text-white border-[#2b6cb0]'
                            : 'bg-[#eceff4] border-[#b8c0ce] text-[#1c222d]'
                        }`}
                      >
                        {item.icon}
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </div>

                  {renderColorRow('Colore Testo / Inchiostro', selectedElement.fontColor, (hex) =>
                    onUpdateElement(selectedElement.id, { fontColor: hex }, true)
                  )}

                  {selectedElement.type === 'text' && (
                    <div className="space-y-2.5 pt-2 border-t border-[#bcc3cf]">
                      <span className="text-sm font-semibold text-[#1c222d]">Effetto Testo</span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(
                          [
                            { id: 'none', label: 'Normale' },
                            { id: 'underline', label: 'Sottolineato' },
                            { id: 'highlight', label: 'Evidenziato' },
                          ] as const
                        ).map((dec) => (
                          <button
                            key={dec.id}
                            type="button"
                            onClick={() =>
                              onUpdateElement(
                                selectedElement.id,
                                { textDecoration: dec.id },
                                true
                              )
                            }
                            className={`py-1.5 px-2 rounded border text-xs font-semibold cursor-pointer ${
                              (selectedElement.textDecoration ?? 'none') === dec.id
                                ? 'bg-[#2b6cb0] text-white border-[#2b6cb0]'
                                : 'bg-[#eceff4] border-[#b8c0ce]'
                            }`}
                          >
                            {dec.label}
                          </button>
                        ))}
                      </div>
                      {selectedElement.textDecoration === 'highlight' &&
                        renderColorRow('Colore Evidenziatore', selectedElement.accentColor, (hex) =>
                          onUpdateElement(selectedElement.id, { accentColor: hex }, true)
                        )}
                    </div>
                  )}
                </div>
              )}

            {/* SUB-TAB 3: OPZIONI SPECIFICHE + ROTAZIONE & OPACITA */}
            {(selectedElement.type === 'emoji' || subTab === 'opzioni') && (
              <div className="space-y-4">
                {selectedElement.type === 'postit' && selectedElement.postitData && (
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-[#1c222d]">Stile Post-it</h4>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(
                        [
                          { id: 'classic', label: 'Classico' },
                          { id: 'taped', label: 'Con Nastro' },
                          { id: 'pinned', label: 'Con Puntina' },
                          { id: 'torn', label: 'Strappato' },
                          { id: 'chalk', label: 'Lavagna Gesso' },
                        ] as { id: PostItVariant; label: string }[]
                      ).map((pv) => (
                        <button
                          key={pv.id}
                          type="button"
                          onClick={() =>
                            onUpdateElement(
                              selectedElement.id,
                              {
                                postitData: {
                                  ...selectedElement.postitData!,
                                  variant: pv.id,
                                },
                              },
                              true
                            )
                          }
                          className={`py-1.5 px-2.5 rounded border text-xs font-semibold cursor-pointer ${
                            selectedElement.postitData!.variant === pv.id
                              ? 'bg-[#2b6cb0] text-white border-[#2b6cb0]'
                              : 'bg-[#eceff4] border-[#b8c0ce]'
                          }`}
                        >
                          {pv.label}
                        </button>
                      ))}
                    </div>

                    <div>
                      <span className="text-sm font-semibold block mb-1.5">Palette Post-it</span>
                      <div className="grid grid-cols-4 gap-2">
                        {POSTIT_COLORS.map((pc) => (
                          <button
                            key={pc.name}
                            type="button"
                            onClick={() =>
                              onUpdateElement(
                                selectedElement.id,
                                {
                                  bgColor: pc.bg,
                                  borderColor: pc.border,
                                  fontColor: pc.text,
                                },
                                true
                              )
                            }
                            className="h-8 rounded border cursor-pointer hover:scale-105 transition-transform"
                            style={{ backgroundColor: pc.bg, borderColor: pc.border }}
                            title={pc.name}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {selectedElement.type === 'bubble' && selectedElement.bubbleData && (
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-[#1c222d]">Forma & Tratto</h4>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(
                        [
                          { id: 'cloud', label: 'Nuvola' },
                          { id: 'thought', label: 'Pensiero' },
                          { id: 'speech-round', label: 'Bubble Tonda' },
                          { id: 'speech-square', label: 'Bubble Quadra' },
                          { id: 'ribbon', label: 'Banner' },
                          { id: 'star', label: 'Stella' },
                          { id: 'heart', label: 'Cuore' },
                        ] as { id: BubbleShape; label: string }[]
                      ).map((sh) => (
                        <button
                          key={sh.id}
                          type="button"
                          onClick={() =>
                            onUpdateElement(
                              selectedElement.id,
                              {
                                bubbleData: {
                                  ...selectedElement.bubbleData!,
                                  shape: sh.id,
                                },
                              },
                              true
                            )
                          }
                          className={`py-1.5 px-2 rounded border text-xs font-semibold cursor-pointer ${
                            selectedElement.bubbleData!.shape === sh.id
                              ? 'bg-[#2b6cb0] text-white border-[#2b6cb0]'
                              : 'bg-[#eceff4] border-[#b8c0ce]'
                          }`}
                        >
                          {sh.label}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateElement(
                            selectedElement.id,
                            {
                              bubbleData: {
                                ...selectedElement.bubbleData!,
                                strokeStyle: 'solid',
                              },
                            },
                            true
                          )
                        }
                        className={`py-1.5 rounded border text-xs font-semibold cursor-pointer ${
                          selectedElement.bubbleData.strokeStyle === 'solid'
                            ? 'bg-[#2b6cb0] text-white border-[#2b6cb0]'
                            : 'bg-[#eceff4] border-[#b8c0ce]'
                        }`}
                      >
                        Bordo Continuo
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateElement(
                            selectedElement.id,
                            {
                              bubbleData: {
                                ...selectedElement.bubbleData!,
                                strokeStyle: 'dashed',
                              },
                            },
                            true
                          )
                        }
                        className={`py-1.5 rounded border text-xs font-semibold cursor-pointer ${
                          selectedElement.bubbleData.strokeStyle === 'dashed'
                            ? 'bg-[#2b6cb0] text-white border-[#2b6cb0]'
                            : 'bg-[#eceff4] border-[#b8c0ce]'
                        }`}
                      >
                        Bordo Tratteggiato
                      </button>
                    </div>
                  </div>
                )}

                {selectedElement.type === 'calendar' && selectedElement.calendarData && (
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-[#1c222d]">Impostazioni Calendario</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={selectedElement.calendarData.month}
                        onChange={(e) =>
                          onUpdateElement(
                            selectedElement.id,
                            {
                              calendarData: {
                                ...selectedElement.calendarData!,
                                month: Number(e.target.value),
                              },
                            },
                            true
                          )
                        }
                        className="px-2.5 py-2 rounded-lg bg-[#eceff4] border border-[#b8c0ce] text-sm font-medium"
                      >
                        {MONTH_NAMES_IT.map((m, idx) => (
                          <option key={m} value={idx}>
                            {m}
                          </option>
                        ))}
                      </select>
                      <input
                        type="number"
                        min={2020}
                        max={2040}
                        value={selectedElement.calendarData.year}
                        onChange={(e) =>
                          onUpdateElement(
                            selectedElement.id,
                            {
                              calendarData: {
                                ...selectedElement.calendarData!,
                                year: Number(e.target.value) || 2026,
                              },
                            },
                            true
                          )
                        }
                        className="px-2.5 py-2 rounded-lg bg-[#eceff4] border border-[#b8c0ce] text-sm font-medium tabular-nums"
                      />
                    </div>

                    <label className="flex items-center justify-between p-2 rounded-lg bg-[#eceff4] border border-[#c2c9d6] cursor-pointer">
                      <span className="text-sm font-medium">Settimana da Lunedì</span>
                      <input
                        type="checkbox"
                        checked={selectedElement.calendarData.startMonday}
                        onChange={(e) =>
                          onUpdateElement(
                            selectedElement.id,
                            {
                              calendarData: {
                                ...selectedElement.calendarData!,
                                startMonday: e.target.checked,
                              },
                            },
                            true
                          )
                        }
                        className="w-4 h-4 accent-[#2b6cb0]"
                      />
                    </label>

                    <label className="flex items-center justify-between p-2 rounded-lg bg-[#eceff4] border border-[#c2c9d6] cursor-pointer">
                      <span className="text-sm font-medium">Fascia intestazione colorata</span>
                      <input
                        type="checkbox"
                        checked={selectedElement.calendarData.showHeaderBanner}
                        onChange={(e) =>
                          onUpdateElement(
                            selectedElement.id,
                            {
                              calendarData: {
                                ...selectedElement.calendarData!,
                                showHeaderBanner: e.target.checked,
                              },
                            },
                            true
                          )
                        }
                        className="w-4 h-4 accent-[#2b6cb0]"
                      />
                    </label>
                  </div>
                )}

                {selectedElement.type === 'weekly' && selectedElement.weeklyData && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-[#1c222d]">Layout Settimana</h4>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateElement(
                            selectedElement.id,
                            { weeklyData: { ...selectedElement.weeklyData!, layout: 'grid' } },
                            true
                          )
                        }
                        className={`py-2 rounded border text-xs font-semibold cursor-pointer ${
                          selectedElement.weeklyData.layout === 'grid'
                            ? 'bg-[#2b6cb0] text-white border-[#2b6cb0]'
                            : 'bg-[#eceff4] border-[#b8c0ce]'
                        }`}
                      >
                        A Riquadri
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateElement(
                            selectedElement.id,
                            { weeklyData: { ...selectedElement.weeklyData!, layout: 'rows' } },
                            true
                          )
                        }
                        className={`py-2 rounded border text-xs font-semibold cursor-pointer ${
                          selectedElement.weeklyData.layout === 'rows'
                            ? 'bg-[#2b6cb0] text-white border-[#2b6cb0]'
                            : 'bg-[#eceff4] border-[#b8c0ce]'
                        }`}
                      >
                        A Righe
                      </button>
                    </div>
                  </div>
                )}

                {selectedElement.type === 'todo' && selectedElement.todoData && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-[#1c222d]">Stile Spunta & Righe</h4>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateElement(
                            selectedElement.id,
                            {
                              todoData: {
                                ...selectedElement.todoData!,
                                items: [
                                  ...selectedElement.todoData!.items,
                                  { id: uid('td'), text: '', checked: false },
                                ],
                              },
                            },
                            true
                          )
                        }
                        className="px-2.5 py-1 rounded bg-[#2b6cb0] text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Riga
                      </button>
                    </div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {(
                        [
                          { id: 'square', label: 'Quadri' },
                          { id: 'circle', label: 'Cerchi' },
                          { id: 'heart', label: 'Cuori' },
                          { id: 'star', label: 'Stelle' },
                        ] as { id: CheckStyle; label: string }[]
                      ).map((cs) => (
                        <button
                          key={cs.id}
                          type="button"
                          onClick={() =>
                            onUpdateElement(
                              selectedElement.id,
                              {
                                todoData: {
                                  ...selectedElement.todoData!,
                                  checkStyle: cs.id,
                                },
                              },
                              true
                            )
                          }
                          className={`py-1.5 rounded border text-xs font-semibold cursor-pointer ${
                            selectedElement.todoData!.checkStyle === cs.id
                              ? 'bg-[#2b6cb0] text-white border-[#2b6cb0]'
                              : 'bg-[#eceff4] border-[#b8c0ce]'
                          }`}
                        >
                          {cs.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {selectedElement.type === 'habit' && selectedElement.habitData && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-[#1c222d]">Abitudini</h4>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateElement(
                            selectedElement.id,
                            {
                              habitData: {
                                ...selectedElement.habitData!,
                                habits: [
                                  ...selectedElement.habitData!.habits,
                                  {
                                    id: uid('hb'),
                                    name: '',
                                    checks: Array(selectedElement.habitData!.daysCount).fill(false),
                                  },
                                ],
                              },
                            },
                            true
                          )
                        }
                        className="px-2.5 py-1 rounded bg-[#2b6cb0] text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Aggiungi
                      </button>
                    </div>
                  </div>
                )}

                {selectedElement.type === 'notebook-box' && selectedElement.notebookBoxData && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-[#1c222d]">Carta Interna Riquadro</h4>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(
                        [
                          { id: 'lined', label: 'Righe' },
                          { id: 'grid', label: 'Quadretti' },
                          { id: 'dots', label: 'Puntini' },
                        ] as const
                      ).map((pat) => (
                        <button
                          key={pat.id}
                          type="button"
                          onClick={() =>
                            onUpdateElement(
                              selectedElement.id,
                              {
                                notebookBoxData: {
                                  ...selectedElement.notebookBoxData!,
                                  pattern: pat.id,
                                },
                              },
                              true
                            )
                          }
                          className={`py-1.5 rounded border text-xs font-semibold cursor-pointer ${
                            selectedElement.notebookBoxData!.pattern === pat.id
                              ? 'bg-[#2b6cb0] text-white border-[#2b6cb0]'
                              : 'bg-[#eceff4] border-[#b8c0ce]'
                          }`}
                        >
                          {pat.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {selectedElement.type === 'washi' && selectedElement.washiData && (
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-[#1c222d]">Fantasia Nastro</h4>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(
                        [
                          { id: 'solid', label: 'Tinta Unita' },
                          { id: 'stripes', label: 'Righe' },
                          { id: 'dots', label: 'Pois' },
                          { id: 'grid', label: 'Quadri' },
                          { id: 'hearts', label: 'Cuori' },
                        ] as { id: WashiPattern; label: string }[]
                      ).map((wp) => (
                        <button
                          key={wp.id}
                          type="button"
                          onClick={() =>
                            onUpdateElement(
                              selectedElement.id,
                              {
                                washiData: {
                                  ...selectedElement.washiData!,
                                  pattern: wp.id,
                                },
                              },
                              true
                            )
                          }
                          className={`py-1.5 rounded border text-xs font-semibold cursor-pointer ${
                            selectedElement.washiData!.pattern === wp.id
                              ? 'bg-[#2b6cb0] text-white border-[#2b6cb0]'
                              : 'bg-[#eceff4] border-[#b8c0ce]'
                          }`}
                        >
                          {wp.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-3 pt-2 border-t border-[#bcc3cf]">
                  <div>
                    <div className="flex justify-between text-sm font-semibold mb-1">
                      <span>Rotazione</span>
                      <span className="tabular-nums">{selectedElement.rotation}°</span>
                    </div>
                    <input
                      type="range"
                      min={-45}
                      max={45}
                      value={selectedElement.rotation}
                      onChange={(e) =>
                        onUpdateElement(
                          selectedElement.id,
                          { rotation: Number(e.target.value) },
                          false
                        )
                      }
                      className="w-full accent-[#2b6cb0]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold mb-1">
                      <span>Opacità</span>
                      <span className="tabular-nums">
                        {Math.round(selectedElement.opacity * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={20}
                      max={100}
                      value={Math.round(selectedElement.opacity * 100)}
                      onChange={(e) =>
                        onUpdateElement(
                          selectedElement.id,
                          { opacity: Number(e.target.value) / 100 },
                          false
                        )
                      }
                      className="w-full accent-[#2b6cb0]"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};
