// Geometry, typography and assets adapted from the team's Figma prototype.
import { Asset } from 'expo-asset';
import { designStyle, DesignText, DesignBox, DesignImage } from '../design-style';

const imgWifi = Asset.fromModule(require("../../../assets/prototype/817866a3f3589a23e6f1.svg")).uri;
const imgIconLock = Asset.fromModule(require("../../../assets/prototype/91a367b9d04c9edc081f.svg")).uri;
const imgIconEye = Asset.fromModule(require("../../../assets/prototype/b54ebc3d6e87d39009a6.svg")).uri;
const imgIconMail = Asset.fromModule(require("../../../assets/prototype/f8008b6d8349fa98232c.svg")).uri;
const imgIconPerson = Asset.fromModule(require("../../../assets/prototype/a5dc9a3a081591cd1ac4.svg")).uri;
const imgIconChevLeft = Asset.fromModule(require("../../../assets/prototype/eb7775d283a6949b80d6.svg")).uri;
const imgCheck = Asset.fromModule(require("../../../assets/prototype/69e0346407b6153aec29.svg")).uri;
const imgIconApple = Asset.fromModule(require("../../../assets/prototype/99ae37c4eba476598ca2.svg")).uri;
const imgIconGoogle = Asset.fromModule(require("../../../assets/prototype/bc4473bceba7286f5f3e.svg")).uri;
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
type ArcarCampo02Props = {
  className?: string;
  texto1?: string;
};
function ArcarCampo02({
  className,
  texto1 = "••••••••••"
}: ArcarCampo02Props) {
  return <DesignBox style={designStyle(className || "bg-[var(--color-bg-surface,white)] border-2 border-[var(--color-brand-accent,#0a7cff)] border-solid content-stretch flex gap-[var(--space-12,12px)] h-[52px] items-center overflow-clip px-[var(--space-16,16px)] relative rounded-[var(--radius-12,12px)] w-[345px]")} data-node-id="115:2299" data-name="Arcar/Campo/02">
      <DesignBox style={designStyle("relative shrink-0 size-[20px]")} data-node-id="115:2291" data-name="icon/lock">
        <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgIconLock} />
      </DesignBox>
      <DesignText style={designStyle("[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[normal] min-w-px not-italic relative text-[17px] text-[color:var(--color-text-primary,#1c1c1e)]")} data-node-id="115:2292">
        {texto1}
      </DesignText>
      <DesignBox style={designStyle("relative shrink-0 size-[20px]")} data-node-id="115:2293" data-name="icon/eye">
        <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgIconEye} />
      </DesignBox>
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
type ArcarCampo08Props = {
  className?: string;
  texto1?: string;
};
function ArcarCampo08({
  className,
  texto1 = "Carlos Martín"
}: ArcarCampo08Props) {
  return <DesignBox style={designStyle(className || "bg-[var(--color-bg-surface,white)] border border-[#e0e0e5] border-solid content-stretch flex gap-[var(--space-12,12px)] h-[52px] items-center overflow-clip px-[var(--space-16,16px)] relative rounded-[var(--radius-12,12px)] w-[345px]")} data-node-id="115:2386" data-name="Arcar/Campo/08">
      <DesignBox style={designStyle("relative shrink-0 size-[20px]")} data-node-id="115:2382" data-name="icon/person">
        <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgIconPerson} />
      </DesignBox>
      <DesignText style={designStyle("[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[normal] min-w-px not-italic relative text-[17px] text-[color:var(--color-text-primary,#1c1c1e)]")} data-node-id="115:2383">
        {texto1}
      </DesignText>
    </DesignBox>;
}
export default function A3SignUp() {
  return <DesignBox style={designStyle("bg-[var(--color-bg-surface,white)] relative size-full")} data-node-id="68:2140" data-name="A3 · Sign up">
      <button style={designStyle("absolute content-stretch cursor-pointer flex gap-[var(--space-4,4px)] h-[44px] items-center left-[6px] overflow-clip px-[var(--space-8,8px)] top-[54px]")} data-node-id="68:2141" data-name="back">
        <DesignBox style={designStyle("relative shrink-0 size-[22px]")} data-node-id="68:2142" data-name="icon/chev-left">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgIconChevLeft} />
        </DesignBox>
        <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[17px] text-[color:var(--color-action-primary,#0a3d91)] text-left whitespace-nowrap")} data-node-id="68:2143">
          Log in
        </DesignText>
      </button>
      <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Bold'] font-bold leading-[normal] left-[24px] not-italic text-[34px] text-[color:var(--color-text-primary,#1c1c1e)] top-[100px] tracking-[-0.51px] whitespace-nowrap")} data-node-id="68:2144">
        Crear cuenta
      </DesignText>
      <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[24px] not-italic text-[17px] text-[color:var(--color-text-secondary,#6e6e73)] top-[146px] whitespace-nowrap")} data-node-id="68:2145">
        Únete y aparca en segundos
      </DesignText>
      <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[normal] left-[28px] not-italic text-[13px] text-[color:var(--color-text-secondary,#6e6e73)] top-[186px] whitespace-nowrap")} data-node-id="68:2146">
        Nombre
      </DesignText>
      <ArcarCampo08 className="absolute bg-[var(--color-bg-surface,white)] border border-[#e0e0e5] border-solid content-stretch flex gap-[var(--space-12,12px)] h-[52px] items-center left-[24px] overflow-clip px-[var(--space-16,16px)] rounded-[var(--radius-12,12px)] top-[208px] w-[345px]" />
      <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[normal] left-[28px] not-italic text-[13px] text-[color:var(--color-text-secondary,#6e6e73)] top-[270px] whitespace-nowrap")} data-node-id="68:2150">
        Correo electrónico
      </DesignText>
      <ArcarCampo01 className="absolute bg-[var(--color-bg-surface,white)] border border-[#e0e0e5] border-solid content-stretch flex gap-[var(--space-12,12px)] h-[52px] items-center left-[24px] overflow-clip px-[var(--space-16,16px)] rounded-[var(--radius-12,12px)] top-[292px] w-[345px]" />
      <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[normal] left-[28px] not-italic text-[13px] text-[color:var(--color-text-secondary,#6e6e73)] top-[354px] whitespace-nowrap")} data-node-id="68:2154">
        Contraseña
      </DesignText>
      <ArcarCampo02 className="absolute bg-[var(--color-bg-surface,white)] border-2 border-[var(--color-brand-accent,#0a7cff)] border-solid content-stretch flex gap-[var(--space-12,12px)] h-[52px] items-center left-[24px] overflow-clip px-[var(--space-16,16px)] rounded-[var(--radius-12,12px)] top-[376px] w-[345px]" />
      <DesignBox style={designStyle("absolute bg-[var(--color-brand-accent,#0a7cff)] left-[28px] rounded-[11px] size-[22px] top-[446px]")} data-node-id="68:2159" data-name="checkbox">
        <DesignBox style={designStyle("absolute left-[4px] size-[14px] top-[4px]")} data-node-id="68:2160" data-name="check">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgCheck} />
        </DesignBox>
      </DesignBox>
      <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[0] left-[60px] not-italic text-[#6e6e73] text-[0px] top-[444px] w-[300px]")} data-node-id="68:2161">
        <span style={designStyle("leading-[21px] text-[15px]")}>{`Acepto los `}</span>
        <span style={designStyle("leading-[21px] text-[#0a7cff] text-[15px]")}>{`Términos `}</span>
        <span style={designStyle("leading-[21px] text-[15px]")}>{`y la `}</span>
        <span style={designStyle("leading-[21px] text-[#0a7cff] text-[15px]")}>Política de privacida</span>
        <span style={designStyle("leading-[21px] text-[15px]")}>d</span>
      </DesignText>
      <ArcarBoton03 className="absolute bg-[var(--color-action-primary,#0a3d91)] content-stretch cursor-pointer flex gap-[var(--space-8,8px)] h-[52px] items-center justify-center left-[24px] overflow-clip rounded-[var(--radius-14,14px)] top-[500px] w-[345px]" texto1="Crear cuenta" />
      <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[196.5px] not-italic text-[15px] text-[color:var(--color-text-muted,#8e8e93)] text-center top-[572px] w-[393px]")} data-node-id="68:2164">
        o regístrate con
      </DesignText>
      <DesignBox style={designStyle("absolute bg-[var(--color-text-primary,#1c1c1e)] content-stretch cursor-pointer flex gap-[var(--space-8,8px)] h-[52px] items-center justify-center left-[24px] overflow-clip rounded-[var(--radius-14,14px)] top-[604px] w-[166px]")} data-node-id="68:2165" data-name="btn: Apple">
        <DesignBox style={designStyle("relative shrink-0 size-[20px]")} data-node-id="68:2166" data-name="icon/apple">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgIconApple} />
        </DesignBox>
        <DesignText style={designStyle("[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[17px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap")} data-node-id="68:2167">
          Apple
        </DesignText>
      </DesignBox>
      <DesignBox style={designStyle("absolute bg-[var(--color-bg-surface,white)] border border-[#d1d1d6] border-solid content-stretch cursor-pointer flex gap-[var(--space-8,8px)] h-[52px] items-center justify-center left-[calc(50%+6.5px)] overflow-clip rounded-[var(--radius-14,14px)] top-[604px] w-[166px]")} data-node-id="68:2168" data-name="btn: Google">
        <DesignBox style={designStyle("relative shrink-0 size-[20px]")} data-node-id="68:2169" data-name="icon/google">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgIconGoogle} />
        </DesignBox>
        <DesignText style={designStyle("[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[17px] text-[color:var(--color-text-primary,#1c1c1e)] text-left whitespace-nowrap")} data-node-id="68:2170">
          Google
        </DesignText>
      </DesignBox>
      <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[90px] not-italic text-[15px] text-[color:var(--color-text-secondary,#6e6e73)] top-[758px] whitespace-nowrap")} data-node-id="68:2171">
        ¿Ya tienes cuenta?
      </DesignText>
      <DesignBox style={designStyle("absolute content-stretch cursor-pointer flex gap-[var(--space-8,8px)] h-[38px] items-center left-[calc(50%+29.5px)] overflow-clip top-[748px] w-[100px]")} data-node-id="68:2172" data-name="btn: Iniciar sesión">
        <DesignText style={designStyle("[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--color-action-primary,#0a3d91)] text-left whitespace-nowrap")} data-node-id="68:2173">
          Iniciar sesión
        </DesignText>
      </DesignBox>
      <IOsHomeIndicator className="absolute h-[34px] left-0 top-[818px] w-[393px]" />
      <IOsStatusBarOscura className="absolute h-[54px] left-0 top-0 w-[393px]" />
    </DesignBox>;
}
