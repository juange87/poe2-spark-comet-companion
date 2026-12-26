import { useEffect, useRef } from 'react';
import { AlertTriangle, ExternalLink, RotateCcw, X } from 'lucide-react';
import { OFFICIAL_GUIDE_URL } from '../data/buildData';

interface ResetDialogProps {
  open: boolean;
  checkedCount: number;
  onClose: () => void;
  onConfirmReset: () => void;
}

export function ResetDialog({
  open,
  checkedCount,
  onClose,
  onConfirmReset,
}: ResetDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Safari fallback for closedby="any" light dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      const action = dialog.returnValue;
      dialog.returnValue = '';
      if (action === 'confirm-reset') {
        onConfirmReset();
      }
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="settings-dialog-title"
      onClose={handleClose}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 id="settings-dialog-title" className="text-base font-bold text-slate-100">
                Ajustes y progreso
              </h1>
              <p className="text-xs text-slate-400">
                {checkedCount} casillas guardadas en este dispositivo
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close('cancel')}
            aria-label="Cerrar ajustes"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-800 hover:text-slate-100"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-3 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 text-sm text-slate-300">
          <p className="leading-relaxed">
            Todo tu progreso (fase activa, gemas talladas y semáforo de{' '}
            <span className="font-semibold text-sky-300">CoA Comet</span>) se guarda
            automáticamente en tu navegador.
          </p>
          <a
            href={OFFICIAL_GUIDE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/20"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            Abrir guía oficial de animeprincess en Mobalytics
          </a>
        </div>

        <div className="mt-4 rounded-xl border border-rose-500/30 bg-rose-950/25 p-3.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-rose-300">
            Zona de reinicio
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">
            Si reinicias el progreso, se desmarcarán todas las gemas, soportes y el
            checklist de transición a CoA Comet, y volverás al Acto 1.
          </p>
          <form method="dialog" className="mt-3.5 flex items-center justify-end gap-2.5">
            <button
              type="submit"
              value="cancel"
              autoFocus
              className="min-h-11 flex-1 whitespace-nowrap rounded-xl border border-slate-700 bg-slate-800 px-3 text-sm font-semibold text-slate-100 hover:bg-slate-700"
            >
              Cancelar
            </button>
            <button
              type="submit"
              value="confirm-reset"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-rose-600 px-3 text-sm font-semibold text-white hover:bg-rose-500"
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              Resetear todo
            </button>
          </form>
        </div>
      </div>
    </dialog>
  );
}
