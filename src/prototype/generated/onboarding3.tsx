// Geometry, typography and assets adapted from the team's Figma prototype.
import { Asset } from 'expo-asset';
import { designStyle, DesignText, DesignBox, DesignImage } from '../design-style';

const imgWifi = Asset.fromModule(require("../../../assets/prototype/817866a3f3589a23e6f1.svg")).uri;
const imgHalo = Asset.fromModule(require("../../../assets/prototype/2de0222426f81247ada9.svg")).uri;
const imgCirculo = Asset.fromModule(require("../../../assets/prototype/a8d5759a320d54cc73c2.svg")).uri;
const imgHeart = Asset.fromModule(require("../../../assets/prototype/8846d461fd40412d0148.svg")).uri;
const imgHouse = Asset.fromModule(require("../../../assets/prototype/7342dcb00043592b3dd4.svg")).uri;
const imgBriefcase = Asset.fromModule(require("../../../assets/prototype/55b7a237f6e7e15f223f.svg")).uri;
const imgGrad = Asset.fromModule(require("../../../assets/prototype/30983604315babe223ed.svg")).uri;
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
export default function A7Onboarding3() {
  return <DesignBox style={designStyle("bg-[var(--color-bg-surface,white)] relative size-full")} data-node-id="68:2261" data-name="A7 · Onboarding 3">
      <DesignBox style={designStyle("absolute bg-[#fff1f2] h-[360px] left-[24px] overflow-clip rounded-[28px] top-[110px] w-[345px]")} data-node-id="68:2262" data-name="ilustración">
        <DesignBox style={designStyle("absolute left-[97.5px] size-[150px] top-[55px]")} data-node-id="68:2263" data-name="halo">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgHalo} />
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[117.5px] size-[110px] top-[75px]")} data-node-id="68:2264" data-name="círculo">
          <DesignBox style={designStyle("absolute inset-[-12.73%_-18.18%_-23.64%_-18.18%]")}>
            <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgCirculo} />
          </DesignBox>
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[142.5px] size-[60px] top-[100px]")} data-node-id="68:2265" data-name="heart">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgHeart} />
        </DesignBox>
        <DesignBox style={designStyle("absolute bg-[var(--color-bg-surface,white)] content-stretch drop-shadow-[0px_4px_6px_rgba(0,0,0,0.1)] flex gap-[var(--space-8,8px)] h-[44px] items-center left-[20px] pl-[var(--space-8,8px)] pr-[var(--space-16,16px)] rounded-[22px] top-[232px]")} data-node-id="68:2266" data-name="favorito Casa">
          <DesignBox style={designStyle("bg-[var(--color-status-available,#34c759)] relative rounded-[var(--radius-14,14px)] shrink-0 size-[28px]")} data-node-id="68:2267" data-name="icono">
            <DesignBox style={designStyle("absolute left-[6px] size-[16px] top-[6px]")} data-node-id="68:2268" data-name="house">
              <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgHouse} />
            </DesignBox>
          </DesignBox>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--color-text-primary,#1c1c1e)] whitespace-nowrap")} data-node-id="68:2269">
            Casa
          </DesignText>
        </DesignBox>
        <DesignBox style={designStyle("absolute bg-[var(--color-bg-surface,white)] content-stretch drop-shadow-[0px_4px_6px_rgba(0,0,0,0.1)] flex gap-[var(--space-8,8px)] h-[44px] items-center left-[210px] pl-[var(--space-8,8px)] pr-[var(--space-16,16px)] rounded-[22px] top-[232px]")} data-node-id="68:2270" data-name="favorito Trabajo">
          <DesignBox style={designStyle("bg-[var(--color-status-warning,#ff9500)] relative rounded-[var(--radius-14,14px)] shrink-0 size-[28px]")} data-node-id="68:2271" data-name="icono">
            <DesignBox style={designStyle("absolute left-[6px] size-[16px] top-[6px]")} data-node-id="68:2272" data-name="briefcase">
              <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgBriefcase} />
            </DesignBox>
          </DesignBox>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--color-text-primary,#1c1c1e)] whitespace-nowrap")} data-node-id="68:2273">
            Trabajo
          </DesignText>
        </DesignBox>
        <DesignBox style={designStyle("absolute bg-[var(--color-bg-surface,white)] content-stretch drop-shadow-[0px_4px_6px_rgba(0,0,0,0.1)] flex gap-[var(--space-8,8px)] h-[44px] items-center left-[20px] pl-[var(--space-8,8px)] pr-[var(--space-16,16px)] rounded-[22px] top-[290px]")} data-node-id="68:2274" data-name="favorito Universidad">
          <DesignBox style={designStyle("bg-[#5856d6] relative rounded-[var(--radius-14,14px)] shrink-0 size-[28px]")} data-node-id="68:2275" data-name="icono">
            <DesignBox style={designStyle("absolute left-[6px] size-[16px] top-[6px]")} data-node-id="68:2276" data-name="grad">
              <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgGrad} />
            </DesignBox>
          </DesignBox>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--color-text-primary,#1c1c1e)] whitespace-nowrap")} data-node-id="68:2277">
            Universidad
          </DesignText>
        </DesignBox>
        <DesignBox style={designStyle("absolute bg-[var(--color-bg-surface,white)] content-stretch drop-shadow-[0px_4px_6px_rgba(0,0,0,0.1)] flex gap-[var(--space-8,8px)] h-[44px] items-center left-[209px] pl-[var(--space-8,8px)] pr-[var(--space-16,16px)] rounded-[22px] top-[290px]")} data-node-id="68:2278" data-name="favorito Parking Gran Vía">
          <DesignBox style={designStyle("bg-[var(--color-action-primary,#0a3d91)] relative rounded-[var(--radius-14,14px)] shrink-0 size-[28px]")} data-node-id="68:2279" data-name="icono">
            <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Bold'] font-bold leading-[normal] left-[14px] not-italic text-[16px] text-[color:var(--color-text-inverse,white)] text-center top-[4.5px] w-[28px]")} data-node-id="68:2280">
              P
            </DesignText>
          </DesignBox>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--color-text-primary,#1c1c1e)] whitespace-nowrap")} data-node-id="68:2281">
            Parking
          </DesignText>
        </DesignBox>
      </DesignBox>
      <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Bold'] font-bold leading-[normal] left-[196.5px] not-italic text-[28px] text-[color:var(--color-text-primary,#1c1c1e)] text-center top-[500px] tracking-[-0.42px] w-[345px]")} data-node-id="68:2282">
        Guarda tus lugares favoritos
      </DesignText>
      <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[196.5px] not-italic text-[17px] text-[color:var(--color-text-secondary,#6e6e73)] text-center top-[584px] w-[345px]")} data-node-id="68:2283">
        Accede rápidamente a tus destinos habituales y consulta tu historial de búsquedas.
      </DesignText>
      <DesignBox style={designStyle("absolute bg-[#d1d1d6] left-[calc(25%+72.25px)] rounded-[4px] size-[8px] top-[690px]")} data-node-id="68:2284" data-name="punto" />
      <DesignBox style={designStyle("absolute bg-[#d1d1d6] left-[calc(25%+87.25px)] rounded-[4px] size-[8px] top-[690px]")} data-node-id="68:2285" data-name="punto" />
      <DesignBox style={designStyle("absolute bg-[var(--color-brand-accent,#0a7cff)] h-[8px] left-[calc(50%+4px)] rounded-[4px] top-[690px] w-[22px]")} data-node-id="68:2286" data-name="punto" />
      <ArcarBoton03 className="absolute bg-[var(--color-action-primary,#0a3d91)] content-stretch cursor-pointer flex gap-[var(--space-8,8px)] h-[52px] items-center justify-center left-[24px] overflow-clip rounded-[var(--radius-14,14px)] top-[750px] w-[345px]" texto1="Empezar" />
      <IOsHomeIndicator className="absolute h-[34px] left-0 top-[818px] w-[393px]" />
      <IOsStatusBarOscura className="absolute h-[54px] left-0 top-0 w-[393px]" />
    </DesignBox>;
}
