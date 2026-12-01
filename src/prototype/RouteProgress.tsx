import { useState } from 'react';
import type { ParkingKind } from '@/features/parking/model';

// Coordinates follow the center lines of the two route illustrations in the prototype.
const paths = {
  street: 'M46.5 262.2 L140.46 341.32 L236.06 420.44 L306.94 479.78 L331.66 501.21 L346.5 507.8',
  parking: 'M21.3 255.7 L95.4 318.1 L170.8 380.5 L226.7 427.3 L246.2 444.2 L281.3 452 L296.9 455.9 L343.7 459.8 L342.4 475.4',
};

export function RouteLine({ kind }: { kind: ParkingKind }) {
  const path = paths[kind];
  return <svg className="prototype-route-line" viewBox="0 0 393 852" aria-hidden="true">
    <path d={path} stroke="white" strokeWidth="15" />
    <path d={path} stroke="#8e8e93" strokeWidth="7" />
    <path d={path} className="prototype-route-remainder" pathLength={1} stroke="#0a7cff" strokeWidth="9" />
  </svg>;
}

export function RouteProgress({ kind }: { kind: ParkingKind }) {
  const [arrived, setArrived] = useState(false);

  return <>
    <span className="prototype-route-position" aria-hidden="true"
      style={{ offsetPath: `path("${paths[kind]}")` }}
      onAnimationEnd={() => setArrived(true)} />
    <div className="prototype-route-status" role="status" data-arrived={arrived}>
      <span className="prototype-route-status-dot" aria-hidden="true" />
      {arrived ? 'Has llegado a la plaza' : 'Recorrido simulado en curso'}
    </div>
  </>;
}
