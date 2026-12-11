import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Copy,
  Lock,
  RotateCw,
  Trash2,
  Unlock,
} from 'lucide-react';
import { PAGE_DIMENSIONS, getPaperBackgroundStyle, hexToRgba } from '../data/presets';
import { PlannerElement, SheetConfig } from '../types/planner';
import { PlannerElementRenderer } from './PlannerElementRenderer';

interface Props {
  sheet: SheetConfig;
  elements: PlannerElement[];
  selectedId: string | null;
  zoom: number;
  snapToGrid: boolean;
  showPrintMargins: boolean;
  isExporting: boolean;
  sheetRef: React.RefObject<HTMLDivElement | null>;
  hostRef: React.RefObject<HTMLDivElement | null>;
  onSelect: (id: string | null) => void;
  onUpdateElement: (id: string, patch: Partial<PlannerElement>, commitHistory?: boolean) => void;
  onDeleteElement: (id: string) => void;
  onDuplicateElement: (id: string) => void;
  onLayerChange: (id: string, direction: 'up' | 'down') => void;
}

type ResizeHandle = 'nw' | 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w';

export const CanvasWorkspace: React.FC<Props> = ({
  sheet,
  elements,
  selectedId,
  zoom,
  snapToGrid,
  showPrintMargins,
  isExporting,
  sheetRef,
  hostRef,
  onSelect,
  onUpdateElement,
  onDeleteElement,
  onDuplicateElement,
  onLayerChange,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const dragStateRef = useRef<{
    mode: 'move' | 'resize' | 'rotate';
    id: string;
    handle?: ResizeHandle;
    startClientX: number;
    startClientY: number;
    origX: number;
    origY: number;
    origW: number;
    origH: number;
    origRot: number;
    centerScreenX: number;
    centerScreenY: number;
    startAngle: number;
  } | null>(null);

  const dims = PAGE_DIMENSIONS[sheet.format];
  const paperBg = getPaperBackgroundStyle(sheet);
  const sortedElements = [...elements].sort((a, b) => a.zIndex - b.zIndex);
  const selectedElement = elements.find((el) => el.id === selectedId) ?? null;

  const snap = (val: number) => (snapToGrid ? Math.round(val / 10) * 10 : Math.round(val));

  const handleElementPointerDown = (e: React.PointerEvent, el: PlannerElement) => {
    e.stopPropagation();
    if (el.id !== selectedId) {
      setEditingId(null);
      onSelect(el.id);
    }
    if (el.locked) return;

    const target = e.currentTarget as HTMLElement;
    target.setPointerCapture(e.pointerId);

    dragStateRef.current = {
      mode: 'move',
      id: el.id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX: el.x,
      origY: el.y,
      origW: el.width,
      origH: el.height,
      origRot: el.rotation,
      centerScreenX: 0,
      centerScreenY: 0,
      startAngle: 0,
    };
  };

  const handleResizePointerDown = (
    e: React.PointerEvent,
    el: PlannerElement,
    handle: ResizeHandle
  ) => {
    e.stopPropagation();
    if (el.locked) return;
    const target = e.currentTarget as HTMLElement;
    target.setPointerCapture(e.pointerId);

    dragStateRef.current = {
      mode: 'resize',
      id: el.id,
      handle,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX: el.x,
      origY: el.y,
      origW: el.width,
      origH: el.height,
      origRot: el.rotation,
      centerScreenX: 0,
      centerScreenY: 0,
      startAngle: 0,
    };
  };

  const handleRotatePointerDown = (e: React.PointerEvent, el: PlannerElement) => {
    e.stopPropagation();
    if (el.locked) return;
    const target = e.currentTarget as HTMLElement;
    target.setPointerCapture(e.pointerId);

    const parentBox = target.parentElement?.getBoundingClientRect();
    const cx = parentBox ? parentBox.left + parentBox.width / 2 : e.clientX;
    const cy = parentBox ? parentBox.top + parentBox.height / 2 : e.clientY;
    const startAngle = Math.atan2(e.clientY - cy, e.clientX - cx) * (180 / Math.PI);

    dragStateRef.current = {
      mode: 'rotate',
      id: el.id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX: el.x,
      origY: el.y,
      origW: el.width,
      origH: el.height,
      origRot: el.rotation,
      centerScreenX: cx,
      centerScreenY: cy,
      startAngle,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const st = dragStateRef.current;
    if (!st) return;

    const dx = (e.clientX - st.startClientX) / zoom;
    const dy = (e.clientY - st.startClientY) / zoom;

    if (st.mode === 'move') {
      onUpdateElement(
        st.id,
        {
          x: snap(st.origX + dx),
          y: snap(st.origY + dy),
        },
        false
      );
      return;
    }

    if (st.mode === 'rotate') {
      const currentAngle =
        Math.atan2(e.clientY - st.centerScreenY, e.clientX - st.centerScreenX) *
        (180 / Math.PI);
      let nextRot = Math.round(st.origRot + (currentAngle - st.startAngle));
      if (Math.abs(nextRot % 45) <= 3) {
        nextRot = Math.round(nextRot / 45) * 45;
      }
      onUpdateElement(st.id, { rotation: nextRot }, false);
      return;
    }

    if (st.mode === 'resize' && st.handle) {
      let nextX = st.origX;
      let nextY = st.origY;
      let nextW = st.origW;
      let nextH = st.origH;
      const minSize = 28;

      if (st.handle.includes('e')) {
        nextW = Math.max(minSize, snap(st.origW + dx));
      }
      if (st.handle.includes('s')) {
        nextH = Math.max(minSize, snap(st.origH + dy));
      }
      if (st.handle.includes('w')) {
        const proposedW = snap(st.origW - dx);
        if (proposedW >= minSize) {
          nextW = proposedW;
          nextX = snap(st.origX + (st.origW - proposedW));
        }
      }
      if (st.handle.includes('n')) {
        const proposedH = snap(st.origH - dy);
        if (proposedH >= minSize) {
          nextH = proposedH;
          nextY = snap(st.origY + (st.origH - proposedH));
        }
      }

      onUpdateElement(
        st.id,
        { x: nextX, y: nextY, width: nextW, height: nextH },
        false
      );
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    const st = dragStateRef.current;
    if (!st) return;
    const dx = Math.abs(e.clientX - st.startClientX);
    const dy = Math.abs(e.clientY - st.startClientY);
    dragStateRef.current = null;

    if (dx > 2 || dy > 2) {
      const el = elements.find((item) => item.id === st.id);
      if (el) {
        onUpdateElement(st.id, { x: el.x, y: el.y, width: el.width, height: el.height, rotation: el.rotation }, true);
      }
    }
  };

  const renderBorderOverlay = () => {
    if (sheet.borderStyle === 'none') return null;
    if (sheet.borderStyle === 'simple') {
      return (
        <div
          className="absolute inset-5 pointer-events-none"
          style={{ border: `2px solid ${sheet.borderColor}` }}
        />
      );
    }
    if (sheet.borderStyle === 'rounded') {
      return (
        <div
          className="absolute inset-5 pointer-events-none rounded-2xl"
          style={{ border: `2.5px solid ${sheet.borderColor}` }}
        />
      );
    }
    if (sheet.borderStyle === 'double') {
      return (
        <div
          className="absolute inset-5 pointer-events-none"
          style={{
            border: `4px double ${sheet.borderColor}`,
          }}
        />
      );
    }
    if (sheet.borderStyle === 'chalk-frame') {
      return (
        <div
          className="absolute inset-5 pointer-events-none rounded-lg"
          style={{
            border: `2.5px dashed ${hexToRgba(sheet.borderColor, 0.78)}`,
          }}
        />
      );
    }
    return null;
  };

  return (
    <div
      ref={hostRef}
      className="flex-1 min-h-0 min-w-0 relative overflow-auto desk-pattern studio-scroll flex flex-col items-center py-6 px-6 print-area-wrapper"
      onPointerDown={() => {
        onSelect(null);
        setEditingId(null);
      }}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      {/* Floating quick action bar when an element is selected */}
      {selectedElement && !isExporting && (
        <div
          className="sticky top-0 z-40 mb-5 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#343b46] text-[#f2f4f8] border border-[#252b34] shadow-lg no-print"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <span className="text-sm font-medium pr-2 border-r border-white/15 max-w-[160px] truncate">
            {selectedElement.label}
          </span>
          <button
            type="button"
            onClick={() => onLayerChange(selectedElement.id, 'up')}
            title="Porta avanti"
            className="p-1.5 rounded hover:bg-white/15 transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onLayerChange(selectedElement.id, 'down')}
            title="Porta indietro"
            className="p-1.5 rounded hover:bg-white/15 transition-colors cursor-pointer"
          >
            <ArrowDown className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onDuplicateElement(selectedElement.id)}
            title="Duplica elemento"
            className="p-1.5 rounded hover:bg-white/15 transition-colors cursor-pointer"
          >
            <Copy className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              onUpdateElement(selectedElement.id, { locked: !selectedElement.locked }, true)
            }
            title={selectedElement.locked ? 'Sblocca' : 'Blocca posizione'}
            className={`p-1.5 rounded transition-colors cursor-pointer ${
              selectedElement.locked ? 'bg-amber-500/30 text-amber-200' : 'hover:bg-white/15'
            }`}
          >
            {selectedElement.locked ? (
              <Lock className="w-4 h-4" />
            ) : (
              <Unlock className="w-4 h-4" />
            )}
          </button>
          <div className="w-px h-4 bg-white/15 mx-0.5" />
          <button
            type="button"
            onClick={() => onDeleteElement(selectedElement.id)}
            title="Elimina elemento"
            className="p-1.5 rounded hover:bg-rose-500/30 text-rose-300 transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Scaled sheet container */}
      <div
        className="print-sheet-scaler relative shrink-0"
        style={{
          width: `${dims.width * zoom}px`,
          height: `${dims.height * zoom}px`,
        }}
      >
        <div
          ref={sheetRef}
          className={`print-sheet relative overflow-hidden origin-top-left shadow-[0_18px_45px_rgba(15,23,42,0.42)] ${
            sheet.paperStyle === 'chalkboard' ? 'chalkboard-grain' : ''
          } ${sheet.paperStyle === 'kraft' ? 'kraft-grain' : ''}`}
          style={{
            width: `${dims.width}px`,
            height: `${dims.height}px`,
            transform: `scale(${zoom})`,
            ...paperBg,
          }}
        >
          {/* Notebook red vertical margin line */}
          {sheet.showMarginLine && (
            <div
              className="absolute top-0 bottom-0 pointer-events-none"
              style={{
                left: '64px',
                width: '2px',
                backgroundColor:
                  sheet.paperStyle === 'chalkboard'
                    ? 'rgba(248, 113, 113, 0.45)'
                    : 'rgba(225, 29, 72, 0.35)',
              }}
            />
          )}

          {/* Optional binder hole punches */}
          {sheet.showHolePunches && (
            <div className="absolute left-5 top-0 bottom-0 flex flex-col justify-evenly py-16 pointer-events-none">
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className="w-5 h-5 rounded-full"
                  style={{
                    backgroundColor: '#555d6b',
                    boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.45)',
                    border: '1px solid rgba(0,0,0,0.18)',
                  }}
                />
              ))}
            </div>
          )}

          {/* Sheet border frame */}
          {renderBorderOverlay()}

          {/* Print safe margin guide (hidden in print & export) */}
          {showPrintMargins && !isExporting && (
            <div
              className="absolute inset-7 pointer-events-none print-hide-guides"
              style={{
                border: `1px dashed ${
                  sheet.paperStyle === 'chalkboard'
                    ? 'rgba(255,255,255,0.22)'
                    : 'rgba(100,116,139,0.32)'
                }`,
              }}
            />
          )}

          {/* Empty sheet gentle prompt (hidden in print & export) */}
          {elements.length === 0 && !isExporting && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-12 text-center print-hide-guides"
              style={{
                color:
                  sheet.paperStyle === 'chalkboard'
                    ? 'rgba(248, 250, 252, 0.45)'
                    : 'rgba(71, 85, 105, 0.48)',
              }}
            >
              <p className="text-xl font-semibold mb-1.5">Foglio vuoto pronto per te</p>
              <p className="text-sm max-w-md leading-relaxed">
                Scegli stile e colore del foglio dal menu a sinistra, poi aggiungi calendari scrivibili, post-it, nuvole, testi calligrafici ed emoji.
              </p>
            </div>
          )}

          {/* Render all elements */}
          {sortedElements.map((el) => {
            const isSelected = el.id === selectedId && !isExporting;
            const isEditing = el.id === editingId && isSelected;

            return (
              <div
                key={el.id}
                onPointerDown={(e) => handleElementPointerDown(e, el)}
                style={{
                  position: 'absolute',
                  left: `${el.x}px`,
                  top: `${el.y}px`,
                  width: `${el.width}px`,
                  height: `${el.height}px`,
                  transform: `rotate(${el.rotation}deg)`,
                  zIndex: el.zIndex,
                  opacity: el.opacity,
                  cursor: el.locked ? 'default' : 'move',
                }}
                className={`group print-element-box ${
                  isSelected
                    ? 'ring-2 ring-[#2b6cb0] ring-offset-2 ring-offset-transparent'
                    : !isExporting
                    ? 'hover:ring-1 hover:ring-[#2b6cb0]/50'
                    : ''
                }`}
              >
                <PlannerElementRenderer
                  element={el}
                  isSelected={isSelected}
                  isEditing={isEditing}
                  isExporting={isExporting}
                  onStartEdit={() => setEditingId(el.id)}
                  onChange={(patch) => onUpdateElement(el.id, patch, false)}
                />

                {/* Resize & Rotate handles */}
                {isSelected && !el.locked && (
                  <>
                    {/* Rotate Handle */}
                    <button
                      type="button"
                      onPointerDown={(e) => handleRotatePointerDown(e, el)}
                      title="Ruota elemento"
                      className="absolute -top-8 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white border-2 border-[#2b6cb0] text-[#2b6cb0] flex items-center justify-center shadow-md cursor-grab active:cursor-grabbing no-print"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                    </button>
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-px h-2 bg-[#2b6cb0] no-print" />

                    {/* Corner & Edge Resize Handles */}
                    {(
                      [
                        { h: 'nw', cls: '-top-1.5 -left-1.5 cursor-nwse-resize' },
                        { h: 'n', cls: '-top-1.5 left-1/2 -translate-x-1/2 cursor-ns-resize' },
                        { h: 'ne', cls: '-top-1.5 -right-1.5 cursor-nesw-resize' },
                        { h: 'e', cls: 'top-1/2 -right-1.5 -translate-y-1/2 cursor-ew-resize' },
                        { h: 'se', cls: '-bottom-1.5 -right-1.5 cursor-nwse-resize' },
                        { h: 's', cls: '-bottom-1.5 left-1/2 -translate-x-1/2 cursor-ns-resize' },
                        { h: 'sw', cls: '-bottom-1.5 -left-1.5 cursor-nesw-resize' },
                        { h: 'w', cls: 'top-1/2 -left-1.5 -translate-y-1/2 cursor-ew-resize' },
                      ] as { h: ResizeHandle; cls: string }[]
                    ).map(({ h, cls }) => (
                      <div
                        key={h}
                        onPointerDown={(e) => handleResizePointerDown(e, el, h)}
                        className={`absolute w-3 h-3 rounded-sm bg-white border-2 border-[#2b6cb0] shadow-sm no-print ${cls}`}
                      />
                    ))}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
