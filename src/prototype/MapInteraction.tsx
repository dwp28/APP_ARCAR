import { PointerEvent, ReactNode, useRef } from 'react';
export type MapView = { x: number; y: number; zoom: number };
export const initialMapView: MapView = { x: 0, y: 0, zoom: 1.18 };
export function clampMapView(view: MapView): MapView {
  const zoom = Math.max(1.18, Math.min(1.75, view.zoom));
  const maxX = 393 * (zoom - 1) / 2 - 2, maxY = Math.min(100, 852 * (zoom - 1) / 2 - 2);
  return { zoom, x: Math.max(-maxX, Math.min(maxX, view.x)), y: Math.max(-maxY, Math.min(maxY, view.y)) };
}
export function MapInteraction({ view, change, children }: { view: MapView; change: (view: MapView) => void; children: ReactNode }) {
  const drag = useRef<{ x: number; y: number; start: MapView; scale: number; moved: boolean } | null>(null);
  const moved = useRef(false);
  const down = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const scale = event.currentTarget.getBoundingClientRect().width / 393;
    drag.current = { x: event.clientX, y: event.clientY, start: view, scale, moved: false };
    moved.current = false;
    if (event.target === event.currentTarget) event.currentTarget.setPointerCapture(event.pointerId);
  };
  return <div className="prototype-map-interaction" role="region" aria-label="Mapa interactivo. Arrastra para mover; flechas para desplazar; más y menos para ampliar." tabIndex={0}
    onPointerDown={down} onPointerMove={event => {
      const active = drag.current; if (!active) return;
      const dx = (event.clientX - active.x) / active.scale, dy = (event.clientY - active.y) / active.scale;
      if (Math.abs(dx) + Math.abs(dy) < 5 && !active.moved) return;
      active.moved = true; moved.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      change(clampMapView({ ...active.start, x: active.start.x + dx, y: active.start.y + dy }));
    }} onPointerUp={event => { drag.current = null; if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId); }}
    onPointerCancel={() => { drag.current = null; moved.current = false; }}
    onClickCapture={event => { if (moved.current) { event.preventDefault(); event.stopPropagation(); moved.current = false; } }}
    onKeyDown={event => {
      if (event.target !== event.currentTarget) return;
      const delta = { ArrowLeft: [14, 0], ArrowRight: [-14, 0], ArrowUp: [0, 14], ArrowDown: [0, -14] }[event.key];
      if (delta) { event.preventDefault(); change(clampMapView({ ...view, x: view.x + delta[0], y: view.y + delta[1] })); }
      if (event.key === '+' || event.key === '-') { event.preventDefault(); change(clampMapView({ ...view, zoom: view.zoom + (event.key === '+' ? .15 : -.15) })); }
      if (event.key === 'Home') { event.preventDefault(); change(initialMapView); }
    }}>{children}</div>;
}
