import { Dispatch, PointerEvent, ReactNode, SetStateAction, useEffect, useRef } from 'react';

type Point = { x: number; y: number };
export type MapView = Point & { zoom: number };
export const initialMapView: MapView = { x: 0, y: 0, zoom: 1.18 };
export const mapViewport = { width: 393, top: 112, bottom: 528 };
const mapOrigin = { x: 196.5, y: 426 };
const mapArtwork = { left: -767.6, top: -519.5, size: 1860 };
const minZoom = .8;
const maxZoom = 2.5;

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export function projectMapPoint(point: Point, view: MapView): Point {
  return {
    x: mapOrigin.x + (point.x - mapOrigin.x) * view.zoom + view.x,
    y: mapOrigin.y + (point.y - mapOrigin.y) * view.zoom + view.y,
  };
}

export const mapArtworkStyle = {
  transform: 'translate(var(--map-x), var(--map-y)) scale(var(--map-zoom))',
  transformOrigin: `${mapOrigin.x - mapArtwork.left}px ${mapOrigin.y - mapArtwork.top}px`,
};

function panMap(view: MapView): MapView {
  const bounds = { x: 0, y: 0, zoom: view.zoom };
  const start = projectMapPoint({ x: mapArtwork.left, y: mapArtwork.top }, bounds);
  const end = projectMapPoint({ x: mapArtwork.left + mapArtwork.size, y: mapArtwork.top + mapArtwork.size }, bounds);
  return { ...view, x: clamp(view.x, mapViewport.width - end.x, -start.x), y: clamp(view.y, 852 - end.y, -start.y) };
}

export function zoomMap(
  view: MapView,
  zoom: number,
  from = { x: mapViewport.width / 2, y: (mapViewport.top + mapViewport.bottom) / 2 },
  to = from,
): MapView {
  const bounded = clamp(zoom, minZoom, maxZoom);
  const ratio = bounded / view.zoom;
  return panMap({
    zoom: bounded,
    x: to.x - mapOrigin.x + (view.x + mapOrigin.x - from.x) * ratio,
    y: to.y - mapOrigin.y + (view.y + mapOrigin.y - from.y) * ratio,
  });
}

type Gesture = { center: Point; span: number };

function measure(points: Map<number, Point>): Gesture | null {
  const [first, second] = points.values();
  if (!first) return null;
  if (!second) return { center: first, span: 0 };
  return {
    center: { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 },
    span: Math.max(12, Math.hypot(first.x - second.x, first.y - second.y)),
  };
}

function localPoint(element: HTMLDivElement, x: number, y: number): Point {
  const rect = element.getBoundingClientRect();
  const scale = rect.width / mapViewport.width;
  return { x: (x - rect.left) / scale, y: mapViewport.top + (y - rect.top) / scale };
}

export function MapInteraction({ change, children }: { change: Dispatch<SetStateAction<MapView>>; children: ReactNode }) {
  const region = useRef<HTMLDivElement>(null);
  const pointers = useRef(new Map<number, Point>());
  const previous = useRef<Gesture | null>(null);
  const moved = useRef(false);

  useEffect(() => {
    const element = region.current;
    if (!element) return;
    const wheel = (event: WheelEvent) => {
      event.preventDefault();
      const anchor = localPoint(element, event.clientX, event.clientY);
      const pixels = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1);
      const ratio = Math.exp(-clamp(pixels, -120, 120) / 350);
      change(view => zoomMap(view, view.zoom * ratio, anchor));
    };
    element.addEventListener('wheel', wheel, { passive: false });
    return () => element.removeEventListener('wheel', wheel);
  }, [change]);

  const down = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || pointers.current.size === 2) return;
    if (!pointers.current.size) moved.current = false;
    pointers.current.set(event.pointerId, localPoint(event.currentTarget, event.clientX, event.clientY));
    previous.current = measure(pointers.current);
    if (pointers.current.size === 2) {
      moved.current = true;
      pointers.current.forEach((_, id) => event.currentTarget.setPointerCapture(id));
    } else if (event.target instanceof Element) {
      event.target.setPointerCapture(event.pointerId);
    }
  };

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(event.pointerId) || !previous.current) return;
    pointers.current.set(event.pointerId, localPoint(event.currentTarget, event.clientX, event.clientY));
    const next = measure(pointers.current);
    if (!next) return;
    const start = previous.current;
    if (!moved.current && Math.hypot(next.center.x - start.center.x, next.center.y - start.center.y) < 5) return;
    moved.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    previous.current = next;
    const ratio = start.span && next.span ? next.span / start.span : 1;
    change(view => zoomMap(view, view.zoom * ratio, start.center, next.center));
  };

  const end = (event: PointerEvent<HTMLDivElement>) => {
    if (pointers.current.delete(event.pointerId)) previous.current = measure(pointers.current);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };

  return <div ref={region} className="prototype-map-interaction" role="region" aria-label="Mapa interactivo. Arrastra o usa las flechas. Amplía con dos dedos, la rueda o los botones de zoom." tabIndex={0}
    onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={end}
    onLostPointerCapture={event => { if (event.target === event.currentTarget) end(event); }}
    onClickCapture={event => { if (event.detail && moved.current) { event.preventDefault(); event.stopPropagation(); } }}
    onKeyDown={event => {
      if (event.target !== event.currentTarget) return;
      const delta = { ArrowLeft: [28, 0], ArrowRight: [-28, 0], ArrowUp: [0, 28], ArrowDown: [0, -28] }[event.key];
      if (delta) {
        event.preventDefault();
        change(view => panMap({ ...view, x: view.x + delta[0], y: view.y + delta[1] }));
      }
      if (event.key === '+' || event.key === '-') {
        event.preventDefault();
        change(view => zoomMap(view, view.zoom + (event.key === '+' ? .2 : -.2)));
      }
      if (event.key === 'Home') { event.preventDefault(); change(initialMapView); }
    }}>{children}</div>;
}
