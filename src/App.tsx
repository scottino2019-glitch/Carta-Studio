/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { CanvasWorkspace } from './components/CanvasWorkspace';
import { LeftMenu } from './components/LeftMenu';
import { ProjectsModal } from './components/ProjectsModal';
import { RightInspector } from './components/RightInspector';
import { TopBar } from './components/TopBar';
import {
  PAGE_DIMENSIONS,
  STARTER_TEMPLATES,
  createElementFactory,
  createEmptyProject,
  isDarkColor,
  uid,
} from './data/presets';
import {
  BubbleShape,
  PlannerElement,
  PlannerProject,
  PostItVariant,
  SheetConfig,
  WashiPattern,
} from './types/planner';

const STORAGE_KEY = 'cartastudio_projects_v1';

interface HistoryState {
  sheet: SheetConfig;
  elements: PlannerElement[];
}

function normalizeZIndices(elements: PlannerElement[]): PlannerElement[] {
  const sorted = [...elements].sort((a, b) => a.zIndex - b.zIndex);
  const zMap = new Map<string, number>();
  sorted.forEach((el, idx) => zMap.set(el.id, idx + 1));
  return elements.map((el) => ({ ...el, zIndex: zMap.get(el.id) ?? el.zIndex }));
}

function loadInitialProjects(): PlannerProject[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PlannerProject[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((proj) => ({
          ...proj,
          sheet:
            proj.sheet?.patternColor === '#CBD5E1' && proj.sheet?.patternOpacity === 0.65
              ? {
                  ...proj.sheet,
                  patternColor: '#94A3B8',
                  patternOpacity: 0.85,
                }
              : proj.sheet,
          elements: Array.isArray(proj.elements) ? normalizeZIndices(proj.elements) : [],
        }));
      }
    }
  } catch {
    // ignore storage errors
  }
  // Always start with a blank sheet as requested
  return [createEmptyProject('Foglio senza titolo')];
}

export default function App() {
  const [projects, setProjects] = useState<PlannerProject[]>(loadInitialProjects);
  const [currentId, setCurrentId] = useState<string>(() => projects[0].id);

  const currentProject =
    projects.find((p) => p.id === currentId) ?? projects[0];

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(0.55);
  const [snapToGrid, setSnapToGrid] = useState<boolean>(true);
  const [showMargins, setShowMargins] = useState<boolean>(true);
  const [isProjectsOpen, setIsProjectsOpen] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);

  const [past, setPast] = useState<HistoryState[]>([]);
  const [future, setFuture] = useState<HistoryState[]>([]);

  const sheetRef = useRef<HTMLDivElement | null>(null);
  const workspaceHostRef = useRef<HTMLDivElement | null>(null);

  const computeFitZoom = useCallback(() => {
    const host = workspaceHostRef.current;
    const dims = PAGE_DIMENSIONS[currentProject.sheet.format];
    if (!host) return;
    const availW = Math.max(240, host.clientWidth - 64);
    const availH = Math.max(240, host.clientHeight - 56);
    const fit = Math.min(availW / dims.width, availH / dims.height, 1.0);
    setZoom(Math.max(0.28, Number(fit.toFixed(2))));
  }, [currentProject.sheet.format]);

  // Fit sheet to viewport on first render and whenever page format changes
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      computeFitZoom();
    });
    return () => cancelAnimationFrame(id);
  }, [computeFitZoom]);

  // Persist projects to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // ignore storage quota errors
    }
  }, [projects]);

  // Inject dynamic @page print rule matching the current sheet orientation & format
  useEffect(() => {
    const styleId = 'dynamic-print-page-size';
    let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }
    const printSize = PAGE_DIMENSIONS[currentProject.sheet.format].printSize;
    styleEl.textContent = `@media print { @page { size: ${printSize}; margin: 0; } }`;
  }, [currentProject.sheet.format]);

  const commitProjectState = useCallback(
    (nextSheet: SheetConfig, nextElements: PlannerElement[], pushHistory = true) => {
      if (pushHistory) {
        setPast((prev) => [
          ...prev.slice(-29),
          { sheet: currentProject.sheet, elements: currentProject.elements },
        ]);
        setFuture([]);
      }
      setProjects((prev) =>
        prev.map((p) =>
          p.id === currentProject.id
            ? {
                ...p,
                sheet: nextSheet,
                elements: nextElements,
                updatedAt: Date.now(),
              }
            : p
        )
      );
    },
    [currentProject]
  );

  const handleUpdateSheet = (patch: Partial<SheetConfig>) => {
    commitProjectState({ ...currentProject.sheet, ...patch }, currentProject.elements, true);
  };

  const handleAddElement = (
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
  ) => {
    const isStickerLayer =
      type === 'postit' || type === 'emoji' || type === 'washi' || type === 'bubble' || type === 'text';
    const sortedExisting = [...currentProject.elements].sort((a, b) => a.zIndex - b.zIndex);

    const sheetIsDark =
      currentProject.sheet.paperStyle === 'chalkboard' ||
      isDarkColor(currentProject.sheet.backgroundColor);

    const el = createElementFactory(type, sortedExisting.length + 1, sheetIsDark, options);

    // Offset slightly if elements already exist at default position
    const countOffset = (currentProject.elements.length % 5) * 18;
    const dims = PAGE_DIMENSIONS[currentProject.sheet.format];
    el.x = Math.min(Math.max(24, el.x + countOffset), Math.max(24, dims.width - el.width - 24));
    el.y = Math.min(Math.max(24, el.y + countOffset), Math.max(24, dims.height - el.height - 24));

    let nextOrder: PlannerElement[];
    if (isStickerLayer) {
      nextOrder = [...sortedExisting, el];
    } else {
      // Insert structural widgets (calendars, weekly, etc.) below sticker elements so post-its/emojis stay on top
      const firstStickerIdx = sortedExisting.findIndex(
        (item) =>
          item.type === 'postit' ||
          item.type === 'emoji' ||
          item.type === 'washi' ||
          item.type === 'bubble' ||
          item.type === 'text'
      );
      if (firstStickerIdx === -1) {
        nextOrder = [...sortedExisting, el];
      } else {
        nextOrder = [
          ...sortedExisting.slice(0, firstStickerIdx),
          el,
          ...sortedExisting.slice(firstStickerIdx),
        ];
      }
    }

    const normalized = nextOrder.map((item, idx) => ({ ...item, zIndex: idx + 1 }));
    commitProjectState(currentProject.sheet, normalized, true);
    setSelectedId(el.id);
  };

  const handleUpdateElement = (
    id: string,
    patch: Partial<PlannerElement>,
    commitHistory = false
  ) => {
    const nextElements = currentProject.elements.map((el) =>
      el.id === id ? { ...el, ...patch } : el
    );
    commitProjectState(currentProject.sheet, nextElements, commitHistory);
  };

  const handleDeleteElement = useCallback(
    (id: string) => {
      const nextElements = normalizeZIndices(
        currentProject.elements.filter((el) => el.id !== id)
      );
      commitProjectState(currentProject.sheet, nextElements, true);
      if (selectedId === id) setSelectedId(null);
    },
    [commitProjectState, currentProject.elements, currentProject.sheet, selectedId]
  );

  const handleDuplicateElement = (id: string) => {
    const orig = currentProject.elements.find((el) => el.id === id);
    if (!orig) return;
    const sortedExisting = [...currentProject.elements].sort((a, b) => a.zIndex - b.zIndex);
    const copy: PlannerElement = {
      ...JSON.parse(JSON.stringify(orig)),
      id: uid(orig.type),
      x: orig.x + 22,
      y: orig.y + 22,
      zIndex: sortedExisting.length + 1,
      locked: false,
    };
    const normalized = [...sortedExisting, copy].map((item, idx) => ({
      ...item,
      zIndex: idx + 1,
    }));
    commitProjectState(currentProject.sheet, normalized, true);
    setSelectedId(copy.id);
  };

  const handleLayerChange = (id: string, direction: 'up' | 'down') => {
    const sorted = [...currentProject.elements].sort((a, b) => a.zIndex - b.zIndex);
    const idx = sorted.findIndex((e) => e.id === id);
    if (idx === -1) return;

    const nextOrder = [...sorted];
    if (direction === 'up' && idx < nextOrder.length - 1) {
      [nextOrder[idx], nextOrder[idx + 1]] = [nextOrder[idx + 1], nextOrder[idx]];
    } else if (direction === 'down' && idx > 0) {
      [nextOrder[idx], nextOrder[idx - 1]] = [nextOrder[idx - 1], nextOrder[idx]];
    } else {
      return;
    }

    const normalized = nextOrder.map((el, i) => ({ ...el, zIndex: i + 1 }));
    commitProjectState(currentProject.sheet, normalized, true);
  };

  const handleUndo = useCallback(() => {
    if (past.length === 0) return;
    const previous = past[past.length - 1];
    setFuture((f) => [
      { sheet: currentProject.sheet, elements: currentProject.elements },
      ...f,
    ]);
    setPast((p) => p.slice(0, -1));
    setProjects((prev) =>
      prev.map((p) =>
        p.id === currentProject.id
          ? {
              ...p,
              sheet: previous.sheet,
              elements: previous.elements,
              updatedAt: Date.now(),
            }
          : p
      )
    );
  }, [currentProject, past]);

  const handleRedo = useCallback(() => {
    if (future.length === 0) return;
    const next = future[0];
    setPast((p) => [
      ...p,
      { sheet: currentProject.sheet, elements: currentProject.elements },
    ]);
    setFuture((f) => f.slice(1));
    setProjects((prev) =>
      prev.map((p) =>
        p.id === currentProject.id
          ? {
              ...p,
              sheet: next.sheet,
              elements: next.elements,
              updatedAt: Date.now(),
            }
          : p
      )
    );
  }, [currentProject, future]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName.toLowerCase();
      const isTyping = activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select';

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) {
        if (!isTyping) {
          e.preventDefault();
          handleUndo();
        }
      } else if (
        ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'y') ||
        ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'z')
      ) {
        if (!isTyping) {
          e.preventDefault();
          handleRedo();
        }
      } else if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId && !isTyping) {
        e.preventDefault();
        handleDeleteElement(selectedId);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleDeleteElement, handleRedo, handleUndo, selectedId]);

  const handleClearSheet = () => {
    if (currentProject.elements.length === 0) return;
    commitProjectState(currentProject.sheet, [], true);
    setSelectedId(null);
  };

  const handleChangeProjectName = (name: string) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === currentProject.id ? { ...p, name } : p))
    );
  };

  const handleNewBlank = () => {
    const fresh = createEmptyProject(`Foglio ${projects.length + 1}`);
    setProjects((prev) => [fresh, ...prev]);
    setCurrentId(fresh.id);
    setSelectedId(null);
    setPast([]);
    setFuture([]);
  };

  const handleApplyTemplate = (templateId: string) => {
    const tpl = STARTER_TEMPLATES.find((t) => t.id === templateId);
    if (!tpl) return;
    const created = tpl.create();
    setProjects((prev) => [created, ...prev]);
    setCurrentId(created.id);
    setSelectedId(null);
    setPast([]);
    setFuture([]);
  };

  const handleLoadProject = (proj: PlannerProject) => {
    setCurrentId(proj.id);
    setSelectedId(null);
    setPast([]);
    setFuture([]);
  };

  const handleDeleteProject = (id: string) => {
    setProjects((prev) => {
      const next = prev.filter((p) => p.id !== id);
      if (next.length === 0) {
        const fallback = createEmptyProject();
        setCurrentId(fallback.id);
        return [fallback];
      }
      if (id === currentId) {
        setCurrentId(next[0].id);
      }
      return next;
    });
  };

  const handlePrint = () => {
    setSelectedId(null);
    setTimeout(() => {
      window.print();
    }, 60);
  };

  const handleExportPng = async () => {
    if (!sheetRef.current) return;
    setSelectedId(null);
    setIsExporting(true);
    try {
      await new Promise((r) => setTimeout(r, 80));
      const dims = PAGE_DIMENSIONS[currentProject.sheet.format];
      const dataUrl = await toPng(sheetRef.current, {
        width: dims.width,
        height: dims.height,
        pixelRatio: 2,
        style: {
          transform: 'scale(1)',
          transformOrigin: 'top left',
        },
      });
      const link = document.createElement('a');
      link.download = `${currentProject.name.replace(/\s+/g, '_').toLowerCase() || 'planner'}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      // Fallback to print if browser blocks font canvas export
      window.print();
    } finally {
      setIsExporting(false);
    }
  };

  const selectedElement =
    currentProject.elements.find((e) => e.id === selectedId) ?? null;

  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden bg-[#555d6b] print-app-root">
      <TopBar
        projectName={currentProject.name}
        onChangeName={handleChangeProjectName}
        canUndo={past.length > 0}
        canRedo={future.length > 0}
        onUndo={handleUndo}
        onRedo={handleRedo}
        zoom={zoom}
        onZoomChange={setZoom}
        onFitZoom={computeFitZoom}
        snapToGrid={snapToGrid}
        onToggleSnap={() => setSnapToGrid((v) => !v)}
        showMargins={showMargins}
        onToggleMargins={() => setShowMargins((v) => !v)}
        onOpenProjects={() => setIsProjectsOpen(true)}
        onClearSheet={handleClearSheet}
        onExportPng={handleExportPng}
        onPrint={handlePrint}
        isExporting={isExporting}
      />

      <div className="flex-1 flex min-h-0 overflow-hidden print-main-row">
        <LeftMenu
          sheet={currentProject.sheet}
          onUpdateSheet={handleUpdateSheet}
          onAddElement={handleAddElement}
          onOpenTemplates={() => setIsProjectsOpen(true)}
        />

        <CanvasWorkspace
          sheet={currentProject.sheet}
          elements={currentProject.elements}
          selectedId={selectedId}
          zoom={zoom}
          snapToGrid={snapToGrid}
          showPrintMargins={showMargins}
          isExporting={isExporting}
          sheetRef={sheetRef}
          hostRef={workspaceHostRef}
          onSelect={setSelectedId}
          onUpdateElement={handleUpdateElement}
          onDeleteElement={handleDeleteElement}
          onDuplicateElement={handleDuplicateElement}
          onLayerChange={handleLayerChange}
        />

        <RightInspector
          sheet={currentProject.sheet}
          elements={currentProject.elements}
          selectedElement={selectedElement}
          onUpdateSheet={handleUpdateSheet}
          onUpdateElement={handleUpdateElement}
          onSelectElement={setSelectedId}
          onLayerChange={handleLayerChange}
          onDeleteElement={handleDeleteElement}
        />
      </div>

      <ProjectsModal
        isOpen={isProjectsOpen}
        savedProjects={projects}
        currentProjectId={currentProject.id}
        onClose={() => setIsProjectsOpen(false)}
        onNewBlank={handleNewBlank}
        onLoadProject={handleLoadProject}
        onDeleteProject={handleDeleteProject}
        onApplyTemplate={handleApplyTemplate}
      />
    </div>
  );
}
