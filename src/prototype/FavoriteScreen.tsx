import { Asset } from 'expo-asset';
import { Redirect, useRouter } from 'expo-router';
import { CSSProperties, ReactNode, useEffect, useRef, useState } from 'react';
import { useParking } from '@/features/parking/context';
import { favoriteIsSaved, favoriteShareText, getFavoritePlace } from '@/features/favorites/model';
import { DesignOverrides } from './design-style';
import FavoriteDesign from './generated/favoriteDetail';
import ShareDesign from './generated/share';
import { Hit, Modal, PrototypeCanvas } from './controls';

const blueHeart = Asset.fromModule(require('../../assets/prototype/cc14aadb8148956397d7.svg')).uri;
const emptyHeart = Asset.fromModule(require('../../assets/prototype/6f982fa80d834757479a.svg')).uri;
export function FavoriteScreen({ id }: { id: string }) {
  const { state, dispatch } = useParking();
  const router = useRouter();
  const place = getFavoritePlace(state, id);
  const [note, setNote] = useState(state.favoriteData.notes[id] ?? '');
  const [name, setName] = useState(place?.name ?? '');
  const [collapsed, setCollapsed] = useState(false);
  const [share, setShare] = useState(false);
  const [includeNote, setIncludeNote] = useState(false);
  const [savedNote, setSavedNote] = useState(false);
  const [copied, setCopied] = useState(false);
  const [dialog, setDialog] = useState<'rename' | 'copy' | 'instagram' | null>(null);
  if (!place) return <Redirect href="/favoritos" />;
  const saved = favoriteIsSaved(state, id);
  const text: Record<string, ReactNode> = {
    '68:2749': place.name, '68:2752': place.address, '68:2762': '',
    '68:2764': savedNote && note === place.note ? 'Nota guardada' : 'Guardar nota',
    '68:2792': place.name, '68:2795': place.address, '68:2805': place.note || 'Sin nota personal',
    '68:2820': place.name, '68:2821': place.address, '68:2851': copied ? 'Copiado' : 'Copiar',
  };
  const styles: Record<string, CSSProperties> = {
    '68:2749': { maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis' },
    '68:2792': { maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis' },
    '68:2762': { visibility: 'hidden' }, '68:2763': { display: collapsed ? 'none' : undefined },
    '68:2761': { transform: collapsed ? 'rotate(180deg)' : undefined }, '68:2758': { height: collapsed ? 52 : 156 },
    '68:2814': { transform: share ? 'translateY(0)' : 'translateY(100%)', transition: 'transform 250ms var(--ease-drawer)' },
    '68:2813': { opacity: share ? 1 : 0, transition: 'opacity 200ms var(--ease-out)' },
  };
  const shareText = favoriteShareText(place, includeNote);
  const copy = async (instagram = false) => {
    try { await navigator.clipboard.writeText(shareText); setCopied(true); if (instagram) setDialog('instagram'); }
    catch { setDialog('copy'); }
  };
  const open = (url: string) => window.open(url, '_blank', 'noopener,noreferrer');
  const changeFavorite = () => dispatch({ type: 'favorite', id });
  const openShare = () => {
    setIncludeNote(false);
    setCopied(false);
    setShare(true);
  };
  const imageSources = { [Asset.fromModule(require('../../assets/prototype/d1bf53ea06e3e2815c85.svg')).uri]: saved ? blueHeart : emptyHeart };
  return <DesignOverrides.Provider value={{ text, styles, imageSources }}><PrototypeCanvas screen="favorite-detail" key={id}>
    <h1 className="prototype-sr-only">{place.name} · Favorito</h1>
    <div className="prototype-artwork" aria-hidden="true" inert><FavoriteDesign /></div>
    <div inert={share} aria-hidden={share || undefined}>
      <Hit label="Volver a favoritos" x={16} y={56} w={40} h={40} action={() => router.dismissTo('/favoritos')} />
      <Hit label="Compartir ubicación" x={289} y={56} w={40} h={40} action={openShare} />
      <Hit label={saved ? 'Quitar de favoritos' : 'Guardar favorito'} x={337} y={56} w={40} h={40} action={changeFavorite} pressed={saved} />
      <img alt="" aria-hidden="true" style={{ display: 'none' }} src={blueHeart} />
      <img alt="" aria-hidden="true" style={{ display: 'none' }} src={emptyHeart} />
      <Hit label="Editar nombre del favorito" x={333} y={318} w={40} h={36} action={() => { setName(place.name); setDialog('rename'); }} />
      <Hit label={collapsed ? 'Mostrar nota personal' : 'Ocultar nota personal'} x={20} y={436} w={353} h={48} action={() => setCollapsed(!collapsed)} />
      {!collapsed && <><textarea className="prototype-note" aria-label="Nota personal" placeholder="Añade una nota para recordar dónde aparcar…" value={note} maxLength={1000} onChange={e => { setNote(e.target.value); setSavedNote(false); }} />
        <Hit label="Guardar nota" x={233} y={548} w={124} h={32} action={() => { dispatch({ type: 'favorite-note', id, note }); setSavedNote(true); }} />
        <span className="prototype-sr-only" role="status">{savedNote ? 'Nota guardada' : ''}</span></>}
      <Hit label="Ver plazas cercanas" x={20} y={700} w={353} h={52} action={() => { dispatch({ type: 'search', destination: place.address }); router.push('/mapa'); }} />
      <Hit label="Compartir esta ubicación" x={20} y={760} w={353} h={52} action={openShare} />
    </div>
    <div className="prototype-share-art" data-open={share} aria-hidden="true" inert><ShareDesign /></div>
    {share && <ShareControls name={place.name} close={() => setShare(false)}>
      <Hit label="Cerrar panel de compartir" x={0} y={0} w={393} h={400} action={() => setShare(false)} />
      <Hit label="Cerrar compartir" x={337} y={430} w={30} h={30} action={() => setShare(false)} />
      <button className="prototype-include-note" role="checkbox" aria-checked={includeNote} onClick={() => setIncludeNote(!includeNote)} aria-label="Incluir mi nota personal"><span>{includeNote ? '✓' : ''}</span></button>
      <Hit label="Compartir por WhatsApp" x={20} y={550} w={62} h={90} action={() => open('https://wa.me/?text=' + encodeURIComponent(shareText))} />
      <Hit label="Compartir en Instagram" x={117} y={550} w={62} h={90} action={() => void copy(true)} />
      <Hit label="Compartir por Telegram" x={214} y={550} w={62} h={90} action={() => open('https://t.me/share/url?url=' + encodeURIComponent('https://maps.apple.com/?q=' + place.address) + '&text=' + encodeURIComponent(shareText))} />
      <Hit label="Compartir en X" x={311} y={550} w={62} h={90} action={() => open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(shareText))} />
      <a aria-label="Compartir por correo" className="prototype-hit" style={{ left: 20, top: 650, width: 62, height: 90 }} href={'mailto:?subject=' + encodeURIComponent(place.name) + '&body=' + encodeURIComponent(shareText)} />
      <a aria-label="Compartir por mensajes" className="prototype-hit" style={{ left: 117, top: 650, width: 62, height: 90 }} href={'sms:?body=' + encodeURIComponent(shareText)} />
      <Hit label="Abrir en Maps" x={214} y={650} w={62} h={90} action={() => open('https://maps.apple.com/?ll=' + place.latitude + ',' + place.longitude + '&q=' + encodeURIComponent(place.address))} />
      <Hit label="Copiar ubicación" x={311} y={650} w={62} h={90} action={() => void copy()} />
      <Hit label="Cancelar compartir" x={20} y={752} w={353} h={52} action={() => setShare(false)} />
      <span className="prototype-share-status" role="status">{copied ? 'Ubicación copiada' : ''}</span>
    </ShareControls>}
    {dialog && <Modal title={dialog === 'rename' ? 'Nombre del favorito' : dialog === 'instagram' ? 'Ubicación copiada' : 'Copiar ubicación'} close={() => setDialog(null)}>
      {dialog === 'rename' ? <><input className="prototype-dialog-input" aria-label="Nombre del favorito" value={name} maxLength={36} onChange={e => setName(e.target.value)} autoFocus /><button onClick={() => { dispatch({ type: 'favorite-name', id, name }); setDialog(null); }}>Guardar nombre</button></> : dialog === 'instagram' ? <p>Abre Instagram y pega la ubicación en el mensaje o publicación que elijas.</p> : <><p>Puedes copiar la ubicación desde este campo.</p><textarea className="prototype-dialog-input" aria-label="Texto para compartir" readOnly value={shareText} /></>}
    </Modal>}
  </PrototypeCanvas></DesignOverrides.Provider>;
}
function ShareControls({ name, close, children }: { name: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const trigger = document.activeElement as HTMLElement | null; ref.current?.querySelector<HTMLElement>('[aria-label="Cerrar compartir"]')?.focus(); return () => { trigger?.focus(); }; }, []);
  return <div ref={ref} className="prototype-share-controls" role="dialog" aria-modal="true" aria-label={'Compartir ' + name}
    onKeyDown={event => {
      if (event.key === 'Escape') close();
      if (event.key === 'Tab') {
        const items = event.currentTarget.querySelectorAll<HTMLElement>('button,a[href]');
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    }}>{children}</div>;
}
