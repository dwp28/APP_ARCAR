import { CSSProperties, ReactNode, useLayoutEffect, useRef, useState } from 'react';
import { useWindowDimensions } from 'react-native';
import './phone.css';

export function PhoneStage({ children }: { children: ReactNode }) {
  const { width, height } = useWindowDimensions();
  const stage = useRef<HTMLElement>(null);
  const [contentWidth, setContentWidth] = useState(width);
  useLayoutEffect(() => {
    const element = stage.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setContentWidth(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const desktopScale = Math.max(0.2, Math.min((width - 36) / 417, (height - 64) / 876, 1));
  const mobileScale = Math.min(contentWidth, 460) / 393;
  const sizing = { '--desktop-scale': desktopScale, '--mobile-scale': mobileScale } as CSSProperties;

  return <main ref={stage} className="phone-stage" aria-label="App Arcar">
    <div className="phone-size" style={sizing}>
      <div className="iphone-shell">
        <div className="iphone-screen">{children}</div>
      </div>
    </div>
    <div className="phone-caption">App Arcar · Prototipo interactivo · Datos de demostración</div>
  </main>;
}
