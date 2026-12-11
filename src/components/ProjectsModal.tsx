import React from 'react';
import { FilePlus2, FolderOpen, Sparkles, Trash2, X } from 'lucide-react';
import { STARTER_TEMPLATES } from '../data/presets';
import { PlannerProject } from '../types/planner';

interface Props {
  isOpen: boolean;
  savedProjects: PlannerProject[];
  currentProjectId: string;
  onClose: () => void;
  onNewBlank: () => void;
  onLoadProject: (proj: PlannerProject) => void;
  onDeleteProject: (id: string) => void;
  onApplyTemplate: (templateId: string) => void;
}

export const ProjectsModal: React.FC<Props> = ({
  isOpen,
  savedProjects,
  currentProjectId,
  onClose,
  onNewBlank,
  onLoadProject,
  onDeleteProject,
  onApplyTemplate,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-6 no-print"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#dfe3ea] border border-[#9aa3b2] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#343b46] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FolderOpen className="w-5 h-5 text-[#60a5fa]" />
            <h2 className="text-lg font-bold">I Miei Fogli & Modelli Rapidi</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/15 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto studio-scroll space-y-6">
          {/* Quick Start Templates */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-[#1c222d] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#2b6cb0]" />
                <span>Inizia da un Foglio Vuoto o da un Modello</span>
              </h3>
              <button
                type="button"
                onClick={() => {
                  onNewBlank();
                  onClose();
                }}
                className="px-3.5 py-2 rounded-lg bg-[#2b6cb0] hover:bg-[#245994] text-white text-sm font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <FilePlus2 className="w-4 h-4" />
                <span>Nuovo Foglio Vuoto</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {STARTER_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => {
                    onApplyTemplate(tpl.id);
                    onClose();
                  }}
                  className="p-4 rounded-xl bg-[#eceff4] hover:bg-white border border-[#bcc3cf] hover:border-[#2b6cb0] text-left transition-all cursor-pointer flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="text-sm font-bold text-[#1c222d]">{tpl.title}</div>
                    <div className="text-xs text-[#4b5566] mt-1 leading-relaxed">
                      {tpl.subtitle}
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#2b6cb0]">Apri modello →</span>
                </button>
              ))}
            </div>
          </div>

          {/* Saved local projects */}
          <div className="pt-4 border-t border-[#bcc3cf]">
            <h3 className="text-base font-bold text-[#1c222d] mb-3">
              Fogli Salvati su questo Dispositivo ({savedProjects.length})
            </h3>
            {savedProjects.length === 0 ? (
              <div className="p-4 rounded-lg bg-[#eceff4] border border-[#c6cdd8] text-sm text-[#4b5566]">
                I tuoi fogli vengono salvati automaticamente in locale mentre lavori.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {savedProjects.map((proj) => {
                  const isCurrent = proj.id === currentProjectId;
                  return (
                    <div
                      key={proj.id}
                      onClick={() => {
                        onLoadProject(proj);
                        onClose();
                      }}
                      className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                        isCurrent
                          ? 'bg-[#2b6cb0]/10 border-[#2b6cb0]'
                          : 'bg-[#eceff4] hover:bg-white border-[#bcc3cf]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#1c222d] truncate">
                          {proj.name}
                        </div>
                        <div className="text-xs text-[#4b5566] mt-0.5">
                          {proj.elements.length} elementi ·{' '}
                          {new Date(proj.updatedAt).toLocaleDateString('it-IT', {
                            day: '2-digit',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                      </div>
                      {savedProjects.length > 1 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteProject(proj.id);
                          }}
                          className="p-2 rounded-lg hover:bg-rose-500/15 text-rose-600 cursor-pointer shrink-0"
                          title="Elimina foglio"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
