import React from 'react';
import {
  Download,
  Eraser,
  FolderOpen,
  Grid,
  Magnet,
  Printer,
  Redo2,
  Undo2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

interface Props {
  projectName: string;
  onChangeName: (name: string) => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  zoom: number;
  onZoomChange: (z: number) => void;
  onFitZoom: () => void;
  snapToGrid: boolean;
  onToggleSnap: () => void;
  showMargins: boolean;
  onToggleMargins: () => void;
  onOpenProjects: () => void;
  onClearSheet: () => void;
  onExportPng: () => void;
  onPrint: () => void;
  isExporting: boolean;
}

export const TopBar: React.FC<Props> = ({
  projectName,
  onChangeName,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  zoom,
  onZoomChange,
  onFitZoom,
  snapToGrid,
  onToggleSnap,
  showMargins,
  onToggleMargins,
  onOpenProjects,
  onClearSheet,
  onExportPng,
  onPrint,
  isExporting,
}) => {
  return (
    <header className="h-14 shrink-0 bg-[#343b46] text-[#f2f4f8] border-b border-[#232830] px-3 sm:px-4 flex items-center justify-between gap-2 select-none no-print">
      {/* Brand + Project Name + Library */}
      <div className="flex items-center gap-2.5 min-w-0">
        <span
          className="text-lg sm:text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          CartaStudio
        </span>

        <div className="w-px h-5 bg-white/20 shrink-0 hidden sm:block" />

        <input
          type="text"
          value={projectName}
          onChange={(e) => onChangeName(e.target.value)}
          aria-label="Nome del foglio"
          className="hidden sm:block bg-[#424a57] hover:bg-[#4b5463] focus:bg-[#4b5463] text-white text-sm font-medium px-2.5 py-1.5 rounded-md border border-white/10 outline-none focus:border-[#60a5fa] w-36 lg:w-44 truncate transition-colors"
        />

        <button
          type="button"
          onClick={onOpenProjects}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#424a57] hover:bg-[#4f5968] text-sm font-medium text-[#f2f4f8] border border-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <FolderOpen className="w-4 h-4" />
          <span className="hidden xl:inline">Fogli & Modelli</span>
          <span className="xl:hidden">Modelli</span>
        </button>
      </div>

      {/* Studio Tools */}
      <div className="hidden md:flex items-center gap-1">
        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          title="Annulla (Ctrl+Z)"
          className="p-1.5 rounded-md hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <Undo2 className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onRedo}
          disabled={!canRedo}
          title="Ripristina (Ctrl+Y)"
          className="p-1.5 rounded-md hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <Redo2 className="w-4 h-4" />
        </button>

        <div className="w-px h-5 bg-white/15 mx-1" />

        <button
          type="button"
          onClick={() => onZoomChange(Math.max(0.3, +(zoom - 0.08).toFixed(2)))}
          title="Riduci zoom"
          className="p-1.5 rounded-md hover:bg-white/10 transition-colors cursor-pointer"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onFitZoom}
          title="Adatta tutto il foglio allo schermo"
          className="px-2 py-1 rounded text-sm font-medium tabular-nums hover:bg-white/15 cursor-pointer whitespace-nowrap"
        >
          {Math.round(zoom * 100)}%
        </button>
        <button
          type="button"
          onClick={() => onZoomChange(Math.min(1.4, +(zoom + 0.08).toFixed(2)))}
          title="Ingrandisci zoom"
          className="p-1.5 rounded-md hover:bg-white/10 transition-colors cursor-pointer"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onFitZoom}
          title="Adatta l'intero foglio allo schermo"
          className="px-2 py-1 rounded-md bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer whitespace-nowrap"
        >
          Adatta
        </button>

        <div className="w-px h-5 bg-white/15 mx-1" />

        <button
          type="button"
          onClick={onToggleSnap}
          title="Allineamento magnetico a scatti di 10px: aiuta a spostare e allineare con precisione gli elementi tra loro"
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
            snapToGrid ? 'bg-[#2b6cb0] text-white' : 'hover:bg-white/10 text-[#d1d7e0]'
          }`}
        >
          <Magnet className="w-4 h-4" />
          <span className="hidden xl:inline">Allinea</span>
        </button>

        <button
          type="button"
          onClick={onToggleMargins}
          title="Mostra/nascondi guide margini di stampa"
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
            showMargins ? 'bg-[#2b6cb0] text-white' : 'hover:bg-white/10 text-[#d1d7e0]'
          }`}
        >
          <Grid className="w-4 h-4" />
          <span className="hidden xl:inline">Margini</span>
        </button>

        <button
          type="button"
          onClick={onClearSheet}
          title="Svuota tutto il foglio"
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-sm font-medium hover:bg-rose-500/25 text-rose-200 transition-colors cursor-pointer whitespace-nowrap"
        >
          <Eraser className="w-4 h-4" />
          <span className="hidden xl:inline">Svuota</span>
        </button>
      </div>

      {/* Export & Print Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onExportPng}
          disabled={isExporting}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#424a57] hover:bg-[#4f5968] text-white text-sm font-semibold border border-white/15 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60"
        >
          <Download className="w-4 h-4" />
          <span>{isExporting ? 'Salvo...' : 'PNG'}</span>
        </button>

        <button
          type="button"
          onClick={onPrint}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#2b6cb0] hover:bg-[#245994] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
        >
          <Printer className="w-4 h-4" />
          <span>Stampa / PDF</span>
        </button>
      </div>
    </header>
  );
};
