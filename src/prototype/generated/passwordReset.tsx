// Geometry, typography and assets adapted from the team's Figma prototype.
import { Asset } from 'expo-asset';
import { designStyle, DesignText, DesignBox, DesignImage } from '../design-style';

const imgWifi = Asset.fromModule(require("../../../assets/prototype/817866a3f3589a23e6f1.svg")).uri;
const imgIconSend = Asset.fromModule(require("../../../assets/prototype/8735213276c33f28155f.svg")).uri;
const imgIconMail = Asset.fromModule(require("../../../assets/prototype/f8008b6d8349fa98232c.svg")).uri;
const imgIconChevLeft = Asset.fromModule(require("../../../assets/prototype/eb7775d283a6949b80d6.svg")).uri;
const imgLock = Asset.fromModule(require("../../../assets/prototype/0d287bc1b79a50ec5405.svg")).uri;
function IOsStatusBarOscura({
  className
}: {
  className?: string;
}) {
  return <DesignBox style={designStyle(className || "h-[54px] relative w-[393px]")} data-node-id="3:36" data-name="iOS/Status bar/Oscura">
      <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold h-[22px] leading-[normal] left-[67px] not-italic text-[17px] text-black text-center top-[17px] tracking-[-0.17px] w-[70px]")} data-node-id="3:37">
        9:41
      </DesignText>
      <DesignBox style={designStyle("absolute bg-black h-[37px] left-[134px] rounded-[19px] top-[11px] w-[125px]")} data-node-id="3:38" data-name="Dynamic Island" />
      <DesignBox style={designStyle("absolute bg-black h-[4px] left-[296px] rounded-[1px] top-[28.5px] w-[3px]")} data-node-id="3:39" data-name="Rectangle" />
      <DesignBox style={designStyle("absolute bg-black h-[6.5px] left-[300.6px] rounded-[1px] top-[26px] w-[3px]")} data-node-id="3:40" data-name="Rectangle" />
      <DesignBox style={designStyle("absolute bg-black h-[9px] left-[305.2px] rounded-[1px] top-[23.5px] w-[3px]")} data-node-id="3:41" data-name="Rectangle" />
      <DesignBox style={designStyle("absolute bg-black h-[11.5px] left-[309.8px] rounded-[1px] top-[21px] w-[3px]")} data-node-id="3:42" data-name="Rectangle" />
      <DesignBox style={designStyle("absolute h-[12px] left-[317px] top-[21px] w-[17px]")} data-node-id="3:43" data-name="wifi">
        <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgWifi} />
      </DesignBox>
      <DesignBox style={designStyle("absolute border border-[rgba(0,0,0,0.4)] border-solid h-[12px] left-[339px] rounded-[3.5px] top-[20.5px] w-[25px]")} data-node-id="3:45" data-name="Rectangle" />
      <DesignBox style={designStyle("absolute bg-black h-[8px] left-[341px] rounded-[2px] top-[22.5px] w-[21px]")} data-node-id="3:46" data-name="Rectangle" />
      <DesignBox style={designStyle("absolute bg-[rgba(0,0,0,0.4)] h-[4px] left-[365px] rounded-[1px] top-[24.5px] w-[1.5px]")} data-node-id="3:47" data-name="Rectangle" />
    </DesignBox>;
}
function IOsHomeIndicator({
  className
}: {
  className?: string;
}) {
  return <DesignBox style={designStyle(className || "h-[34px] relative w-[393px]")} data-node-id="3:5" data-name="iOS/Home indicator">
      <DesignBox style={designStyle("absolute bg-black h-[5px] left-[129.5px] rounded-[3px] top-[21px] w-[134px]")} data-node-id="3:6" data-name="Rectangle" />
    </DesignBox>;
}
type ArcarBoton07Props = {
  className?: string;
  texto1?: string;
};
function ArcarBoton07({
  className,
  texto1 = "Volver a Log in"
}: ArcarBoton07Props) {
  return <DesignBox style={designStyle(className || "bg-[var(--color-bg-selected,#e8f2ff)] content-stretch flex gap-[var(--space-8,8px)] h-[52px] items-center justify-center overflow-clip relative rounded-[var(--radius-14,14px)] w-[345px]")} data-node-id="115:2377" data-name="Arcar/Botón/07">
      <DesignText style={designStyle("[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[17px] text-[color:var(--color-action-primary,#0a3d91)] whitespace-nowrap")} data-node-id="115:2376">
        {texto1}
      </DesignText>
    </DesignBox>;
}
type ArcarBoton06Props = {
  className?: string;
  texto1?: string;
};
function ArcarBoton06({
  className,
  texto1 = "Enviar enlace"
}: ArcarBoton06Props) {
  return <DesignBox style={designStyle(className || "bg-[var(--color-action-primary,#0a3d91)] content-stretch flex gap-[var(--space-8,8px)] h-[52px] items-center justify-center overflow-clip relative rounded-[var(--radius-14,14px)] w-[345px]")} data-node-id="115:2369" data-name="Arcar/Botón/06">
      <DesignBox style={designStyle("relative shrink-0 size-[17px]")} data-node-id="115:2366" data-name="icon/send">
        <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgIconSend} />
      </DesignBox>
      <DesignText style={designStyle("[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[17px] text-[color:var(--color-text-inverse,white)] whitespace-nowrap")} data-node-id="115:2367">
        {texto1}
      </DesignText>
    </DesignBox>;
}
type ArcarCampo01Props = {
  className?: string;
  texto1?: string;
};
function ArcarCampo01({
  className,
  texto1 = "carlos.martin@email.com"
}: ArcarCampo01Props) {
  return <DesignBox style={designStyle(className || "bg-[var(--color-bg-surface,white)] border border-[#e0e0e5] border-solid content-stretch flex gap-[var(--space-12,12px)] h-[52px] items-center overflow-clip px-[var(--space-16,16px)] relative rounded-[var(--radius-12,12px)] w-[345px]")} data-node-id="115:2274" data-name="Arcar/Campo/01">
      <DesignBox style={designStyle("relative shrink-0 size-[20px]")} data-node-id="115:2270" data-name="icon/mail">
        <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgIconMail} />
      </DesignBox>
      <DesignText style={designStyle("[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[normal] min-w-px not-italic relative text-[17px] text-[color:var(--color-text-primary,#1c1c1e)]")} data-node-id="115:2271">
        {texto1}
      </DesignText>
    </DesignBox>;
}
export default function A21IncidenciaContrasena() {
  return <DesignBox style={designStyle("bg-[var(--color-bg-surface,white)] relative size-full")} data-node-id="68:2120" data-name="A2.1 · Incidencia contraseña">
      <button style={designStyle("absolute content-stretch cursor-pointer flex gap-[var(--space-4,4px)] h-[44px] items-center left-[6px] overflow-clip px-[var(--space-8,8px)] top-[54px]")} data-node-id="68:2121" data-name="back">
        <DesignBox style={designStyle("relative shrink-0 size-[22px]")} data-node-id="68:2122" data-name="icon/chev-left">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgIconChevLeft} />
        </DesignBox>
        <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[17px] text-[color:var(--color-action-primary,#0a3d91)] text-left whitespace-nowrap")} data-node-id="68:2123">
          Log in
        </DesignText>
      </button>
      <DesignBox style={designStyle("absolute bg-[var(--color-bg-selected,#e8f2ff)] left-[calc(25%+50.25px)] rounded-[48px] size-[96px] top-[120px]")} data-node-id="68:2124" data-name="icono">
        <DesignBox style={designStyle("absolute left-[26px] size-[44px] top-[24px]")} data-node-id="68:2125" data-name="lock">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgLock} />
        </DesignBox>
      </DesignBox>
      <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Bold'] font-bold leading-[normal] left-[196.5px] not-italic text-[24px] text-[color:var(--color-text-primary,#1c1c1e)] text-center top-[246px] tracking-[-0.36px] w-[345px]")} data-node-id="68:2126">
        ¿Has olvidado tu contraseña?
      </DesignText>
      <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[196.5px] not-italic text-[17px] text-[color:var(--color-text-secondary,#6e6e73)] text-center top-[286px] w-[345px]")} data-node-id="68:2127">
        Escribe tu correo y te enviaremos un enlace para crear una nueva.
      </DesignText>
      <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[normal] left-[28px] not-italic text-[13px] text-[color:var(--color-text-secondary,#6e6e73)] top-[356px] whitespace-nowrap")} data-node-id="68:2128">
        Correo electrónico
      </DesignText>
      <ArcarCampo01 className="absolute bg-[var(--color-bg-surface,white)] border border-[#e0e0e5] border-solid content-stretch flex gap-[var(--space-12,12px)] h-[52px] items-center left-[24px] overflow-clip px-[var(--space-16,16px)] rounded-[var(--radius-12,12px)] top-[378px] w-[345px]" />
      <ArcarBoton06 className="absolute bg-[var(--color-action-primary,#0a3d91)] content-stretch cursor-pointer flex gap-[var(--space-8,8px)] h-[52px] items-center justify-center left-[24px] overflow-clip rounded-[var(--radius-14,14px)] top-[452px] w-[345px]" />
      <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[196.5px] not-italic text-[13px] text-[color:var(--color-text-muted,#8e8e93)] text-center top-[520px] w-[345px]")} data-node-id="68:2135">
        Revisa también la carpeta de spam. El enlace caduca en 30 minutos.
      </DesignText>
      <ArcarBoton07 className="absolute bg-[var(--color-bg-selected,#e8f2ff)] content-stretch cursor-pointer flex gap-[var(--space-8,8px)] h-[52px] items-center justify-center left-[24px] overflow-clip rounded-[var(--radius-14,14px)] top-[750px] w-[345px]" />
      <IOsHomeIndicator className="absolute h-[34px] left-0 top-[818px] w-[393px]" />
      <IOsStatusBarOscura className="absolute h-[54px] left-0 top-0 w-[393px]" />
    </DesignBox>;
}
