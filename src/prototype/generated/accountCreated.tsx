// Geometry, typography and assets adapted from the team's Figma prototype.
import { Asset } from 'expo-asset';
import { designStyle, DesignText, DesignBox, DesignImage } from '../design-style';

const imgWifi = Asset.fromModule(require("../../../assets/prototype/817866a3f3589a23e6f1.svg")).uri;
const imgHalo = Asset.fromModule(require("../../../assets/prototype/80c0b99e72cc5bb596f0.svg")).uri;
const imgHalo1 = Asset.fromModule(require("../../../assets/prototype/aa076d3d82fcbce24a3a.svg")).uri;
const imgCheckCircle = Asset.fromModule(require("../../../assets/prototype/8ad0d34a6cc0dc459e3b.svg")).uri;
const imgPerson = Asset.fromModule(require("../../../assets/prototype/011e0a8a67090f21a7e5.svg")).uri;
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
type ArcarBoton03Props = {
  className?: string;
  texto1?: string;
};
function ArcarBoton03({
  className,
  texto1 = "Iniciar sesión"
}: ArcarBoton03Props) {
  return <DesignBox style={designStyle(className || "bg-[var(--color-action-primary,#0a3d91)] content-stretch flex gap-[var(--space-8,8px)] h-[52px] items-center justify-center overflow-clip relative rounded-[var(--radius-14,14px)] w-[345px]")} data-node-id="115:2320" data-name="Arcar/Botón/03">
      <DesignText style={designStyle("[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[17px] text-[color:var(--color-text-inverse,white)] whitespace-nowrap")} data-node-id="115:2319">
        {texto1}
      </DesignText>
    </DesignBox>;
}
export default function A4CuentaCreada() {
  return <DesignBox style={designStyle("bg-[var(--color-bg-surface,white)] relative size-full")} data-node-id="68:2176" data-name="A4 · Cuenta creada">
      <DesignBox style={designStyle("absolute left-[calc(25%-1.75px)] size-[200px] top-[190px]")} data-node-id="68:2177" data-name="halo">
        <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgHalo} />
      </DesignBox>
      <DesignBox style={designStyle("absolute left-[calc(25%+23.25px)] size-[150px] top-[215px]")} data-node-id="68:2178" data-name="halo">
        <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgHalo1} />
      </DesignBox>
      <DesignBox style={designStyle("absolute left-[calc(25%+38.25px)] size-[120px] top-[230px]")} data-node-id="68:2179" data-name="check-circle">
        <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgCheckCircle} />
      </DesignBox>
      <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Bold'] font-bold leading-[normal] left-[196.5px] not-italic text-[32px] text-[color:var(--color-text-primary,#1c1c1e)] text-center top-[420px] tracking-[-0.48px] w-[345px]")} data-node-id="68:2180">
        ¡Cuenta creada!
      </DesignText>
      <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[196.5px] not-italic text-[17px] text-[color:var(--color-text-secondary,#6e6e73)] text-center top-[470px] w-[300px]")} data-node-id="68:2181">
        Te enseñamos en 3 pasos cómo funciona App Arcar.
      </DesignText>
      <DesignBox style={designStyle("absolute bg-[var(--color-bg-canvas,#f2f2f7)] h-[64px] left-[24px] rounded-[var(--radius-16,16px)] top-[560px] w-[345px]")} data-node-id="68:2182" data-name="resumen">
        <DesignBox style={designStyle("absolute bg-[var(--color-brand-accent,#0a7cff)] left-[14px] rounded-[var(--radius-20,20px)] size-[40px] top-[12px]")} data-node-id="68:2183" data-name="icono person">
          <DesignBox style={designStyle("absolute left-[8.8px] size-[22.4px] top-[8.8px]")} data-node-id="68:2184" data-name="person">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgPerson} />
          </DesignBox>
        </DesignBox>
        <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[normal] left-[66px] not-italic text-[16px] text-[color:var(--color-text-primary,#1c1c1e)] top-[12px] whitespace-nowrap")} data-node-id="68:2185">
          Carlos Martín
        </DesignText>
        <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[66px] not-italic text-[14px] text-[color:var(--color-text-muted,#8e8e93)] top-[34px] whitespace-nowrap")} data-node-id="68:2186">
          carlos.martin@email.com
        </DesignText>
      </DesignBox>
      <ArcarBoton03 className="absolute bg-[var(--color-action-primary,#0a3d91)] content-stretch cursor-pointer flex gap-[var(--space-8,8px)] h-[52px] items-center justify-center left-[24px] overflow-clip rounded-[var(--radius-14,14px)] top-[750px] w-[345px]" texto1="Continuar" />
      <IOsHomeIndicator className="absolute h-[34px] left-0 top-[818px] w-[393px]" />
      <IOsStatusBarOscura className="absolute h-[54px] left-0 top-0 w-[393px]" />
    </DesignBox>;
}
