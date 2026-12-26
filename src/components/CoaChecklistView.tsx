import { AlertTriangle, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react';
import { COA_TRANSITION_CHECKLIST } from '../data/buildData';

interface CoaChecklistViewProps {
  checkedItems: Record<string, boolean>;
  onToggleItem: (id: string) => void;
  onGoToCoaPhase: () => void;
}

export function CoaChecklistView({
  checkedItems,
  onToggleItem,
  onGoToCoaPhase,
}: CoaChecklistViewProps) {
  const total = COA_TRANSITION_CHECKLIST.length;
  const done = COA_TRANSITION_CHECKLIST.filter((item) => checkedItems[item.id]).length;
  const isReady = done === total;
  const isPartial = done > 0 && done < total;

  const statusConfig = isReady
    ? {
        bg: 'border-emerald-500/50 bg-emerald-950/35',
        badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
        dot: 'bg-emerald-400 shadow-[0_0_12px_#34d399]',
        title: 'SEMÁFORO VERDE · ¡Listo para CoA Comet!',
        subtitle:
          'Cumples los 5 requisitos críticos. Ya puedes cargar Endgame - CoA Comet en tu Xbox y activar Cast on Elemental Ailment.',
      }
    : isPartial
      ? {
          bg: 'border-amber-500/45 bg-amber-950/30',
          badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
          dot: 'bg-amber-400 shadow-[0_0_12px_#fbbf24]',
          title: `SEMÁFORO ÁMBAR · Te faltan ${total - done} requisitos`,
          subtitle:
            'Sigue farmeando en Endgame: Spark Swap hasta completar las casillas pendientes.',
        }
      : {
          bg: 'border-rose-500/45 bg-rose-950/30',
          badge: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
          dot: 'bg-rose-400 shadow-[0_0_12px_#fb7185]',
          title: 'SEMÁFORO ROJO · Aún no cambies a CoA Comet',
          subtitle:
            'Cambiar antes de tiempo rompe el daño y te deja sin Spirit. Quédate en Spark Swap hasta completar los 5 puntos.',
        };

  return (
    <section className="space-y-4" aria-label="Checklist de transición a CoA Comet">
      {/* Semáforo banner */}
      <div className={`rounded-2xl border p-4 ${statusConfig.bg}`}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className={`h-3.5 w-3.5 shrink-0 rounded-full ${statusConfig.dot}`} />
            <span
              className={`rounded-full border px-2.5 py-0.5 text-xs font-bold tracking-wide ${statusConfig.badge}`}
            >
              {done} / {total} REQUISITOS
            </span>
          </div>
          {isReady ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          ) : (
            <ShieldAlert className="h-5 w-5 text-amber-400" aria-hidden="true" />
          )}
        </div>

        <h2 className="mt-2.5 text-base font-bold text-slate-100">{statusConfig.title}</h2>
        <p className="mt-1 text-sm leading-relaxed text-slate-300">{statusConfig.subtitle}</p>

        {/* Progress bar */}
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-900/90">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              isReady ? 'bg-emerald-400' : isPartial ? 'bg-amber-400' : 'bg-rose-500'
            }`}
            style={{ width: `${(done / total) * 100}%` }}
          />
        </div>

        {isReady && (
          <button
            type="button"
            onClick={onGoToCoaPhase}
            className="mt-3.5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 text-sm font-bold text-slate-950 hover:bg-emerald-400"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Ir a la fase Endgame: CoA Comet
          </button>
        )}
      </div>

      {/* Mandatory checklist items */}
      <div className="space-y-2.5">
        {COA_TRANSITION_CHECKLIST.map((item, idx) => {
          const checked = Boolean(checkedItems[item.id]);
          return (
            <div
              key={item.id}
              className={`rounded-2xl border p-3.5 transition-colors ${
                checked
                  ? 'border-emerald-500/40 bg-emerald-950/20'
                  : 'border-slate-800 bg-[#101624]'
              }`}
            >
              <label className="poe-check-label items-start">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleItem(item.id)}
                  className="poe-checkbox poe-checkbox-emerald mt-0.5"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Paso {idx + 1}
                    </span>
                    {checked && (
                      <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
                        LISTO
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-0.5 text-sm font-semibold leading-snug ${
                      checked ? 'text-emerald-200 line-through decoration-emerald-500/60' : 'text-slate-100'
                    }`}
                  >
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.detail}</p>
                </div>
              </label>

              {item.warning && (
                <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 p-2.5 text-xs text-amber-200">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>{item.warning}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
