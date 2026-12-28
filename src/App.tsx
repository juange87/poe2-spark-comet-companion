import { useState } from 'react';
import {
  BookOpen,
  Compass,
  Gamepad2,
  Gem,
  Settings,
  Shield,
  TrafficCone,
  Zap,
} from 'lucide-react';
import {
  COA_TRANSITION_CHECKLIST,
  PHASES,
  type PhaseId,
} from './data/buildData';
import { useCompanionState, type SectionTab } from './hooks/usePersistentState';
import {
  BeginnerGuideView,
  type BeginnerSubTab,
} from './components/BeginnerGuideView';
import { CoaChecklistView } from './components/CoaChecklistView';
import {
  CombosSection,
  GearSection,
  GemsSection,
  MilestonesSection,
} from './components/PhaseTabs';
import { ResetDialog } from './components/ResetDialog';

const NAV_TABS: { id: SectionTab; label: string; icon: typeof Zap }[] = [
  { id: 'combos', label: 'Combos', icon: Zap },
  { id: 'gems', label: 'Gemas', icon: Gem },
  { id: 'gear', label: 'Equipo', icon: Shield },
  { id: 'milestones', label: 'Hitos', icon: Compass },
  { id: 'coa', label: 'CoA Check', icon: TrafficCone },
];

export default function App() {
  const {
    state,
    setPhaseId,
    setActiveTab,
    toggleShowGemHelp,
    toggleItem,
    toggleSkillGroup,
    resetProgress,
  } = useCompanionState();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [beginnerSubTab, setBeginnerSubTab] = useState<BeginnerSubTab>('start');

  const openBeginnerAt = (subTab: BeginnerSubTab) => {
    setBeginnerSubTab(subTab);
    setActiveTab('beginner');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSelectPhase = (phaseId: PhaseId) => {
    setPhaseId(phaseId);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSelectTab = (tab: SectionTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const currentPhase = PHASES.find((p) => p.id === state.phaseId) ?? PHASES[0];

  const coaTotal = COA_TRANSITION_CHECKLIST.length;
  const coaDone = COA_TRANSITION_CHECKLIST.filter(
    (item) => state.checkedItems[item.id],
  ).length;
  const coaDotColor =
    coaDone === coaTotal
      ? 'bg-emerald-400'
      : coaDone > 0
        ? 'bg-amber-400'
        : 'bg-rose-500';

  const totalCheckedOverall = Object.values(state.checkedItems).filter(Boolean).length;

  const phaseGemStats = (phaseId: PhaseId) => {
    const p = PHASES.find((item) => item.id === phaseId);
    if (!p) return { done: 0, total: 0 };
    let total = 0;
    let done = 0;
    for (const s of p.skills) {
      total += 1 + s.supports.length;
      if (state.checkedItems[s.id]) done += 1;
      for (const sup of s.supports) {
        if (state.checkedItems[sup.id]) done += 1;
      }
    }
    return { done, total };
  };

  const currentGems = phaseGemStats(currentPhase.id);

  return (
    <div className="min-h-dvh bg-[#080b12] text-slate-100">
      {/* Sticky Top Header + Fixed 8-Phase Selector (4x2 grid, zero horizontal scroll) */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#080b12]/95 backdrop-blur-md">
        <div className="mx-auto max-w-xl px-3 pt-2.5 pb-2">
          {/* Top title row */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500/25 to-indigo-500/25 ring-1 ring-sky-400/40">
                <Zap className="h-4 w-4 text-sky-300" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h1 className="truncate text-sm font-extrabold tracking-tight text-slate-50">
                  SPARK COMET
                </h1>
                <p className="truncate text-[11px] text-slate-400">
                  Stormweaver 1.0
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  state.activeTab === 'beginner'
                    ? handleSelectTab('combos')
                    : openBeginnerAt('start')
                }
                aria-pressed={state.activeTab === 'beginner'}
                className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border px-2.5 text-xs font-bold transition-colors ${
                  state.activeTab === 'beginner'
                    ? 'border-sky-400 bg-sky-500/20 text-sky-100'
                    : 'border-sky-500/35 bg-sky-950/35 text-sky-300 hover:border-sky-400/60'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Novato</span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectTab('coa')}
                aria-label={`Semáforo CoA Comet: ${coaDone} de ${coaTotal} completados`}
                className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border px-2.5 text-xs font-bold transition-colors ${
                  state.activeTab === 'coa'
                    ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200'
                    : 'border-slate-800 bg-slate-900/90 text-slate-200 hover:border-slate-700'
                }`}
              >
                <span className={`h-2.5 w-2.5 rounded-full ${coaDotColor}`} />
                <span>
                  {coaDone}/{coaTotal}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                aria-label="Abrir ajustes y reiniciar progreso"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/90 text-slate-300 hover:border-slate-700 hover:text-slate-100"
              >
                <Settings className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 8-Phase Fixed Grid (4 columns x 2 rows = 0 horizontal scroll, >=44px tap targets) */}
          <nav
            aria-label="Selector de fases de la build"
            className="mt-2 grid grid-cols-4 gap-1.5"
          >
            {PHASES.map((phase) => {
              const isSelected = phase.id === currentPhase.id && state.activeTab !== 'beginner';
              const isEndgame = phase.id === 'spark-swap' || phase.id === 'coa-comet';
              const stats = phaseGemStats(phase.id);
              const phaseDone = stats.total > 0 && stats.done === stats.total;

              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => handleSelectPhase(phase.id)}
                  aria-current={isSelected ? 'page' : undefined}
                  className={`relative flex min-h-11 flex-col items-center justify-center rounded-xl border px-1 py-1 text-center transition-all ${
                    isSelected
                      ? isEndgame
                        ? 'border-indigo-400 bg-indigo-500/25 text-white shadow-[0_0_16px_rgba(129,140,248,0.28)]'
                        : 'border-sky-400 bg-sky-500/20 text-white shadow-[0_0_16px_rgba(56,189,248,0.25)]'
                      : 'border-slate-800/90 bg-[#101624] text-slate-300 hover:border-slate-700 hover:text-slate-100'
                  }`}
                >
                  <span className="text-[11px] font-bold leading-tight">
                    {phase.shortLabel}
                  </span>
                  <span
                    className={`mt-0.5 text-[9px] font-medium leading-none ${
                      isSelected ? 'text-sky-200' : 'text-slate-500'
                    }`}
                  >
                    {phaseDone
                      ? '✓ Listo'
                      : phase.levelRange
                          .replace(' (Mapas iniciales)', '')
                          .replace(' (Endgame Completo)', '')}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-xl px-3 pt-3 pb-28">
        {state.activeTab === 'beginner' ? (
          <BeginnerGuideView
            key={beginnerSubTab}
            currentPhaseLabel={currentPhase.shortLabel}
            initialSubTab={beginnerSubTab}
            onBackToPhase={() => handleSelectTab('combos')}
          />
        ) : state.activeTab === 'coa' ? (
          <>
            <div className="mb-3 px-0.5">
              <h2 className="text-lg font-extrabold tracking-tight text-slate-50">
                Transición a Endgame: CoA Comet
              </h2>
              <p className="text-xs text-slate-400">
                Checklist obligatorio tipo semáforo antes de abandonar Spark Swap
              </p>
            </div>
            <CoaChecklistView
              checkedItems={state.checkedItems}
              onToggleItem={toggleItem}
              onGoToCoaPhase={() => {
                handleSelectPhase('coa-comet');
                handleSelectTab('gems');
              }}
            />
          </>
        ) : (
          <>
            {/* Xbox Build Planner .build reminder */}
            <div className="mb-3.5 rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/35 via-[#0f1728] to-[#101624] px-3.5 py-2.5">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
                  <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">
                      Build Planner Xbox · Archivo activo
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {currentPhase.levelRange}
                    </span>
                  </div>
                  <p className="mt-0.5 break-words font-mono text-xs font-semibold text-slate-100">
                    {currentPhase.buildFileName}
                  </p>
                </div>
              </div>
            </div>

            {/* Phase Heading */}
            <div className="mb-3 px-0.5">
              <h2 className="text-lg font-extrabold tracking-tight text-slate-50">
                {currentPhase.title}
              </h2>
              <p className="text-xs text-slate-400">{currentPhase.subtitle}</p>
            </div>

            {/* Active Section Content */}
            {state.activeTab === 'combos' && <CombosSection phase={currentPhase} />}
            {state.activeTab === 'gems' && (
              <GemsSection
                phase={currentPhase}
                checkedItems={state.checkedItems}
                showGemHelp={state.showGemHelp}
                onToggleGemHelp={toggleShowGemHelp}
                onToggleItem={toggleItem}
                onToggleSkillGroup={toggleSkillGroup}
                onOpenGemGuide={() => openBeginnerAt('gems')}
              />
            )}
            {state.activeTab === 'gear' && (
              <GearSection
                phase={currentPhase}
                onOpenLootGuide={() => openBeginnerAt('loot')}
              />
            )}
            {state.activeTab === 'milestones' && (
              <MilestonesSection
                phase={currentPhase}
                onOpenCoaChecklist={() => handleSelectTab('coa')}
              />
            )}
          </>
        )}
      </main>

      {/* Fixed Bottom Thumb Navigation */}
      <nav
        aria-label="Secciones de la fase"
        className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-slate-800/90 bg-[#090d16]/95 backdrop-blur-md"
      >
        <div className="mx-auto grid max-w-xl grid-cols-5 gap-1 px-2 pt-1.5">
          {NAV_TABS.map(({ id, label, icon: Icon }) => {
            const active = state.activeTab === id;
            const showGemBadge = id === 'gems' && currentGems.total > 0;
            const showCoaDot = id === 'coa';

            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelectTab(id)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-[11px] font-semibold transition-colors ${
                  active
                    ? 'bg-sky-500/15 text-sky-300'
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                }`}
              >
                <span className="relative">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  {showCoaDot && (
                    <span
                      className={`absolute -top-0.5 -right-1.5 h-2.5 w-2.5 rounded-full ring-2 ring-[#090d16] ${coaDotColor}`}
                    />
                  )}
                </span>
                <span className="leading-none">{label}</span>
                {showGemBadge && (
                  <span className="text-[9px] font-bold text-slate-400">
                    {currentGems.done}/{currentGems.total}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Native <dialog> Settings & Reset Confirmation */}
      <ResetDialog
        open={settingsOpen}
        checkedCount={totalCheckedOverall}
        onClose={() => setSettingsOpen(false)}
        onConfirmReset={resetProgress}
      />
    </div>
  );
}
