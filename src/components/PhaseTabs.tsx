import {
  AlertCircle,
  AlertTriangle,
  Award,
  CheckCheck,
  Compass,
  Flame,
  Gem,
  HelpCircle,
  Shield,
  Sparkles,
  Swords,
  Zap,
} from 'lucide-react';
import { GEM_HELP } from '../data/beginnerData';
import type { PhaseData, SkillGroup, WeaponSetTag } from '../data/buildData';

function getWeaponBadge(tag: WeaponSetTag, spiritCost?: number) {
  switch (tag) {
    case 'set1':
      return {
        label: 'Weapon Set 1',
        cls: 'border-sky-500/40 bg-sky-500/15 text-sky-300',
      };
    case 'set2':
      return {
        label: 'Weapon Set 2 · Chiming Staff',
        cls: 'border-amber-500/45 bg-amber-500/15 text-amber-300',
      };
    case 'spirit':
      return {
        label: spiritCost ? `Spirit · ${spiritCost}` : 'Spirit Buff',
        cls: 'border-purple-500/45 bg-purple-500/15 text-purple-300',
      };
    case 'staff':
      return {
        label: 'Implícito de Bastón',
        cls: 'border-slate-600/60 bg-slate-800/80 text-slate-300',
      };
  }
}

export function CombosSection({ phase }: { phase: PhaseData }) {
  return (
    <section className="space-y-3.5" aria-label="Cómo se juega y combos">
      {/* Clear card */}
      <article className="rounded-2xl border border-sky-500/35 bg-gradient-to-br from-[#101c31] via-[#101624] to-[#0d1322] p-4 shadow-lg">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300">
            <Zap className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
              Limpieza de mapas (Clear)
            </p>
            <h2 className="text-base font-bold text-slate-100">Rotación rápida</h2>
          </div>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
          {phase.combos.clear.summary}
        </p>
        <ol className="mt-3 space-y-2">
          {phase.combos.clear.steps.map((step, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 rounded-xl border border-slate-800/90 bg-slate-950/60 px-3 py-2.5 text-sm leading-snug text-slate-100"
            >
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-500/20 text-xs font-extrabold text-sky-300">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </article>

      {/* Single Target card */}
      <article className="rounded-2xl border border-orange-500/35 bg-gradient-to-br from-[#231416] via-[#151422] to-[#101624] p-4 shadow-lg">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500/20 text-orange-300">
            <Swords className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-orange-400">
              Jefes y Raros (Single Target)
            </p>
            <h2 className="text-base font-bold text-slate-100">Combo de Burst</h2>
          </div>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
          {phase.combos.singleTarget.summary}
        </p>
        <ol className="mt-3 space-y-2">
          {phase.combos.singleTarget.steps.map((step, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 rounded-xl border border-slate-800/90 bg-slate-950/60 px-3 py-2.5 text-sm leading-snug text-slate-100"
            >
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500/20 text-xs font-extrabold text-orange-300">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </article>

      {/* Spirit & Ascendancy compact reminder */}
      <div className="grid grid-cols-1 gap-2.5 rounded-2xl border border-slate-800 bg-[#101624] p-3.5 text-xs">
        <div className="flex items-start gap-2.5">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" aria-hidden="true" />
          <div>
            <span className="font-bold text-purple-300">Spirit en esta fase: </span>
            <span className="text-slate-300">{phase.spiritSummary}</span>
          </div>
        </div>
        <div className="flex items-start gap-2.5 border-t border-slate-800/80 pt-2.5">
          <Flame className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
          <div>
            <span className="font-bold text-amber-300">Ascendencia: </span>
            <span className="text-slate-300">{phase.ascendancyNote}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

interface GemsSectionProps {
  phase: PhaseData;
  checkedItems: Record<string, boolean>;
  showGemHelp: boolean;
  onToggleGemHelp: () => void;
  onToggleItem: (id: string) => void;
  onToggleSkillGroup: (skillId: string, supportIds: string[], checked: boolean) => void;
  onOpenGemGuide: () => void;
}

export function GemsSection({
  phase,
  checkedItems,
  showGemHelp,
  onToggleGemHelp,
  onToggleItem,
  onToggleSkillGroup,
  onOpenGemGuide,
}: GemsSectionProps) {
  const countGroup = (g: SkillGroup) => {
    const total = 1 + g.supports.length;
    const done =
      (checkedItems[g.id] ? 1 : 0) +
      g.supports.filter((s) => checkedItems[s.id]).length;
    return { done, total };
  };

  const totalPhaseChecks = phase.skills.reduce((acc, g) => acc + 1 + g.supports.length, 0);
  const donePhaseChecks = phase.skills.reduce(
    (acc, g) => acc + countGroup(g).done,
    0,
  );

  return (
    <section className="space-y-3" aria-label="Gemas y enlaces de esta fase">
      {/* Phase gem progress bar + Beginner help toggle */}
      <div className="rounded-2xl border border-slate-800 bg-[#101624] p-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Gem className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Checklist de gemas ({phase.shortLabel})
            </span>
          </div>
          <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-xs font-bold text-sky-300">
            {donePhaseChecks} / {totalPhaseChecks}
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-900">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 transition-all duration-300"
            style={{
              width: `${totalPhaseChecks > 0 ? (donePhaseChecks / totalPhaseChecks) * 100 : 0}%`,
            }}
          />
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-slate-800/80 pt-2.5">
          <p className="text-[11px] leading-snug text-slate-400">
            Nombres en <span className="font-semibold text-slate-200">inglés oficial 1.0</span>{' '}
            (entre paréntesis si cambió el nombre).
          </p>
          <button
            type="button"
            onClick={onToggleGemHelp}
            aria-pressed={showGemHelp}
            className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border px-2.5 text-[11px] font-bold transition-colors ${
              showGemHelp
                ? 'border-sky-400/50 bg-sky-500/15 text-sky-200'
                : 'border-slate-700 bg-slate-900 text-slate-400'
            }`}
          >
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            {showGemHelp ? 'Ayuda: ON' : 'Ayuda: OFF'}
          </button>
        </div>

        {showGemHelp && (
          <div className="mt-2.5 space-y-1.5 rounded-xl border border-sky-500/25 bg-slate-950/75 p-2.5 text-[11px] leading-snug text-slate-300">
            <p>
              <strong className="text-sky-300">¿Subir nivel o tallar nueva?</strong> Si ya tienes
              las gemas de esta fase, usa las <em>Uncut Gems</em> nuevas para{' '}
              <strong className="text-slate-100">subir de nivel</strong> las existentes (ignora el
              resto de gemas de la Sorceress).
            </p>
            <p>
              <strong className="text-amber-300">¿No ves una gema en Xbox?</strong> Desactiva el
              filtro <em>Recommended</em> / abre <strong>All Gems / All Supports</strong> (ej.{' '}
              <em>Contagion</em> está en Occult).
            </p>
            <button
              type="button"
              onClick={onOpenGemGuide}
              className="mt-1 inline-flex min-h-9 items-center gap-1 font-bold text-sky-300 underline decoration-sky-400/50 underline-offset-2 hover:text-sky-200"
            >
              Ver prioridad exacta de subida de gemas →
            </button>
          </div>
        )}
      </div>

      {/* Skill Cards */}
      {phase.skills.map((skill) => {
        const badge = getWeaponBadge(skill.weaponSet, skill.spiritCost);
        const { done, total } = countGroup(skill);
        const allChecked = done === total;
        const skillChecked = Boolean(checkedItems[skill.id]);
        const skillHelp = GEM_HELP[skill.name];

        return (
          <article
            key={skill.id}
            className={`rounded-2xl border p-3.5 transition-colors ${
              allChecked
                ? 'border-sky-500/40 bg-sky-950/15'
                : 'border-slate-800 bg-[#101624]'
            }`}
          >
            {/* Header row */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-bold ${badge.cls}`}
                >
                  {badge.label}
                </span>
                {skill.minLevel && (
                  <span className="rounded-md border border-slate-700 bg-slate-900 px-1.5 py-0.5 text-[11px] font-semibold text-slate-300">
                    Nv. {skill.minLevel}+
                  </span>
                )}
                {skill.badge && (
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide ${
                      skill.badge === 'NUEVA'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : skill.badge === 'SWAP'
                          ? 'bg-amber-500/20 text-amber-300'
                          : 'bg-sky-500/20 text-sky-300'
                    }`}
                  >
                    {skill.badge}
                  </span>
                )}
              </div>

              {skill.supports.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    onToggleSkillGroup(
                      skill.id,
                      skill.supports.map((s) => s.id),
                      !allChecked,
                    )
                  }
                  aria-label={
                    allChecked
                      ? `Desmarcar grupo ${skill.name}`
                      : `Marcar todo el grupo ${skill.name}`
                  }
                  className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-lg border border-slate-700/80 bg-slate-900/90 px-2.5 text-[11px] font-semibold text-slate-300 hover:border-sky-500/50 hover:text-sky-300"
                >
                  <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {done}/{total}
                </button>
              )}
            </div>

            {/* Active Skill checkbox */}
            <label className="poe-check-label mt-1.5 items-start py-1">
              <input
                type="checkbox"
                checked={skillChecked}
                onChange={() => onToggleItem(skill.id)}
                className="poe-checkbox mt-0.5"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <span
                    className={`text-base font-bold ${
                      skillChecked
                        ? 'text-sky-300/80 line-through decoration-sky-500/60'
                        : 'text-slate-50'
                    }`}
                  >
                    {skill.name}
                  </span>
                  <span className="text-xs text-slate-400">{skill.role}</span>
                </div>
                {skill.extraSpiritNote && (
                  <p className="text-[11px] font-medium text-purple-300">
                    {skill.extraSpiritNote}
                  </p>
                )}
                {showGemHelp && skillHelp && (
                  <p className="mt-1 text-xs leading-snug text-slate-300">
                    <span className="mr-1.5 inline-block rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-sky-300">
                      {skillHelp.uncutType}
                    </span>
                    {skillHelp.summary}
                  </p>
                )}
              </div>
            </label>

            {skill.note && (
              <p className="mt-1 rounded-lg border border-sky-500/20 bg-slate-950/75 px-2.5 py-1.5 text-xs text-sky-200">
                {skill.note}
              </p>
            )}

            {/* Linked Supports */}
            {skill.supports.length > 0 && (
              <div className="mt-2 space-y-1 border-t border-slate-800/80 pt-2 pl-2">
                {skill.supports.map((sup) => {
                  const supChecked = Boolean(checkedItems[sup.id]);
                  const supHelp = GEM_HELP[sup.name];
                  return (
                    <label
                      key={sup.id}
                      className="poe-check-label items-start rounded-lg px-2 py-1.5 hover:bg-slate-900/60"
                    >
                      <input
                        type="checkbox"
                        checked={supChecked}
                        onChange={() => onToggleItem(sup.id)}
                        className="poe-checkbox mt-0.5"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span
                            className={`text-sm font-medium ${
                              supChecked
                                ? 'text-slate-400 line-through decoration-slate-500'
                                : sup.isTriggeredSkill
                                  ? 'font-bold text-indigo-300'
                                  : 'text-slate-200'
                            }`}
                          >
                            {sup.isTriggeredSkill ? `★ ${sup.name} (Disparada)` : sup.name}
                          </span>
                          {sup.legacyName && (
                            <span className="text-[11px] text-slate-500">
                              ({sup.legacyName})
                            </span>
                          )}
                          {sup.minLevel && (
                            <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-slate-300">
                              Nv. {sup.minLevel}+
                            </span>
                          )}
                          {sup.badge && (
                            <span
                              className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                sup.badge === 'NUEVA'
                                  ? 'bg-emerald-500/20 text-emerald-300'
                                  : 'bg-indigo-500/20 text-indigo-300'
                              }`}
                            >
                              {sup.badge}
                            </span>
                          )}
                        </div>
                        {showGemHelp && supHelp && (
                          <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                            {supHelp.summary}
                          </p>
                        )}
                      </div>
                    </label>
                  );
                })}
              </div>
            )}
          </article>
        );
      })}
    </section>
  );
}

export function GearSection({
  phase,
  onOpenLootGuide,
}: {
  phase: PhaseData;
  onOpenLootGuide: () => void;
}) {
  return (
    <section className="space-y-3.5" aria-label="Equipo, runas y vendedores">
      {/* Quick link to Beginner Loot Guide */}
      <button
        type="button"
        onClick={onOpenLootGuide}
        className="flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl border border-sky-500/35 bg-sky-950/25 px-4 py-2.5 text-left hover:bg-sky-950/40"
      >
        <div>
          <p className="text-xs font-bold text-sky-200">
            ¿Dudas sobre qué recoger del suelo o qué vender?
          </p>
          <p className="text-[11px] text-slate-300">
            Abre el semáforo de Loot, rutina de ciudad y chuleta de Orbes →
          </p>
        </div>
      </button>

      {/* Quick vendor cheat sheet */}
      <div className="rounded-2xl border border-amber-500/35 bg-amber-950/20 p-4">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-amber-400" aria-hidden="true" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-amber-300">
            Chuleta de Vendedores Xbox (sin regex)
          </h2>
        </div>
        <ul className="mt-2.5 space-y-1.5 text-sm text-slate-200">
          {phase.vendorQuickCheck.map((tip, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Runes */}
      <div className="rounded-2xl border border-slate-800 bg-[#101624] p-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-sky-300">
          Runas recomendadas ({phase.shortLabel})
        </h2>
        <div className="mt-2.5 space-y-2">
          {phase.runes.map((rune, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-800/90 bg-slate-950/60 p-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-bold text-slate-100">{rune.name}</span>
                <span
                  className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                    rune.priority === 'obligatoria'
                      ? 'bg-rose-500/20 text-rose-300'
                      : rune.priority === 'principal'
                        ? 'bg-sky-500/20 text-sky-300'
                        : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {rune.priority} · {rune.where}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">{rune.reason}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Uniques */}
      <div className="rounded-2xl border border-slate-800 bg-[#101624] p-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-amber-300">
          Objetos Únicos útiles
        </h2>
        <div className="mt-2.5 space-y-2">
          {phase.uniques.map((u, i) => (
            <div
              key={i}
              className={`rounded-xl border p-3 ${
                u.mandatory
                  ? 'border-amber-500/60 bg-amber-950/30'
                  : 'border-slate-800/90 bg-slate-950/60'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-bold text-amber-300">{u.name}</span>
                <span
                  className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                    u.mandatory
                      ? 'bg-rose-500/25 text-rose-200'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {u.mandatory ? 'OBLIGATORIO' : 'Opcional'} · {u.slot}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">{u.reason}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Slot-by-slot collapsible priorities using native <details> */}
      <div className="space-y-2">
        <h2 className="px-1 text-xs font-bold uppercase tracking-wider text-slate-400">
          Prioridad de stats por ranura
        </h2>
        {phase.gearPriorities.map((slot, idx) => (
          <details key={slot.slot} className="poe-accordion" open={idx < 2}>
            <summary>
              <div className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-slate-100">{slot.slot}</span>
                {slot.exampleBase && (
                  <span className="block truncate text-xs text-slate-400">
                    Ej: {slot.exampleBase}
                  </span>
                )}
              </div>
            </summary>
            <div className="border-t border-slate-800/80 px-4 py-3">
              <ul className="space-y-1.5 text-sm text-slate-200">
                {slot.priorities.map((p, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              {slot.vendorTip && (
                <p className="mt-2.5 rounded-lg border border-sky-500/25 bg-sky-500/10 px-3 py-2 text-xs text-sky-200">
                  {slot.vendorTip}
                </p>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export function MilestonesSection({
  phase,
  onOpenCoaChecklist,
}: {
  phase: PhaseData;
  onOpenCoaChecklist: () => void;
}) {
  return (
    <section className="space-y-3.5" aria-label="Hitos y consejos clave">
      {/* Mandatory Quest Rewards & Permanent Buffs */}
      {phase.questRewards.length > 0 && (
        <div className="rounded-2xl border border-emerald-500/35 bg-emerald-950/20 p-4">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              Recompensas y elecciones clave · {phase.shortLabel}
            </h2>
          </div>
          <ul className="mt-2.5 space-y-2">
            {phase.questRewards.map((qr, i) => (
              <li
                key={i}
                className={`rounded-xl border p-3 text-xs ${
                  qr.highlight
                    ? 'border-emerald-500/40 bg-slate-950/80'
                    : 'border-slate-800/90 bg-slate-950/60'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <span className="font-bold text-slate-100">{qr.zone}</span>
                  <span className="text-[11px] text-slate-400">{qr.source}</span>
                </div>
                <p
                  className={`mt-1 leading-snug ${
                    qr.highlight ? 'font-semibold text-emerald-300' : 'text-slate-300'
                  }`}
                >
                  {qr.reward}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Milestones */}
      <div className="rounded-2xl border border-slate-800 bg-[#101624] p-4">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-sky-400" aria-hidden="true" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-sky-300">
            Hitos y cambios clave · {phase.shortLabel}
          </h2>
        </div>

        <ul className="mt-3 space-y-2.5">
          {phase.milestones.map((m, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 rounded-xl border border-slate-800/90 bg-slate-950/60 p-3 text-sm leading-relaxed text-slate-200"
            >
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-xs font-bold text-indigo-300">
                {i + 1}
              </span>
              <span>{m}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Beginner pitfalls */}
      {phase.pitfalls.length > 0 && (
        <div className="rounded-2xl border border-rose-500/35 bg-rose-950/20 p-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-rose-400" aria-hidden="true" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-rose-300">
              Errores típicos que evitar
            </h2>
          </div>
          <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-rose-100">
            {phase.pitfalls.map((pitfall, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                <span>{pitfall}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Spirit & Ascendancy details */}
      <div className="rounded-2xl border border-purple-500/35 bg-purple-950/20 p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-purple-300">
          Gestión de Spirit
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{phase.spiritSummary}</p>
      </div>

      <div className="rounded-2xl border border-amber-500/35 bg-amber-950/20 p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
          Ascendencia y Árbol ({phase.passiveCount} nodos en .build)
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{phase.ascendancyNote}</p>
      </div>

      {(phase.id === 'spark-swap' || phase.id === 'coa-comet' || phase.id === 'act6') && (
        <button
          type="button"
          onClick={onOpenCoaChecklist}
          className="flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-950/25 px-4 py-3 text-left hover:bg-emerald-950/40"
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-emerald-200">
                Revisar Semáforo de Transición a CoA Comet
              </p>
              <p className="text-xs text-slate-300">
                Comprueba los 5 requisitos obligatorios antes del cambio final.
              </p>
            </div>
          </div>
        </button>
      )}
    </section>
  );
}
