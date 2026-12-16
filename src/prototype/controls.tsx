import { ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react';

export type HitProps = { label: string; x: number; y: number; w: number; h: number; action: () => void; pressed?: boolean };
export function Hit({ label, x, y, w, h, action, pressed }: HitProps) {
  return <button type="button" className="prototype-hit" style={{ left: x, top: y, width: w, height: h }}
    aria-label={label} aria-pressed={pressed} onClick={action} />;
}
export function PrototypeCanvas({ children, screen }: { children: ReactNode; screen: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  useLayoutEffect(() => {
    if (window.scrollY && ref.current?.getClientRects().length) window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    const images = Array.from(ref.current?.querySelectorAll('img') ?? []);
    const check = () => {
      if (images.every(image => image.complete)) {
        if (images.some(image => image.naturalWidth === 0)) setFailed(true);
        else setReady(true);
      }
    };
    images.forEach(image => { image.addEventListener('load', check); image.addEventListener('error', check); });
    check();
    return () => { images.forEach(image => { image.removeEventListener('load', check); image.removeEventListener('error', check); }); };
  }, []);
  return <div className="prototype-canvas" data-screen={screen}>
    <div ref={ref} className="prototype-screen-content" data-ready={ready} style={{ visibility: ready ? 'visible' : 'hidden' }} inert={!ready}>{children}</div>
    {!ready && <div className="prototype-loading" role="status">{failed ? <><p>No se pudo cargar esta pantalla.</p><button onClick={() => window.location.reload()}>Volver a intentar</button></> : <><span className="prototype-spinner" /><p>Cargando App Arcar…</p></>}</div>}
  </div>;
}
export function Modal({ title, children, close, closeLabel = 'Cerrar' }: { title: string; children: ReactNode; close: () => void; closeLabel?: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const dismiss = () => setClosing(true);
  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    const frame = requestAnimationFrame(() => setVisible(true));
    const input = ref.current?.closest('section')?.querySelector<HTMLInputElement>('input,textarea');
    (input ?? ref.current)?.focus();
    return () => { cancelAnimationFrame(frame); trigger?.focus(); };
  }, []);
  useEffect(() => { if (!closing) return; const timer = setTimeout(close, 200); return () => clearTimeout(timer); }, [closing, close]);
  return <div className="prototype-dialog-shade" data-open={visible && !closing} onClick={dismiss}>
    <section role="dialog" aria-modal="true" aria-label={title} className="prototype-dialog"
      onClick={event => event.stopPropagation()} onKeyDown={event => {
        if (event.key === 'Escape') dismiss();
        if (event.key === 'Tab') {
          const items = event.currentTarget.querySelectorAll<HTMLElement>('button,input,textarea,a[href]');
          const first = items[0], last = items[items.length - 1];
          if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
          if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
        }
      }}>
      <h2>{title}</h2><div>{children}</div><button ref={ref} onClick={dismiss}>{closeLabel}</button>
    </section>
  </div>;
}
