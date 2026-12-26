import { useEffect, useState } from 'react';
import type { PhaseId } from '../data/buildData';

export type SectionTab = 'combos' | 'gems' | 'gear' | 'milestones' | 'coa' | 'beginner';

export interface CompanionState {
  phaseId: PhaseId;
  activeTab: SectionTab;
  showGemHelp: boolean;
  checkedItems: Record<string, boolean>;
}

const STORAGE_KEY = 'poe2-spark-comet-companion:v1';

const DEFAULT_STATE: CompanionState = {
  phaseId: 'act1',
  activeTab: 'combos',
  showGemHelp: true,
  checkedItems: {},
};

function loadInitialState(): CompanionState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<CompanionState>;
    return {
      phaseId: parsed.phaseId ?? DEFAULT_STATE.phaseId,
      activeTab: parsed.activeTab ?? DEFAULT_STATE.activeTab,
      showGemHelp:
        typeof parsed.showGemHelp === 'boolean'
          ? parsed.showGemHelp
          : DEFAULT_STATE.showGemHelp,
      checkedItems:
        parsed.checkedItems && typeof parsed.checkedItems === 'object'
          ? parsed.checkedItems
          : {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useCompanionState() {
  const [state, setState] = useState<CompanionState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota / private mode storage errors silently
    }
  }, [state]);

  const setPhaseId = (phaseId: PhaseId) => {
    setState((prev) => ({
      ...prev,
      phaseId,
      activeTab:
        prev.activeTab === 'beginner' ||
        (prev.activeTab === 'coa' && phaseId !== 'coa-comet')
          ? 'combos'
          : prev.activeTab,
    }));
  };

  const setActiveTab = (activeTab: SectionTab) => {
    setState((prev) => ({ ...prev, activeTab }));
  };

  const toggleShowGemHelp = () => {
    setState((prev) => ({ ...prev, showGemHelp: !prev.showGemHelp }));
  };

  const toggleItem = (itemId: string) => {
    setState((prev) => ({
      ...prev,
      checkedItems: {
        ...prev.checkedItems,
        [itemId]: !prev.checkedItems[itemId],
      },
    }));
  };

  const toggleSkillGroup = (skillId: string, supportIds: string[], checked: boolean) => {
    setState((prev) => {
      const next = { ...prev.checkedItems, [skillId]: checked };
      for (const sid of supportIds) {
        next[sid] = checked;
      }
      return { ...prev, checkedItems: next };
    });
  };

  const resetProgress = () => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return {
    state,
    setPhaseId,
    setActiveTab,
    toggleShowGemHelp,
    toggleItem,
    toggleSkillGroup,
    resetProgress,
  };
}
