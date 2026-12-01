import { CSSProperties, ReactNode, useLayoutEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { useDemoSession } from '@/features/session/context';
import { DesignOverrides } from './design-style';
import { Hit, Modal, PrototypeCanvas } from './controls';
import Login from './generated/login';
import Signup from './generated/signup';
import Created from './generated/accountCreated';
import Reset from './generated/passwordReset';
import Onboarding1 from './generated/onboarding1';
import Onboarding2 from './generated/onboarding2';
import Onboarding3 from './generated/onboarding3';

export function AuthGate({ children }: { children: ReactNode }) {
  const { phase } = useDemoSession();
  useLayoutEffect(() => {
    if (window.scrollY) window.scrollTo(0, 0);
  }, [phase]);
  return <><div className="prototype-app" hidden={phase !== 'app'}>{children}</div>{phase !== 'app' && <AuthFlow key={phase} />}</>;
}
function AuthFlow() {
  const { phase, setPhase, profile, setProfile } = useDemoSession();
  const router = useRouter();
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [password, setPassword] = useState('demostracion');
  const [visible, setVisible] = useState(false);
  const [accepted, setAccepted] = useState(true);
  const [message, setMessage] = useState('');
  const [dialog, setDialog] = useState<string | null>(null);
  const enter = () => { setProfile({ name: name.trim() || 'Carlos Martín', email: email.trim() || 'carlos.martin@email.com' }); setPassword(''); router.replace('/'); setPhase('app'); };
  const register = () => { if (!accepted) { setMessage('Marca la casilla para continuar con el prototipo.'); return; } setProfile({ name: name.trim() || 'Carlos Martín', email: email.trim() || 'carlos.martin@email.com' }); setPassword(''); setPhase('created'); };
  const text: Record<string, ReactNode> = { '68:2185': profile.name, '68:2186': profile.email };
  const styles: Record<string, CSSProperties> = phase === 'signup' && !accepted ? { '68:2159': { backgroundColor: 'white', border: '1px solid #c6c6c8' }, '68:2160': { opacity: 0 } } : {};
  const content = phase === 'login' ? <Login /> : phase === 'signup' ? <Signup /> : phase === 'created' ? <Created /> : phase === 'passwordReset' ? <Reset /> : phase === 'onboarding1' ? <Onboarding1 /> : phase === 'onboarding2' ? <Onboarding2 /> : <Onboarding3 />;
  const field = (label: string, value: string, change: (value: string) => void, y: number, type = 'text', width = 250) =>
    <input key={label} className="prototype-auth-input" aria-label={label} value={value} type={type} autoComplete="off" spellCheck={false}
      style={{ left: 73, top: y + 1, width, height: 50 }} onChange={event => change(event.target.value)}
      onKeyDown={event => { if (event.key === 'Enter') { event.preventDefault(); if (phase === 'signup') register(); else if (phase === 'login') enter(); } }} />;
  return <DesignOverrides.Provider value={{ text, styles }}><PrototypeCanvas screen={phase}>
    <h1 className="prototype-sr-only">{phase === 'login' ? 'Iniciar sesión' : phase === 'signup' ? 'Crear cuenta' : phase === 'created' ? 'Cuenta creada' : phase === 'passwordReset' ? 'Recuperar contraseña' : 'Presentación de App Arcar'}</h1>
    <div className="prototype-artwork" aria-hidden="true" inert>{content}</div>
    {(phase === 'login' || phase === 'signup' || phase === 'passwordReset') && <>
      {phase === 'signup' && field('Nombre', name, setName, 208)}
      {field('Correo electrónico', email, setEmail, phase === 'login' ? 272 : phase === 'signup' ? 292 : 378)}
      {phase !== 'passwordReset' && field('Contraseña', password, setPassword, phase === 'login' ? 358 : 376, visible ? 'text' : 'password', 244)}
      {phase !== 'passwordReset' && <Hit label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'} x={320} y={phase === 'login' ? 358 : 376} w={48} h={52} action={() => setVisible(!visible)} />}
    </>}
    {phase === 'login' && <>
      <Hit label="Iniciar sesión" x={24} y={468} w={345} h={52} action={enter} />
      <Hit label="Crear cuenta" x={218} y={748} w={120} h={44} action={() => setPhase('signup')} />
      <Hit label="He olvidado mi contraseña" x={150} y={420} w={219} h={32} action={() => setPhase('passwordReset')} />
      {[['Apple', 584], ['Google', 648]].map(([provider, y]) => <Hit key={provider} label={'Continuar con ' + provider} x={24} y={Number(y)} w={345} h={52} action={() => setDialog('El acceso con ' + provider + ' se conectará más adelante. Puedes entrar con cualquier dato de ejemplo desde Iniciar sesión.')} />)}
    </>}
    {phase === 'signup' && <>
      <Hit label="Volver a iniciar sesión" x={6} y={54} w={108} h={44} action={() => setPhase('login')} />
      <button className="prototype-hit" style={{ left: 24, top: 440, width: 32, height: 38 }} role="checkbox" aria-label="Acepto las condiciones del prototipo" aria-checked={accepted} onClick={() => setAccepted(!accepted)} />
      <Hit label="Condiciones del prototipo" x={60} y={440} w={300} h={43} action={() => setDialog('Este es un recorrido de demostración: no se crea una cuenta en un servidor, no se guarda la contraseña y no se envían correos. Los datos introducidos se utilizan solo en esta sesión.')} />
      <Hit label="Crear cuenta" x={24} y={500} w={345} h={52} action={register} />
      <Hit label="Iniciar sesión" x={220} y={748} w={130} h={44} action={() => setPhase('login')} />
      {['Apple', 'Google'].map((provider, i) => <Hit key={provider} label={'Registrarse con ' + provider} x={24 + i * 179} y={604} w={166} h={52} action={() => setDialog('Puedes recorrer el registro con los campos de ejemplo. ' + provider + ' se conectará en la fase de autenticación real.')} />)}
      {message && <p className="prototype-form-message" role="alert" style={{ top: 556 }}>{message}</p>}
    </>}
    {phase === 'passwordReset' && <>
      <Hit label="Volver a iniciar sesión" x={6} y={54} w={110} h={44} action={() => setPhase('login')} />
      <Hit label="Enviar enlace" x={24} y={452} w={345} h={52} action={() => setDialog('La recuperación por correo se activará al conectar la autenticación real. En esta versión puedes volver a Iniciar sesión y entrar con datos de ejemplo.')} />
      <Hit label="Volver a Log in" x={24} y={750} w={345} h={52} action={() => setPhase('login')} />
    </>}
    {phase === 'created' && <Hit label="Continuar al onboarding" x={24} y={750} w={345} h={52} action={() => setPhase('onboarding1')} />}
    {(phase === 'onboarding1' || phase === 'onboarding2' || phase === 'onboarding3') && <>
      {phase !== 'onboarding3' && <Hit label="Saltar presentación" x={292} y={54} w={77} h={44} action={enter} />}
      <Hit label={phase === 'onboarding3' ? 'Empezar' : 'Siguiente'} x={24} y={750} w={345} h={52} action={() => phase === 'onboarding3' ? enter() : setPhase(phase === 'onboarding1' ? 'onboarding2' : 'onboarding3')} />
      {(['onboarding1', 'onboarding2', 'onboarding3'] as const).map((step, i) => <Hit key={step} label={'Paso ' + (i + 1) + ' de la presentación'} x={162 + i * 18} y={678} w={22} h={32} action={() => setPhase(step)} />)}
    </>}
    {dialog && <Modal title="Acceso de demostración" close={() => setDialog(null)}>{dialog}</Modal>}
    <span className="prototype-demo-badge">Demostración · datos de ejemplo</span>
  </PrototypeCanvas></DesignOverrides.Provider>;
}
