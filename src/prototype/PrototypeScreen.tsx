import { Redirect, useRouter } from 'expo-router';
import { Asset } from 'expo-asset';
import { CSSProperties, ReactNode, useState } from 'react';
import { useParking } from '@/features/parking/context';
import { chargingAvailability, chargingSummary, Filters, getResults, Parking, suggestionsFor } from '@/features/parking/model';
import { favoriteIsSaved, getFavoritePlace } from '@/features/favorites/model';
import { useDemoSession } from '@/features/session/context';
import { colors } from '@/theme/tokens';
import { initialMapView, mapArtworkStyle, MapInteraction, MapView, mapViewport, projectMapPoint, zoomMap } from './MapInteraction';
import { RouteLine, RouteProgress } from './RouteProgress';
import { Hit, Modal, PrototypeCanvas } from './controls';
import { DesignOverrides } from './design-style';
import Home from './generated/home';
import Search from './generated/search';
import FilterDesign from './generated/filters';
import MapDesign from './generated/map';
import ListDesign from './generated/list';
import Detail from './generated/detail';
import Street from './generated/street';
import RouteDesign from './generated/route';
import StreetRoute from './generated/streetRoute';
import Confirmation from './generated/confirmation';
import StreetConfirmation from './generated/streetConfirmation';
import Favorites from './generated/favorites';
import Profile from './generated/profile';
import Empty from './generated/empty';
import ErrorDesign from './generated/error';
import Occupied from './generated/occupied';

export type Screen = 'home' | 'search' | 'filters' | 'map' | 'favorites' | 'profile' | 'detail' | 'route' | 'confirmation';

const mapPins: Record<string, { x: number; y: number }> = {
  'gran-via-32': { x: 123.65, y: 388.8 },
  'alcala-15': { x: 225.95, y: 374.85 },
  'fuencarral-12': { x: 196.5, y: 472.5 },
  'ballesta-10': { x: 98.85, y: 450.8 },
  'desengano-8': { x: 301.9, y: 410.5 },
  'silva-12': { x: 320.5, y: 351.6 },
  'barco-16': { x: 69.4, y: 410.5 },
  'valverde-5': { x: 168.6, y: 498 },
  'parking-callao': { x: 246.1, y: 435.3 },
  'parking-carmen': { x: 329.8, y: 495.75 },
  'parking-luna': { x: 236, y: 308 },
  'parking-tudescos': { x: 139, y: 325 },
  'recarga-gran-via': { x: 74, y: 321 },
  'recarga-callao': { x: 301, y: 280 },
  'barco-8': { x: 60, y: 449 },
};

const staticMapPins = [
  '2454', '2457', '2460', '2463', '2466', '2469', '2472', '2475',
  '2478', '2479', '2480', '2481', '2482', '2484', '2486', '2488', '2490', '2491',
];

const parkingTypes = [
  { kind: 'all', label: 'Todas' },
  { kind: 'street', label: 'Calle' },
  { kind: 'parking', label: 'Parking' },
  { kind: 'charging', label: 'Recarga' },
] as const;

export function PrototypeScreen({ screen, id }: { screen: Screen; id?: string }) {
  const router = useRouter();
  const { state, dispatch } = useParking();
  const { profile, setPhase } = useDemoSession();
  const [query, setQuery] = useState(state.destination);
  const [list, setList] = useState(false);
  const [savedMapView, setSavedMapView] = useState(initialMapView);
  const [dialog, setDialog] = useState<{ title: string; body: ReactNode } | null>(null);
  const [editing, setEditing] = useState(false);
  const [pendingRemoval, setPendingRemoval] = useState<{ id: string; name: string } | null>(null);
  const [draft, setDraft] = useState<Filters>({ ...state.filters, maxMinutes: state.filters.maxMinutes ?? 5, maxPrice: state.filters.maxPrice ?? 3 });
  const results = getResults(state);
  const place = state.spaces.find(p => p.id === id);
  const street = place?.kind === 'street';
  const charging = place?.kind === 'charging' ? chargingSummary(place) : null;
  const saved = Boolean(id && state.favorites.includes(id));
  const text: Record<string, ReactNode> = {};
  const styles: Record<string, CSSProperties> = {};
  const controls: ReactNode[] = [];
  const go = (url: '/' | '/buscar' | '/filtros' | '/mapa' | '/favoritos' | '/perfil') => router.push(url);
  const info = (title: string, body: ReactNode) => setDialog({ title, body });
  const hit = (label: string, x: number, y: number, w: number, h: number, action: () => void, pressed?: boolean) =>
    controls.push(<Hit key={label} {...{ label, x, y, w, h, action, pressed }} />);
  const search = (destination = query) => { dispatch({ type: 'search', destination }); go('/mapa'); };
  const select = (selectedId: string) => {
    dispatch({ type: 'select', id: selectedId });
    router.push({ pathname: '/plaza/[id]', params: { id: selectedId } });
  };
  const favorite = () => { if (id) dispatch({ type: 'favorite', id }); };
  const tabs = () => {
    (['Inicio', 'Mapa', 'Favoritos', 'Perfil'] as const).forEach((label, index) =>
      hit(label, index * 98.25, 769, 98.25, 49, () => go((['/', '/mapa', '/favoritos', '/perfil'] as const)[index])));
  };
  const primary = (label: string, action: () => void, y = 698) => hit(label, 20, y, 353, 52, action);
  const secondary = (label: string, action: () => void) => primary(label, action, 758);
  const back = (target: '/' | '/buscar' | '/mapa' = '/') => hit('Atrás', 6, 54, 108, 44, () => go(target));
  let visual: ReactNode = null;
  if (screen === 'home') {
    visual = <Home />; tabs();
    styles['68:2296'] = { display: 'none' };
    text['68:2297'] = 'Hola, ' + profile.name.split(' ')[0];
    hit('Buscar destino', 20, 190, 353, 44, () => go('/buscar'));
    hit('Usar mi ubicación', 20, 246, 353, 50, () => search('Calle Gran Vía, 32'));
    hit('Abrir mapa', 20, 312, 353, 170, () => go('/mapa'));
    hit('Ver recientes', 290, 498, 83, 36, () => go('/buscar'));
    hit('Notificaciones', 333, 56, 40, 40, () => info('Notificaciones', 'No tienes avisos nuevos. La disponibilidad de las plazas es de demostración.'));
    ['Calle Gran Vía, 32', 'Universidad · Av. Arapiles', 'Calle Mayor, 10'].forEach((destination, i) =>
      hit('Reciente: ' + destination, 20, 540 + i * 64, 353, 64, () => search(destination)));
  }
  if (screen === 'search') {
    visual = <Search />; back();
    controls.push(<input key="destination" className="prototype-input" aria-label="Destino" value={query}
      style={{ left: 58, top: 152, width: 215, height: 44 }} onChange={e => setQuery(e.target.value)}
      onKeyDown={e => { if (e.key === 'Enter') search(); }} />);
    hit('Borrar destino', 277, 152, 36, 44, () => setQuery(''));
    hit('Abrir filtros', 325, 152, 48, 44, () => go('/filtros'));
    const suggestions = suggestionsFor(state, query);
    controls.push(<div key="suggestions" className="prototype-search-results" role="group" aria-label="Destinos encontrados">
      {suggestions.map(destination => <button key={destination.id} className="prototype-search-result" onClick={() => search(destination.id === 'casa' ? 'Calle Mayor, 10' : destination.title)}>
        <span className="prototype-search-pin"><img alt="" width="20" height="20" src={Asset.fromModule(require('../../assets/prototype/ab6477f65e0753751947.svg')).uri} /></span>
        <span><strong>{destination.title}</strong><small>{destination.address}</small></span><span aria-hidden="true">›</span>
      </button>)}
      {!suggestions.length && <p role="status">Sin coincidencias. Prueba con Gran Vía, Callao, Montera, una calle o un parking del catálogo.</p>}
    </div>);
    primary('Buscar plazas cercanas', () => search());
    secondary('Ajustar filtros', () => { dispatch({ type: 'search', destination: query }); go('/filtros'); });
  }
  if (screen === 'filters') {
    visual = <FilterDesign />; back('/buscar');
    const update = (patch: Partial<Filters>) => setDraft({ ...draft, ...patch });
    const distanceIndex = [5, 10, 15].indexOf(draft.maxMinutes ?? 5);
    styles['68:2411'] = { left: 2 + Math.max(0, distanceIndex) * 116.33 };
    styles['68:2417'] = { display: 'none' };
    controls.push(<ParkingTypeControl key="type" top={258} value={draft.kind} onChange={kind => update({ kind })} />);
    const preferenceIndex = ['near', 'fast', 'cheap'].indexOf(draft.preference ?? 'near');
    styles['68:2423'] = { left: 2 + preferenceIndex * 116.33 };
    [5, 10, 15].forEach((n, i) => hit(n + ' minutos a pie', 20 + i * 117.66, 182, 117.66, 36, () => update({ maxMinutes: n }), draft.maxMinutes === n));
    (['near', 'fast', 'cheap'] as const).forEach((preference, i) =>
      hit(['Cerca', 'Rápido', 'Barato'][i], 20 + i * 117.66, 334, 117.66, 36, () => update({ preference }), (draft.preference ?? 'near') === preference));
    const toggle = (key: 'availableOnly' | 'accessibleOnly', y: number, label: string) => {
      controls.push(<button key={key} type="button" role="switch" aria-checked={Boolean(draft[key])} aria-label={label}
        className="prototype-switch" style={{ left: 306, top: y, background: draft[key] ? '#34c759' : '#e3e3e8' }}
        onClick={() => update({ [key]: !draft[key] })}><span style={{ transform: draft[key] ? 'translateX(20px)' : undefined }} /></button>);
    };
    toggle('availableOnly', 422.5, 'Solo plazas libres'); toggle('accessibleOnly', 474.5, 'Movilidad reducida');
    hit('Precio máximo', 20, 516, 353, 52, () => update({ maxPrice: draft.maxPrice === 2 ? 3 : draft.maxPrice === 3 ? undefined : 2 }));
    text['115:2630'] = draft.maxPrice ? draft.maxPrice + ' €/h' : 'Sin límite';
    text['68:2444'] = 'Mostrando ' + getResults({ ...state, filters: draft, scenario: 'normal' }).length + ' plazas cerca de ' + state.destination;
    primary('Ver plazas cercanas', () => { dispatch({ type: 'filters', filters: draft }); go('/mapa'); });
    secondary('Restablecer filtros', () => setDraft({ kind: 'all', availableOnly: true, maxMinutes: 5, maxPrice: 3 }));
  }
  if (screen === 'map') {
    if (state.scenario === 'error' || results.length === 0) {
      const error = state.scenario === 'error';
      visual = error ? <ErrorDesign /> : <Empty />; back();
      primary(error ? 'Reintentar' : 'Cambiar filtros', () => error ? dispatch({ type: 'scenario', scenario: 'normal' }) : go('/filtros'), 632);
      primary('Volver a buscar', () => go('/buscar'));
    } else if (list) {
      tabs();
      visual = <ListDesign />;
      hit('Ver mapa', 278, 54, 99, 44, () => setList(false));
      hit('Volver al mapa', 6, 54, 108, 44, () => setList(false));
      text['68:2528'] = state.destination;
      styles['68:2529'] = { display: 'none' };
      controls.push(<ParkingTypeControl key="type" top={184} value={state.filters.kind}
        onChange={kind => dispatch({ type: 'filters', filters: { ...state.filters, kind } })} />);
      controls.push(<div key="results" className="prototype-results" style={{ left: 20, top: 236, width: 353, height: 516 }}>
        {results.map(p => {
          const counts = p.kind === 'charging' ? chargingSummary(p) : null;
          const description = counts ? `${counts.bays} · ${counts.connectors}\n${p.price} · ${p.minutes} min`
            : p.kind === 'parking' ? `${freeParkingSpaces(p)} libres · ${p.price} · ${p.minutes} min`
            : `${p.address} · ${p.minutes} min\nZona ${p.id === 'alcala-15' ? 'verde' : 'azul'} · ${p.price}`;
          return <button key={p.id} className="prototype-result" data-kind={p.kind} onClick={() => select(p.id)}
            aria-label={p.name + ', ' + p.address + ', ' + p.price + (counts ? `, ${counts.bays}, ${counts.connectors}` : '')}>
            <span className="prototype-result-icon" data-kind={p.kind}>{p.kind === 'street' ? <CarIcon /> : <ParkingMarker place={p} />}</span>
            <span className="prototype-result-title">{p.name}</span>
            <span className="prototype-result-subtitle">{description}</span>
            {!counts && <span className="prototype-result-badge" style={p.availability === 'occupied' ? { background: '#ffe8e6', color: '#b42318' } : undefined}>{p.availability === 'available' ? 'Libre' : 'Ocupada'}</span>}
          </button>;
        })}
      </div>);
    } else {
      tabs();
      visual = <MapDesign />;
      styles['68:2453'] = mapArtworkStyle;
      staticMapPins.forEach(node => { styles['68:' + node] = { display: 'none' }; });
      const streetCount = results.filter(p => p.kind === 'street').length;
      const parkingCount = results.filter(p => p.kind === 'parking').length;
      const freeChargingSpaces = results.reduce((sum, p) => sum + (p.kind === 'charging' ? chargingAvailability(p).freeSpaces : 0), 0);
      text['68:2503'] = results.length + (results.length === 1 ? ' ubicación cercana' : ' ubicaciones cercanas');
      const chargingLabel = freeChargingSpaces === 1 ? '1 plaza libre con recarga' : `${freeChargingSpaces} plazas libres con recarga`;
      text['68:2504'] = state.filters.kind === 'charging' ? chargingLabel : `${streetCount} en calle · ${parkingCount} parkings · ${freeChargingSpaces} libres con recarga`;
      hit('Cambiar destino', 16, 62, 305, 50, () => go('/buscar'));
      hit('Filtros del mapa', 327, 62, 50, 50, () => go('/filtros'));
      hit('Capas del mapa', 337, 172, 40, 44, () => info('Mapa', 'Mapa de calles del prototipo. El servicio de mapas en tiempo real se conectará en una fase posterior.'));
    }
  }
  if (screen === 'detail' || screen === 'route' || screen === 'confirmation') {
    if (!place) return <Redirect href="/mapa" />;
    if (screen === 'confirmation' && state.completedId !== id) return <Redirect href="/mapa" />;
    if (screen === 'detail') {
      visual = street ? <Street /> : <Detail />;
      hit('Volver al mapa', 16, 56, 40, 40, () => go('/mapa'));
      hit('Favorito', 337, 56, 40, 40, favorite, saved);
      controls.push(<img key="preload-heart" alt="" aria-hidden="true" style={{ display: 'none' }} src={Asset.fromModule(require('../../assets/prototype/cc14aadb8148956397d7.svg')).uri} />);
      const prefix = street ? '68:2981' : '68:2589';
      text[prefix] = place.address + ' · a ' + place.minutes + ' min andando';
      if (!street) text['68:2588'] = place.name;
      text[street ? '68:2987' : '68:2595'] = place.price;
      if (street) text['68:2995'] = (place.id === 'alcala-15' ? 'Zona verde' : 'Zona azul') + ' de pago · ' + place.price;
      if (charging && place.kind === 'charging') {
        for (const node of ['2580', '2590', '2596', '2602', '2603', '2604', '2605', '2606']) styles['68:' + node] = { display: 'none' };
        styles['68:2593'] = { left: 20 };
        text['68:2601'] = `${place.minutes} min andando hasta tu destino`;
        controls.push(<span key="charging-pin" className="prototype-charging-pin" style={{ left: 196, top: 196 }}><ParkingMarker place={place} /></span>);
        controls.push(<div key="charging-details" className="prototype-charging-details">
          <ChargingIcon /><div><strong>{charging.bays}</strong><span>{charging.connectors}</span></div>
          <p>Un coche por plaza de recarga.</p>
        </div>);
      }
      text[street ? '68:3011' : '68:2619'] = saved ? 'Guardado' : 'Guardar';
      primary('Iniciar recorrido', () => {
        if (place.availability !== 'available') { info(charging ? 'Sin plazas de recarga' : 'Plaza ocupada', 'Vuelve al mapa para elegir otra plaza libre.'); return; }
        dispatch({ type: 'select', id: place.id });
        router.push({ pathname: '/ruta/[id]', params: { id: place.id } });
      }, 680);
      hit('Más información', 20, 744, 170, 52, () => info(place.name, place.restrictions));
      hit('Guardar plaza', 203, 744, 170, 52, favorite, saved);
    }
    if (screen === 'route') {
      if (state.selectedId !== id) return <Redirect href={{ pathname: '/plaza/[id]', params: { id: place.id } }} />;
      if (place.availability === 'occupied') {
        visual = <Occupied />;
        primary('Ver otra plaza disponible', () => {
          const alternative = state.spaces.find(p => p.availability === 'available' && p.id !== id && (!charging || p.kind === 'charging'));
          if (alternative) select(alternative.id); else go('/mapa');
        }, 696);
        primary('Volver al mapa', () => go('/mapa'), 760);
      } else {
        const routeKind = street ? 'street' : 'parking';
        const routeLine = <RouteLine kind={routeKind} />;
        visual = street ? <StreetRoute routeLine={routeLine} /> : <RouteDesign routeLine={routeLine} />;
        text[street ? '68:3039' : '68:2672'] = (street ? '17:09 · 0,6 km · ' : '17:12 · 1,8 km · ') + (street ? place.address : place.name);
        if (!street) {
          const free = freeParkingSpaces(place);
          text['68:2656'] = free;
          text['68:2675'] = free + ' libres';
        }
        if (charging && place.kind === 'charging') {
          styles['68:2653'] = { display: 'none' };
          styles['68:2655'] = { display: 'none' };
          text['68:2672'] = `Ruta simulada · ${place.name}`;
          text['68:2676'] = charging.connectors;
          controls.push(<span key="charging-destination" className="prototype-charging-pin" style={{ left: 342.4, top: 475.4 }}><ParkingMarker place={place} /></span>);
        }
        for (const node of street ? ['3025', '3026'] : ['2657', '2658']) styles['68:' + node] = { display: 'none' };
        controls.push(<RouteProgress key={place.id} kind={routeKind} />);
        hit('Opciones del trayecto', 337, 186, 40, 40, () => info('Trayecto de demostración',
          <><p>Comprueba qué ocurre cuando ya no quedan plazas disponibles en el destino.</p><button onClick={() => { dispatch({ type: 'occupy', id: place.id }); setDialog(null); }}>{charging ? 'Simular estación llena' : 'Simular plaza ocupada'}</button><button onClick={() => { go('/mapa'); setDialog(null); }}>Volver al mapa</button></>));
        primary(street ? 'He aparcado' : 'He llegado', () => {
          if (state.selectedId !== place.id) dispatch({ type: 'select', id: place.id });
          dispatch({ type: 'confirm', id: place.id });
          router.replace({ pathname: '/confirmacion/[id]', params: { id: place.id } });
        }, 766);
      }
    }
    if (screen === 'confirmation') {
      visual = street ? <StreetConfirmation /> : <Confirmation />;
      text[street ? '68:3063' : '68:2627'] = (street ? 'Plaza en calle · ' : place.name + ' · ') + place.address + '. Te quedan ' + place.minutes + ' min a pie hasta tu destino.';
      text[street ? '68:3065' : '68:2629'] = (charging ? place.minutes : street ? 3 : 6) + ' min';
      text['115:2776'] = saved ? 'Guardado en favoritos' : 'Guardar en favoritos';
      primary('Volver al inicio', () => go('/'));
      secondary(saved ? 'Quitar de favoritos' : 'Guardar en favoritos', favorite);
    }
  }
  if (screen === 'favorites') {
    visual = <Favorites />; tabs();
    const ids = [...state.favoriteData.destinations, ...state.favorites];
    styles['68:2696'] = { display: 'none' };
    if (ids.length) {
      hit(editing ? 'Hecho' : 'Editar favoritos', 295, 54, 78, 44, () => setEditing(!editing));
      text['68:2693'] = editing ? 'Hecho' : 'Editar';
    } else {
      styles['68:2692'] = { display: 'none' };
    }
    controls.push(<div key="favorite-list" className="prototype-favorites-saved">
      {ids.map(favoriteId => {
        const item = getFavoritePlace(state, favoriteId);
        if (!item) return null;
        const name = item.name === 'Plaza en calle' ? item.address : item.name;
        const content = <>
          <span className="prototype-favorite-icon" style={{ background: favoriteId === 'casa' ? '#34c759' : favoriteId === 'trabajo' ? '#ff9500' : '#0a7cff' }}>
            {favoriteId === 'trabajo' ? <img alt="" width="20" height="20" src={Asset.fromModule(require('../../assets/prototype/8efe1e8376353d0ca375.svg')).uri} />
              : favoriteId === 'casa' ? <img alt="" width="20" height="20" src={Asset.fromModule(require('../../assets/prototype/eecaa0d5b4156d68b448.svg')).uri} />
              : <CarIcon />}
          </span>
          <span><strong>{name}</strong><small>{item.note || item.address}</small></span>
        </>;
        if (editing) return <div key={favoriteId} className="prototype-favorite-row is-editing">
          {content}
          <button type="button" className="prototype-favorite-trash" aria-label={`Eliminar ${name} de favoritos`}
            onClick={() => setPendingRemoval({ id: favoriteId, name })}>
            <img alt="" width="22" height="22" src={Asset.fromModule(require('../../assets/figma/Trash.svg')).uri} />
          </button>
        </div>;
        return <button key={favoriteId} className="prototype-favorite-row"
          onClick={() => router.push({ pathname: '/favorito/[id]', params: { id: favoriteId } })}>
          {content}<span>›</span>
        </button>;
      })}
      {!editing && !state.favorites.length && <button className="prototype-favorite-row" onClick={() => go('/mapa')}><span className="prototype-favorite-icon">P</span><span><strong>Guarda tu primera plaza</strong><small>Encuéntrala en el mapa</small></span><span>›</span></button>}
    </div>);
    if (pendingRemoval) controls.push(
      <Modal key="remove-favorite" title="¿Seguro que quieres eliminar la plaza?" closeLabel="Cancelar" close={() => setPendingRemoval(null)}>
        <p className="prototype-removal-name">Se quitará «{pendingRemoval.name}» de tus favoritos.</p>
        <button type="button" className="prototype-confirm-removal" onClick={() => {
          dispatch({ type: 'remove-favorite', id: pendingRemoval.id });
          if (ids.length === 1) setEditing(false);
          setPendingRemoval(null);
        }}>Eliminar</button>
      </Modal>
    );
    const suggestion = favoriteIsSaved(state, 'universidad');
    hit('Añadir Universidad', 274, 456, 79, 36, () => { if (!suggestion) dispatch({ type: 'favorite', id: 'universidad' }); });
    if (suggestion) text['68:2726'] = 'Añadido';
    hit('Universidad', 20, 440, 250, 92, () => router.push({ pathname: '/favorito/[id]', params: { id: 'universidad' } }));
  }
  if (screen === 'profile') {
    visual = <Profile />; tabs();
    text['115:2840'] = profile.name.split(' ').map(part => part[0]).slice(0, 2).join('');
    text['115:2841'] = profile.name;
    text['115:2842'] = profile.email;
    styles['115:2841'] = { maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis' };
    styles['115:2842'] = { maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis' };
    hit('Datos del perfil', 20, 152, 353, 96, () => info('Perfil de demostración', profile.name + ' · ' + profile.email));
    ['Foto de perfil', 'Datos personales', 'Mi vehículo', 'Notificaciones'].forEach((label, i) =>
      hit(label, 20, 268 + i * 52, 353, 52, () => info(label, label === 'Mi vehículo' ? 'Vehículo de demostración · 1234 ABC.' : 'Este apartado muestra el perfil de ejemplo del prototipo. No se guardan datos personales ni se envían notificaciones.')));
    hit('Ayuda', 20, 496, 353, 52, () => info('Ayuda', 'Busca un destino, elige una plaza en el mapa o la lista y pulsa Cómo llegar. Al terminar, confirma que has aparcado.'));
    hit('Ajustes', 20, 548, 353, 52, () => info('Ajustes de la demostración', <>
      <button onClick={() => { dispatch({ type: 'scenario', scenario: 'error' }); setDialog(null); go('/mapa'); }}>Probar error de conexión</button>
      <button onClick={() => { dispatch({ type: 'scenario', scenario: 'empty' }); setDialog(null); go('/mapa'); }}>Probar búsqueda sin resultados</button>
      <button onClick={() => { dispatch({ type: 'reset' }); setDialog(null); go('/'); }}>Restablecer demostración</button>
    </>));
    hit('Cerrar sesión', 20, 620, 353, 52, () => { router.replace('/'); setPhase('login'); });
  }
  text['115:2645'] = state.destination;
  text['115:2493'] = state.destination;
  const imageSources = saved ? {
    [Asset.fromModule(require('../../assets/prototype/6f982fa80d834757479a.svg')).uri]: Asset.fromModule(require('../../assets/prototype/cc14aadb8148956397d7.svg')).uri,
    [Asset.fromModule(require('../../assets/prototype/59a7f015d0ce09e981d3.svg')).uri]: Asset.fromModule(require('../../assets/prototype/cc14aadb8148956397d7.svg')).uri,
  } : undefined;
  const artwork = <div className="prototype-artwork" aria-hidden="true" inert>{visual}</div>;
  const showMap = screen === 'map' && !list && results.length > 0;
  return <DesignOverrides.Provider value={{ text, styles, imageSources }}>
    <PrototypeCanvas screen={screen} key={[screen, id, screen === 'map' ? String(list) + state.scenario + (results.length === 0 ? 'empty' : '') : '', screen === 'route' ? place?.availability : ''].join(':')}>
      <h1 className="prototype-sr-only">{({ home: 'Inicio', search: 'Busca tu destino', filters: 'Filtros', map: state.scenario === 'error' ? 'No pudimos buscar' : results.length === 0 ? 'Sin resultados' : 'Plazas cercanas', favorites: 'Mis favoritos', profile: 'Perfil', detail: place?.name, route: place?.availability === 'occupied' ? 'La plaza se ha ocupado' : 'Recorrido', confirmation: street ? 'Has aparcado' : 'Has llegado' })[screen]}</h1>
      {showMap ? <ParkingMapScene spaces={results} savedView={savedMapView} select={select} showList={view => {
        setSavedMapView(view);
        setList(true);
      }}>{artwork}</ParkingMapScene> : artwork}
      {controls}
      {dialog && <Modal title={dialog.title} close={() => setDialog(null)}>{dialog.body}</Modal>}
    </PrototypeCanvas>
  </DesignOverrides.Provider>;
}

function ParkingTypeControl({ top, value, onChange }: { top: number; value: Filters['kind']; onChange: (kind: Filters['kind']) => void }) {
  return <div className="prototype-parking-types" style={{ top }} role="group" aria-label="Tipo de aparcamiento">
    {parkingTypes.map(({ kind, label }) => <button key={kind} type="button" aria-pressed={kind === value} onClick={() => onChange(kind)}>{label}</button>)}
  </div>;
}

function ParkingMapScene({ children, spaces, savedView, select, showList }: {
  children: ReactNode;
  spaces: Parking[];
  savedView: MapView;
  select: (id: string) => void;
  showList: (view: MapView) => void;
}) {
  const [view, setView] = useState(savedView);
  const location = projectMapPoint({ x: 159.3, y: 419.8 }, view);
  const camera = { '--map-x': `${view.x}px`, '--map-y': `${view.y}px`, '--map-zoom': view.zoom } as CSSProperties;

  return <div className="prototype-map-scene" style={camera}>
    {children}
    <MapInteraction change={setView}>
      <span className="prototype-map-location" aria-hidden="true" style={{ left: location.x, top: location.y - mapViewport.top }} />
      {spaces.map(place => {
        const point = mapPins[place.id];
        if (!point) return null;
        const { x, y } = projectMapPoint(point, view);
        if (x < 0 || x > mapViewport.width || y < mapViewport.top || y > mapViewport.bottom) return null;
        const occupied = place.availability === 'occupied';
        const counts = place.kind === 'charging' ? chargingSummary(place) : null;
        const availability = counts ? `, ${counts.bays}, ${counts.connectors}` : place.kind === 'parking' ? `, ${freeParkingSpaces(place)} plazas libres` : occupied ? ', ocupada' : '';
        return <button key={place.id} type="button" className="prototype-map-pin" data-kind={place.kind}
          data-occupied={occupied} style={{ left: x, top: y - mapViewport.top }}
          aria-label={place.name + ', ' + place.address + availability} onClick={() => select(place.id)}>
          {place.kind === 'street' ? <span className="prototype-map-pin-icon"><CarIcon /></span> : <ParkingMarker place={place} />}
        </button>;
      })}
    </MapInteraction>
    <div className="prototype-map-zoom">
      <button aria-label="Ampliar mapa" onClick={() => setView(current => zoomMap(current, current.zoom + .2))}>+</button>
      <button aria-label="Reducir mapa" onClick={() => setView(current => zoomMap(current, current.zoom - .2))}>−</button>
    </div>
    <Hit label="Centrar mapa" x={337} y={128} w={40} h={44} action={() => setView(initialMapView)} />
    <Hit label="Ver lista de plazas" x={20} y={668} w={353} h={52} action={() => showList(view)} />
  </div>;
}
function CarIcon() {
  return <img width="27" height="27" alt="" src={Asset.fromModule(require('../../assets/prototype/2a3ae0fdd8b402b46284.svg')).uri} />;
}
function freeParkingSpaces(place: Parking) {
  if (place.kind === 'charging') return chargingAvailability(place).freeSpaces;
  return place.availability === 'occupied' ? 0 : place.id === 'parking-callao' ? 12 : 4;
}

function ChargingIcon() {
  return <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
    <path d="M13 2 4 14h7l-1 8 10-12h-7z" fill="currentColor" />
  </svg>;
}

function ParkingMarker({ place }: { place: Parking }) {
  const free = freeParkingSpaces(place);
  return <span className="prototype-parking-marker" aria-hidden="true" style={place.kind === 'charging' ? { background: colors.charging } : undefined}>
    {place.kind === 'charging' ? <ChargingIcon /> : 'P'}<span className="prototype-parking-count" data-empty={free === 0}>{free}</span>
  </span>;
}
