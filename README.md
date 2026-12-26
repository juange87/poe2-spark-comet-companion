# Spark Comet Stormweaver · Guía Companion PoE 2 (1.0)

Aplicación web **mobile-first** diseñada para consultar con una mano desde el móvil mientras juegas en **Xbox** siguiendo la build **`[1.0] SPARK COMET Stormweaver`** de *animeprincess*.

- **Guía oficial:** https://mobalytics.gg/poe-2/builds/animeprincess-stormweaver-sorc-league-starter
- **Stack:** Vite + React + TypeScript + Tailwind CSS (100% estática, persistencia en `localStorage`, PWA ligera)

## Características
- **Selector fijo de 8 fases** (`Acto 1` a `Acto 6`, `Endgame: Spark Swap` y `Endgame: CoA Comet`) con recordatorio del archivo `.build` activo en el Build Planner de Xbox.
- **Combos rápidos:** tarjetas separadas para Clear (limpieza) y Single Target (jefes/raros).
- **Checklist interactivo de Gemas y Enlaces:** habilidades activas, bufos de *Spirit* y soportes exactos extraídos de los archivos `.build`, con indicadores de `Weapon Set 1`, `Weapon Set 2 (Chiming Staff)` y `Spirit`.
- **Equipo, Runas y Vendedores (Xbox):** chuleta visual sin regex, runas por etapa y únicos opcionales/obligatorios.
- **Semáforo de Transición a `CoA Comet`:** checklist interactivo de los 5 requisitos críticos antes de activar *Cast on Elemental Ailment*.

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilar producción

```bash
npm run build
```

Todos los datos de la build están centralizados en `src/data/buildData.ts` para facilitar actualizaciones ante parches de liga.
