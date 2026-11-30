// Geometry, typography and assets adapted from the team's Figma prototype.
import { Asset } from 'expo-asset';
import { designStyle, DesignText, DesignBox, DesignImage } from '../design-style';

const imgWifi = Asset.fromModule(require("../../../assets/prototype/817866a3f3589a23e6f1.svg")).uri;
const imgEllipse = Asset.fromModule(require("../../../assets/prototype/3385d84fb16b45e2ef9a.svg")).uri;
const imgCar = Asset.fromModule(require("../../../assets/prototype/e164d7e4fc5edf3e2793.svg")).uri;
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
export default function A6Onboarding2() {
  return <DesignBox style={designStyle("bg-[var(--color-bg-surface,white)] relative size-full")} data-node-id="68:2226" data-name="A6 · Onboarding 2">
      <DesignBox style={designStyle("absolute content-stretch cursor-pointer flex gap-[var(--space-8,8px)] h-[44px] items-center justify-center left-[calc(75%+6.25px)] overflow-clip top-[54px] w-[76px]")} data-node-id="68:2227" data-name="btn: Saltar">
        <DesignText style={designStyle("[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[17px] text-[color:var(--color-action-primary,#0a3d91)] text-left whitespace-nowrap")} data-node-id="68:2228">
          Saltar
        </DesignText>
      </DesignBox>
      <DesignBox style={designStyle("absolute bg-[var(--color-bg-selected,#e8f2ff)] h-[360px] left-[24px] overflow-clip rounded-[28px] top-[110px] w-[345px]")} data-node-id="68:2229" data-name="ilustración">
        <DesignBox style={designStyle("absolute bg-[var(--color-bg-surface,white)] content-stretch flex gap-[6px] h-[32px] items-center left-[20px] overflow-clip px-[var(--space-12,12px)] rounded-[var(--radius-16,16px)] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.08)] top-[22px]")} data-node-id="68:2230" data-name="chip: En tiempo real">
          <DesignBox style={designStyle("relative shrink-0 size-[8px]")} data-node-id="68:2231" data-name="Ellipse">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgEllipse} />
          </DesignBox>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1c1c1e)] whitespace-nowrap")} data-node-id="68:2232">
            En tiempo real
          </DesignText>
        </DesignBox>
        <DesignBox style={designStyle("absolute bg-[var(--color-bg-surface,white)] drop-shadow-[0px_4px_7px_rgba(0,0,0,0.08)] h-[76px] left-[20px] rounded-[var(--radius-18,18px)] top-[72px] w-[305px]")} data-node-id="68:2233" data-name="aviso Plaza libre">
          <DesignBox style={designStyle("absolute bg-[var(--color-status-available,#34c759)] left-[14px] rounded-[22px] size-[44px] top-[16px]")} data-node-id="68:2234" data-name="icono car">
            <DesignBox style={designStyle("absolute left-[9.68px] size-[24.64px] top-[9.68px]")} data-node-id="68:2235" data-name="car">
              <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgCar} />
            </DesignBox>
          </DesignBox>
          <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[normal] left-[70px] not-italic text-[16px] text-[color:var(--color-text-primary,#1c1c1e)] top-[17px] whitespace-nowrap")} data-node-id="68:2236">
            Plaza libre
          </DesignText>
          <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[70px] not-italic text-[13px] text-[color:var(--color-text-muted,#8e8e93)] top-[40px] whitespace-nowrap")} data-node-id="68:2237">
            Calle Preciados, 9 · a 2 min
          </DesignText>
          <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[normal] left-[255px] not-italic text-[13px] text-[color:var(--color-status-available,#34c759)] top-[18px] whitespace-nowrap")} data-node-id="68:2238">
            ahora
          </DesignText>
        </DesignBox>
        <DesignBox style={designStyle("absolute bg-[var(--color-bg-surface,white)] drop-shadow-[0px_4px_7px_rgba(0,0,0,0.08)] h-[76px] left-[20px] rounded-[var(--radius-18,18px)] top-[160px] w-[305px]")} data-node-id="68:2239" data-name="aviso Parking Gran Vía">
          <DesignBox style={designStyle("absolute bg-[var(--color-action-primary,#0a3d91)] left-[14px] rounded-[11.44px] size-[44px] top-[16px]")} data-node-id="68:2240" data-name="icono parking">
            <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Bold'] font-bold leading-[normal] left-[22px] not-italic text-[26px] text-[color:var(--color-text-inverse,white)] text-center top-[6.5px] w-[44px]")} data-node-id="68:2241">
              P
            </DesignText>
          </DesignBox>
          <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[normal] left-[70px] not-italic text-[16px] text-[color:var(--color-text-primary,#1c1c1e)] top-[17px] whitespace-nowrap")} data-node-id="68:2242">
            Parking Gran Vía
          </DesignText>
          <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[70px] not-italic text-[13px] text-[color:var(--color-text-muted,#8e8e93)] top-[40px] whitespace-nowrap")} data-node-id="68:2243">
            12 plazas libres
          </DesignText>
          <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[normal] left-[225px] not-italic text-[13px] text-[color:var(--color-text-muted,#8e8e93)] top-[18px] whitespace-nowrap")} data-node-id="68:2244">
            hace 1 min
          </DesignText>
        </DesignBox>
        <DesignBox style={designStyle("absolute bg-[var(--color-bg-surface,white)] drop-shadow-[0px_4px_7px_rgba(0,0,0,0.08)] h-[76px] left-[20px] rounded-[var(--radius-18,18px)] top-[248px] w-[305px]")} data-node-id="68:2245" data-name="aviso Plaza ocupada">
          <DesignBox style={designStyle("absolute bg-[var(--color-text-muted,#8e8e93)] left-[14px] rounded-[22px] size-[44px] top-[16px]")} data-node-id="68:2246" data-name="icono car">
            <DesignBox style={designStyle("absolute left-[9.68px] size-[24.64px] top-[9.68px]")} data-node-id="68:2247" data-name="car">
              <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgCar} />
            </DesignBox>
          </DesignBox>
          <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[normal] left-[70px] not-italic text-[16px] text-[color:var(--color-text-primary,#1c1c1e)] top-[17px] whitespace-nowrap")} data-node-id="68:2248">
            Plaza ocupada
          </DesignText>
          <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[70px] not-italic text-[13px] text-[color:var(--color-text-muted,#8e8e93)] top-[40px] whitespace-nowrap")} data-node-id="68:2249">
            Calle de la Montera, 4
          </DesignText>
          <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[normal] left-[223px] not-italic text-[13px] text-[color:var(--color-text-muted,#8e8e93)] top-[18px] whitespace-nowrap")} data-node-id="68:2250">
            hace 3 min
          </DesignText>
        </DesignBox>
        <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[172.5px] not-italic text-[13px] text-[color:var(--color-text-secondary,#6e6e73)] text-center top-[334px] w-[345px]")} data-node-id="68:2251">
          Actualizado hace 5 s
        </DesignText>
      </DesignBox>
      <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Bold'] font-bold leading-[normal] left-[196.5px] not-italic text-[28px] text-[color:var(--color-text-primary,#1c1c1e)] text-center top-[500px] tracking-[-0.42px] w-[345px]")} data-node-id="68:2252">
        Información en tiempo real
      </DesignText>
      <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[196.5px] not-italic text-[17px] text-[color:var(--color-text-secondary,#6e6e73)] text-center top-[584px] w-[345px]")} data-node-id="68:2253">
        Consulta plazas libres en la calle y en parkings, con datos actualizados al momento.
      </DesignText>
      <DesignBox style={designStyle("absolute bg-[#d1d1d6] left-[calc(25%+72.25px)] rounded-[4px] size-[8px] top-[690px]")} data-node-id="68:2254" data-name="punto" />
      <DesignBox style={designStyle("absolute bg-[var(--color-brand-accent,#0a7cff)] h-[8px] left-[calc(25%+87.25px)] rounded-[4px] top-[690px] w-[22px]")} data-node-id="68:2255" data-name="punto" />
      <DesignBox style={designStyle("absolute bg-[#d1d1d6] left-[calc(50%+18px)] rounded-[4px] size-[8px] top-[690px]")} data-node-id="68:2256" data-name="punto" />
      <ArcarBoton03 className="absolute bg-[var(--color-action-primary,#0a3d91)] content-stretch cursor-pointer flex gap-[var(--space-8,8px)] h-[52px] items-center justify-center left-[24px] overflow-clip rounded-[var(--radius-14,14px)] top-[750px] w-[345px]" texto1="Siguiente" />
      <IOsHomeIndicator className="absolute h-[34px] left-0 top-[818px] w-[393px]" />
      <IOsStatusBarOscura className="absolute h-[54px] left-0 top-0 w-[393px]" />
    </DesignBox>;
}
