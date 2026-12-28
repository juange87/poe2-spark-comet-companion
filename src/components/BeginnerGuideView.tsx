import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Coins,
  Gamepad2,
  Gem,
  HeartPulse,
  Search,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  ASCENDANCY_ORDER,
  CURRENCY_GUIDE,
  GEM_FAQ_TIPS,
  GEM_UPGRADE_PRIORITIES,
  GLOSSARY_ENTRIES,
  LOOT_DECISION_RULES,
  SURVIVAL_CHECKLIST,
  TOWN_ROUTINE_STEPS,
  XBOX_CONTROLLER_LAYOUT,
  type GlossaryEntry,
} from '../data/beginnerData';

export type BeginnerSubTab = 'start' | 'gems' | 'loot' | 'survival' | 'glossary';
type GlossaryFilter = 'Todos' | GlossaryEntry['category'];

const SUB_TABS: { id: BeginnerSubTab; label: string; icon: typeof Gamepad2 }[] = [
  { id: 'start', label: 'Inicio', icon: Gamepad2 },
  { id: 'gems', label: 'Gemas', icon: Gem },
  { id: 'loot', label: 'Loot', icon: Coins },
  { id: 'survival', label: 'SOS', icon: HeartPulse },
  { id: 'glossary', label: 'Glosario', icon: BookOpen },
];

const GLOSSARY_CATEGORIES: GlossaryFilter[] = [
  'Todos',
  'Combate',
  'Gemas',
  'Equipo',
  'Supervivencia',
  'Endgame',
];

interface BeginnerGuideViewProps {
  currentPhaseLabel: string;
  initialSubTab?: BeginnerSubTab;
  onBackToPhase: () => void;
}

export function BeginnerGuideView({
  currentPhaseLabel,
  initialSubTab = 'start',
  onBackToPhase,
}: BeginnerGuideViewProps) {
  const [subTab, setSubTab] = useState<BeginnerSubTab>(initialSubTab);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<GlossaryFilter>('Todos');

  const filteredGlossary = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      const matchesCat = category === 'Todos' || entry.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.short.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <section className="space-y-3.5" aria-label="Guía para primerizos en Path of Exile 2">
      {/* Header + back button */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-extrabold tracking-tight text-slate-50">
            Guía Primerizo · PoE 2 (Xbox)
          </h2>
          <p className="text-xs text-slate-400">
            Qué recoger, cómo subir gemas y qué hacer paso a paso
          </p>
        </div>
        <button
          type="button"
          onClick={onBackToPhase}
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-700 bg-slate-900 px-3 text-xs font-bold text-sky-300 hover:border-sky-500/50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {currentPhaseLabel}
        </button>
      </div>

      {/* 5 Sub-tabs (fits cleanly in 1 row on mobile, >=48px tall) */}
      <div className="grid grid-cols-5 gap-1" role="tablist" aria-label="Temas de la guía novato">
        {SUB_TABS.map(({ id, label, icon: Icon }) => {
          const active = subTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSubTab(id)}
              className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl border px-1 py-1.5 text-[11px] font-bold transition-colors ${
                active
                  ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                  : 'border-slate-800 bg-[#101624] text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span className="leading-none">{label}</span>
            </button>
          );
        })}
      </div>

      {/* SUBTAB 1: XBOX & PRIMEROS PASOS */}
      {subTab === 'start' && (
        <div className="space-y-3">
          {/* Uncut Gems */}
          <details className="poe-accordion" open>
            <summary>
              <span className="text-sm font-bold text-slate-100">
                1. ¿Cómo consigo y equipo gemas? (Uncut Gems)
              </span>
            </summary>
            <div className="space-y-2 border-t border-slate-800/80 px-4 py-3 text-sm leading-relaxed text-slate-300">
              <p>
                En PoE 2 las habilidades <strong className="text-slate-100">NO</strong> van dentro
                de tu armadura. Te caen gemas en bruto llamadas{' '}
                <strong className="text-sky-300">Uncut Gems</strong> de 3 tipos:
              </p>
              <ul className="space-y-1.5 pl-1 text-xs text-slate-200">
                <li>
                  • <strong className="text-sky-300">Uncut Skill Gem:</strong> para tallar o subir de
                  nivel ataques/hechizos (<em>Spark, Ember Fusillade, Orb of Storms...</em>).
                </li>
                <li>
                  • <strong className="text-indigo-300">Uncut Support Gem:</strong> para tallar
                  mejoras que se enganchan al lado de cada habilidad.
                </li>
                <li>
                  • <strong className="text-purple-300">Uncut Spirit Gem:</strong> para bufos
                  permanentes (<em>Mana Remnants, Arctic Armour, Siphon Elements, CoA</em>).
                </li>
              </ul>
              <button
                type="button"
                onClick={() => setSubTab('gems')}
                className="mt-1 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-sky-500/35 bg-sky-500/15 px-3 text-xs font-bold text-sky-200 hover:bg-sky-500/25"
              >
                <Gem className="h-4 w-4" aria-hidden="true" />
                Ver guía paso a paso de Gemas y subidas de nivel
              </button>
            </div>
          </details>

          {/* Spirit */}
          <details className="poe-accordion" open>
            <summary>
              <span className="text-sm font-bold text-slate-100">
                2. ¿Cómo enciendo un bufo de Spirit?
              </span>
            </summary>
            <div className="space-y-2 border-t border-slate-800/80 px-4 py-3 text-sm leading-relaxed text-slate-300">
              <p>
                Tener <strong className="text-purple-300">Mana Remnants</strong> o{' '}
                <strong className="text-purple-300">Arctic Armour</strong> equipada en tu menú de
                habilidades <strong className="text-slate-100">no la activa automáticamente</strong>.
              </p>
              <ol className="space-y-1.5 text-xs text-slate-200">
                <li>1. Abre el menú de <strong>Skills</strong> en Xbox.</li>
                <li>2. Selecciona la gema de Spirit y abre sus opciones.</li>
                <li>
                  3. Pulsa <strong>Activar / Toggle On</strong> (comprueba que tengas suficiente{' '}
                  <strong>Spirit</strong> libre arriba a la derecha: 30 por cada bufo básico, 100
                  para <em>Cast on Elemental Ailment</em>).
                </li>
              </ol>
            </div>
          </details>

          {/* Weapon Set 1 / 2 */}
          <details className="poe-accordion">
            <summary>
              <span className="text-sm font-bold text-slate-100">
                3. Weapon Set 1 y Set 2 automático en Xbox
              </span>
            </summary>
            <div className="space-y-2 border-t border-slate-800/80 px-4 py-3 text-sm leading-relaxed text-slate-300">
              <p>
                ¡No tienes que cambiar de arma manualmente en combate! Cuando tengas un{' '}
                <strong className="text-amber-300">Chiming Staff</strong> barato en tu segunda
                ranura de arma (Set 2):
              </p>
              <ol className="space-y-1.5 text-xs text-slate-200">
                <li>1. Entra en el menú de <strong>Skills</strong> y abre las opciones avanzadas de cada gema.</li>
                <li>
                  2. Marca <strong className="text-sky-300">Solo Set 1</strong> en:{' '}
                  <em>Spark, Ember Fusillade, Orb of Storms, Firestorm, Cast on Elemental Ailment</em>.
                </li>
                <li>
                  3. Marca <strong className="text-amber-300">Solo Set 2</strong> en:{' '}
                  <em>Frost Bomb, Elemental Weakness, Sigil of Power, Mana Tempest</em>.
                </li>
              </ol>
              <p className="rounded-lg bg-slate-950/70 p-2.5 text-xs text-slate-300">
                Al pulsar el botón de <em>Frost Bomb</em>, tu personaje sacará el Chiming Staff solo;
                al pulsar <em>Spark / Ember Fusillade</em>, volverá a tu bastón principal al instante.
              </p>
            </div>
          </details>

          {/* Xbox Controller Layout */}
          <details className="poe-accordion">
            <summary>
              <span className="text-sm font-bold text-slate-100">
                4. Mapeo cómodo de botones en mando Xbox
              </span>
            </summary>
            <div className="space-y-3 border-t border-slate-800/80 px-4 py-3 text-xs">
              <div>
                <p className="font-bold uppercase tracking-wider text-sky-300">
                  Barra principal (uso continuo)
                </p>
                <div className="mt-1.5 space-y-1.5">
                  {XBOX_CONTROLLER_LAYOUT.primary.map((b) => (
                    <div
                      key={b.button}
                      className="flex items-start gap-2.5 rounded-lg bg-slate-950/70 p-2.5"
                    >
                      <span className="inline-flex min-w-14 shrink-0 items-center justify-center rounded-md border border-sky-500/40 bg-sky-500/15 px-2 py-0.5 font-mono font-bold text-sky-200">
                        {b.button}
                      </span>
                      <div>
                        <p className="font-bold text-slate-100">{b.skill}</p>
                        <p className="text-slate-400">{b.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-bold uppercase tracking-wider text-amber-300">
                  Barra secundaria con LT (solo jefes / raros)
                </p>
                <div className="mt-1.5 space-y-1.5">
                  {XBOX_CONTROLLER_LAYOUT.secondary.map((b) => (
                    <div
                      key={b.button}
                      className="flex items-start gap-2.5 rounded-lg bg-slate-950/70 p-2.5"
                    >
                      <span className="inline-flex min-w-14 shrink-0 items-center justify-center rounded-md border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 font-mono font-bold text-amber-200">
                        {b.button}
                      </span>
                      <div>
                        <p className="font-bold text-slate-100">{b.skill}</p>
                        <p className="text-slate-400">{b.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </details>

          {/* Ascendancy Order */}
          <div className="rounded-2xl border border-indigo-500/35 bg-[#101624] p-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-300" aria-hidden="true" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                Orden exacto de Ascendencia (Stormweaver)
              </h3>
            </div>
            <ol className="mt-2.5 space-y-2">
              {ASCENDANCY_ORDER.map((step) => (
                <li
                  key={step.order}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-800 bg-slate-950/60 p-3"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-500/25 text-xs font-extrabold text-indigo-200">
                    {step.order}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-slate-100">{step.name}</p>
                    <p className="text-[11px] font-medium text-sky-300">{step.when}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">{step.why}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}

      {/* SUBTAB 2: GEMAS PASO A PASO */}
      {subTab === 'gems' && (
        <div className="space-y-3">
          {/* Quick FAQ cards */}
          {GEM_FAQ_TIPS.map((tip) => (
            <article
              key={tip.title}
              className={`rounded-2xl border p-4 ${
                tip.highlight
                  ? 'border-sky-500/35 bg-gradient-to-br from-[#101c31] to-[#101624]'
                  : 'border-slate-800 bg-[#101624]'
              }`}
            >
              <h3 className="text-sm font-bold text-sky-200">{tip.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-200">{tip.body}</p>
            </article>
          ))}

          {/* Exact upgrade priority order */}
          <div className="rounded-2xl border border-indigo-500/35 bg-[#101624] p-4">
            <div className="flex items-center gap-2">
              <Gem className="h-4 w-4 text-indigo-300" aria-hidden="true" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                Orden exacto al subir de nivel tus gemas
              </h3>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Cuando ya tengas todas las gemas de tu acto y te caiga una Uncut Skill Gem de mayor
              nivel, sube tus habilidades en este orden:
            </p>
            <ol className="mt-2.5 space-y-2">
              {GEM_UPGRADE_PRIORITIES.map((item) => (
                <li
                  key={item.rank}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-800 bg-slate-950/60 p-3"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-500/25 text-xs font-extrabold text-indigo-200">
                    {item.rank}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-slate-100">{item.gems}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-300">{item.reason}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}

      {/* SUBTAB 3: LOOT & ORBES */}
      {subTab === 'loot' && (
        <div className="space-y-3">
          {/* What to pick up vs leave on the ground */}
          <div className="space-y-2.5">
            <h3 className="px-1 text-xs font-bold uppercase tracking-wider text-slate-400">
              ¿Qué recojo del suelo y qué dejo tirado?
            </h3>
            {LOOT_DECISION_RULES.map((rule) => {
              const style =
                rule.tone === 'emerald'
                  ? {
                      card: 'border-emerald-500/40 bg-emerald-950/20',
                      badge: 'bg-emerald-500/20 text-emerald-300',
                      dot: 'bg-emerald-400',
                    }
                  : rule.tone === 'sky'
                    ? {
                        card: 'border-sky-500/40 bg-sky-950/20',
                        badge: 'bg-sky-500/20 text-sky-300',
                        dot: 'bg-sky-400',
                      }
                    : {
                        card: 'border-slate-700/80 bg-[#101624]',
                        badge: 'bg-slate-800 text-slate-300',
                        dot: 'bg-slate-500',
                      };
              return (
                <article key={rule.badge} className={`rounded-2xl border p-4 ${style.card}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase ${style.badge}`}>
                      {rule.badge}
                    </span>
                    <h4 className="text-sm font-bold text-slate-100">{rule.title}</h4>
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-200">
                    {rule.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${style.dot}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          {/* 30-second Town Routine */}
          <details className="poe-accordion" open>
            <summary>
              <span className="text-sm font-bold text-amber-200">
                Rutina de 30 segundos al volver a la ciudad
              </span>
            </summary>
            <div className="space-y-2 border-t border-slate-800/80 px-4 py-3 text-xs">
              {TOWN_ROUTINE_STEPS.map((s) => (
                <div key={s.step} className="rounded-xl bg-slate-950/70 p-2.5">
                  <p className="font-bold text-slate-100">{s.step}</p>
                  <p className="mt-0.5 leading-relaxed text-slate-300">{s.detail}</p>
                </div>
              ))}
            </div>
          </details>

          {/* 3-Second Rule */}
          <div className="rounded-2xl border border-sky-500/35 bg-gradient-to-br from-[#101c31] to-[#101624] p-4">
            <div className="flex items-center gap-2">
              <Wrench className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-sky-300">
                Regla de 3 segundos: ¿es mejor este objeto?
              </h3>
            </div>
            <p className="mt-1 text-xs text-slate-300">
              ¡No te fíes solo de que sea amarillo (Raro)! Un bastón azul con{' '}
              <strong className="text-slate-100">+2 Spell Skills</strong> gana a uno amarillo sin
              ello.
            </p>
            <ul className="mt-2.5 space-y-2 text-xs text-slate-200">
              <li className="rounded-lg bg-slate-950/70 p-2.5">
                <strong className="text-sky-300">Bastón (arma):</strong> busca{' '}
                <strong>+Level of Spell Skills</strong> + <strong>% MORE/increased Spell Damage</strong>{' '}
                + <strong>Cast Speed</strong>.
              </li>
              <li className="rounded-lg bg-slate-950/70 p-2.5">
                <strong className="text-sky-300">Botas:</strong> si no tienen{' '}
                <strong>Movement Speed</strong>, casi nunca merecen la pena.
              </li>
              <li className="rounded-lg bg-slate-950/70 p-2.5">
                <strong className="text-sky-300">Armadura y Joyería:</strong> prioriza{' '}
                <strong>Resistencias (hasta 75%)</strong> + <strong>Life / Energy Shield</strong>{' '}
                (+<strong>Spirit</strong> en pechera y amuleto).
              </li>
            </ul>
          </div>

          {/* Currency cheat sheet */}
          <details className="poe-accordion">
            <summary>
              <span className="text-sm font-bold text-slate-100">
                Chuleta rápida de Orbes (Currency) · qué guardar y qué gastar
              </span>
            </summary>
            <div className="space-y-2 border-t border-slate-800/80 px-3 py-3">
              {CURRENCY_GUIDE.map((orb) => {
                const badgeCls =
                  orb.tier === 'usa-libre'
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : orb.tier === 'usa-con-cabeza'
                      ? 'bg-sky-500/20 text-sky-300'
                      : orb.tier === 'guarda-endgame'
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-rose-500/20 text-rose-300';
                return (
                  <article
                    key={orb.name}
                    className="rounded-xl border border-slate-800 bg-slate-950/70 p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-xs font-bold text-slate-100">{orb.name}</h4>
                      <span className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase ${badgeCls}`}>
                        {orb.tierLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">{orb.whatItDoes}</p>
                    <p className="mt-1 text-xs text-slate-200">
                      <strong className="text-sky-300">Cuándo usarlo:</strong> {orb.whenToUse}
                    </p>
                  </article>
                );
              })}
            </div>
          </details>
        </div>
      )}

      {/* SUBTAB 4: BOTIQUÍN SUPERVIVENCIA */}
      {subTab === 'survival' && (
        <div className="space-y-3">
          <div className="rounded-2xl border border-rose-500/40 bg-rose-950/25 p-4">
            <div className="flex items-center gap-2">
              <HeartPulse className="h-5 w-5 text-rose-400" aria-hidden="true" />
              <h3 className="text-sm font-bold text-rose-200">
                ¿Te matan rápido o te atascaste en un jefe?
              </h3>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              En PoE 2 morir un par de veces en jefes de campaña es normalísimo. Revisa estos 5
              puntos en orden y notarás la diferencia al instante:
            </p>
          </div>

          {SURVIVAL_CHECKLIST.map((tip) => (
            <article
              key={tip.title}
              className="rounded-2xl border border-slate-800 bg-[#101624] p-3.5"
            >
              <h4 className="text-sm font-bold text-slate-100">{tip.title}</h4>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">{tip.detail}</p>
            </article>
          ))}

          {/* Critical CI warning */}
          <div className="rounded-2xl border border-amber-500/45 bg-amber-950/25 p-4">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
              <div className="space-y-1 text-xs text-amber-100">
                <p className="font-bold uppercase tracking-wider text-amber-300">
                  Aviso vital para cuando llegues a Endgame (Chaos Inoculation)
                </p>
                <p className="leading-relaxed">
                  Al activar <strong>Chaos Inoculation</strong> (1 de Vida),{' '}
                  <strong>quita Heavy Buffer del árbol</strong> y comprueba que tu{' '}
                  <strong>Mana Flask no quite Vida al usarlo</strong>. Si no lo haces, morirás de un
                  solo golpe aunque tengas miles de Energy Shield.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 5: GLOSARIO BUSCABLE */}
      {subTab === 'glossary' && (
        <div className="space-y-3">
          {/* Search input */}
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar término (ej. Spirit, Exposure, CI, 5L...)"
              aria-label="Buscar término en el glosario de PoE 2"
              className="min-h-12 w-full rounded-xl border border-slate-700 bg-[#101624] pr-3 pl-10 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
          </div>

          {/* Category filter pills (wrapped neatly, zero horizontal scroll) */}
          <div className="flex flex-wrap gap-1.5">
            {GLOSSARY_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`min-h-9 rounded-lg border px-2.5 text-xs font-bold transition-colors ${
                    active
                      ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                      : 'border-slate-800 bg-[#101624] text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Results */}
          <div className="space-y-2">
            {filteredGlossary.length === 0 ? (
              <p className="rounded-2xl border border-slate-800 bg-[#101624] p-4 text-center text-sm text-slate-400">
                No encontré ningún término con “{query}”.
              </p>
            ) : (
              filteredGlossary.map((entry) => (
                <article
                  key={entry.term}
                  className="rounded-2xl border border-slate-800 bg-[#101624] p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-sky-300">{entry.term}</h4>
                    <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-300">
                      {entry.category}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-200">{entry.short}</p>
                </article>
              ))
            )}
          </div>
        </div>
      )}
    </section>
  );
}
