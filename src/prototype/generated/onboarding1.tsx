// Geometry, typography and assets adapted from the team's Figma prototype.
import { Asset } from 'expo-asset';
import { designStyle, DesignText, DesignBox, DesignImage } from '../design-style';

const imgWifi = Asset.fromModule(require("../../../assets/prototype/817866a3f3589a23e6f1.svg")).uri;
const imgMapaMadridCentroOsm = Asset.fromModule(require("../../../assets/prototype/c8951cae050ad439eb78.svg")).uri;
const imgVector = Asset.fromModule(require("../../../assets/prototype/d5861d095842c0e1ccc0.svg")).uri;
const imgVector1 = Asset.fromModule(require("../../../assets/prototype/33940f4e6f7422c0ebed.svg")).uri;
const imgVector2 = Asset.fromModule(require("../../../assets/prototype/152537b650f0cd7a1b9d.svg")).uri;
const imgVector3 = Asset.fromModule(require("../../../assets/prototype/d13641d980152fb823ac.svg")).uri;
const imgVector4 = Asset.fromModule(require("../../../assets/prototype/26b51238c58812d9b9dc.svg")).uri;
const imgVector5 = Asset.fromModule(require("../../../assets/prototype/ce5e9a3c28afa80dc153.svg")).uri;
const imgVector6 = Asset.fromModule(require("../../../assets/prototype/64bfe016cfbf9522f8e1.svg")).uri;
const imgVector7 = Asset.fromModule(require("../../../assets/prototype/79162aca6a75e4b89bea.svg")).uri;
const imgVector8 = Asset.fromModule(require("../../../assets/prototype/55ec59ee4e2482b8f74e.svg")).uri;
const imgVector9 = Asset.fromModule(require("../../../assets/prototype/84219ed94edc04ddf81f.svg")).uri;
const imgVector10 = Asset.fromModule(require("../../../assets/prototype/72a0aa4d0f16626e2e12.svg")).uri;
const imgVector11 = Asset.fromModule(require("../../../assets/prototype/afc417925a99b80df6f4.svg")).uri;
const imgVector12 = Asset.fromModule(require("../../../assets/prototype/341a223cbed493a87216.svg")).uri;
const imgPlazaLibre = Asset.fromModule(require("../../../assets/prototype/d07ca550d43662b31f91.svg")).uri;
const imgCar = Asset.fromModule(require("../../../assets/prototype/3f691004fd7daed9890c.svg")).uri;
const imgPlazaOcupada = Asset.fromModule(require("../../../assets/prototype/cad36980963d9e5bac06.svg")).uri;
const imgPrecision = Asset.fromModule(require("../../../assets/prototype/72b9f5b96c733dbbd279.svg")).uri;
const imgTuUbicacion = Asset.fromModule(require("../../../assets/prototype/b41cc528d33d23d58663.svg")).uri;
const imgEllipse = Asset.fromModule(require("../../../assets/prototype/e5c8382b348080c9edea.svg")).uri;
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
export default function A5Onboarding1() {
  return <DesignBox style={designStyle("bg-[var(--color-bg-surface,white)] relative size-full")} data-node-id="68:2191" data-name="A5 · Onboarding 1">
      <DesignBox style={designStyle("absolute content-stretch cursor-pointer flex gap-[var(--space-8,8px)] h-[44px] items-center justify-center left-[calc(75%+6.25px)] overflow-clip top-[54px] w-[76px]")} data-node-id="68:2192" data-name="btn: Saltar">
        <DesignText style={designStyle("[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[17px] text-[color:var(--color-action-primary,#0a3d91)] text-left whitespace-nowrap")} data-node-id="68:2193">
          Saltar
        </DesignText>
      </DesignBox>
      <DesignBox style={designStyle("absolute bg-[#f2f1ee] h-[360px] left-[24px] overflow-clip rounded-[28px] top-[110px] w-[345px]")} data-node-id="68:2194" data-name="mapa">
        <DesignBox style={designStyle("absolute left-[-806.7px] overflow-clip size-[1920px] top-[-780px]")} data-node-id="68:2195" data-name="Mapa/Madrid Centro (OSM)">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgMapaMadridCentroOsm} />
          <DesignBox style={designStyle("absolute inset-[-3.53%_-3.11%_-25.66%_-4.08%]")} data-node-id="I68:2195;2:4" data-name="Vector">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgVector} />
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-0.13%_0.13%_0.57%_2.11%]")} data-node-id="I68:2195;2:5" data-name="Vector">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgVector1} />
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[1.21%_-6.93%_1.55%_4.13%]")} data-node-id="I68:2195;2:6" data-name="Vector">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgVector2} />
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-3.46%_-2.66%_-2.36%_-5.12%]")} data-node-id="I68:2195;2:7" data-name="Vector">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgVector3} />
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-6.3%_-8.54%_-2.29%_-16.96%]")} data-node-id="I68:2195;2:8" data-name="Vector">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgVector4} />
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-1.28%_0.07%_-1.99%_-15.03%]")} data-node-id="I68:2195;2:9" data-name="Vector">
            <DesignBox style={designStyle("absolute inset-[-0.24%_-0.22%]")}>
              <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector5} />
            </DesignBox>
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-21.58%_-14.42%_-19.67%_-14.6%]")} data-node-id="I68:2195;2:10" data-name="Vector">
            <DesignBox style={designStyle("absolute inset-[-0.25%_-0.27%]")}>
              <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector6} />
            </DesignBox>
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-4.08%_-7.13%_-5.38%_-2.28%]")} data-node-id="I68:2195;2:11" data-name="Vector">
            <DesignBox style={designStyle("absolute inset-[-0.46%]")}>
              <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector7} />
            </DesignBox>
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-3.13%_-2.14%_48.56%_-16.37%]")} data-node-id="I68:2195;2:12" data-name="Vector">
            <DesignBox style={designStyle("absolute inset-[-1.11%_-0.51%]")}>
              <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector8} />
            </DesignBox>
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-1.28%_0.07%_-1.99%_-15.03%]")} data-node-id="I68:2195;2:13" data-name="Vector">
            <DesignBox style={designStyle("absolute inset-[-0.18%_-0.16%]")}>
              <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector9} />
            </DesignBox>
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-21.58%_-14.42%_-19.67%_-14.6%]")} data-node-id="I68:2195;2:14" data-name="Vector">
            <DesignBox style={designStyle("absolute inset-[-0.21%_-0.23%]")}>
              <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector10} />
            </DesignBox>
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-4.08%_-7.13%_-5.38%_-2.28%]")} data-node-id="I68:2195;2:15" data-name="Vector">
            <DesignBox style={designStyle("absolute inset-[-0.4%]")}>
              <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector11} />
            </DesignBox>
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-3.13%_-2.14%_48.56%_-16.37%]")} data-node-id="I68:2195;2:16" data-name="Vector">
            <DesignBox style={designStyle("absolute inset-[-0.95%_-0.44%]")}>
              <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector12} />
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[11.94%_79.14%_79.1%_15.16%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:17">
            <DesignBox style={designStyle("flex-none h-[hypot(-18.4011cqw,6.47988cqh)] rotate-61 w-[hypot(81.5989cqw,93.5201cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative text-[#6b6b70] text-[19.2px] text-center whitespace-nowrap")}>Calle de la Princesa</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[57.45%_83.78%_36.07%_14.57%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:18">
            <DesignBox style={designStyle("-rotate-85 flex-none h-[hypot(66.1186cqw,1.47173cqh)] w-[hypot(33.8814cqw,-98.5283cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[17.6px] text-center whitespace-nowrap")}>Calle de Bailén</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[88.56%_88.21%_10.33%_4.55%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:19">
            <DesignBox style={designStyle("flex-none h-[hypot(-0.0263614cqw,98.858cqh)] rotate-[0.1deg] w-[hypot(99.9736cqw,1.14205cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[17.6px] text-center whitespace-nowrap")}>Calle de Segovia</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[53.23%_15.51%_44.44%_80.65%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:20">
            <DesignBox style={designStyle("flex-none h-[hypot(-10.0051cqw,44.037cqh)] rotate-[20.6deg] w-[hypot(89.9949cqw,55.963cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[17.6px] text-center whitespace-nowrap")}>Gran Vía</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[91.39%_23.5%_4.43%_69.97%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:21">
            <DesignBox style={designStyle("flex-none h-[hypot(-7.88462cqw,23.0902cqh)] rotate-[28.1deg] w-[hypot(92.1154cqw,76.9098cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[17.6px] text-center whitespace-nowrap")}>Calle de Atocha</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[35.09%_19.57%_57.39%_75.53%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:22">
            <DesignBox style={designStyle("flex-none h-[hypot(19.4212cqw,7.16249cqh)] rotate-[-60.5deg] w-[hypot(80.5788cqw,-92.8375cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[17.6px] text-center whitespace-nowrap")}>Calle de Hortaleza</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[7.87%_18.58%_88.19%_74.58%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:23">
            <DesignBox style={designStyle("flex-none h-[hypot(6.70569cqw,25.1863cqh)] rotate-[-24.8deg] w-[hypot(93.2943cqw,-74.8137cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[17.6px] text-center whitespace-nowrap")}>Calle de Barceló</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[72.98%_48.77%_25.29%_46.45%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:24">
            <DesignBox style={designStyle("flex-none h-[hypot(3.30621cqw,56.5867cqh)] rotate-[-9.2deg] w-[hypot(96.6938cqw,-43.4133cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle Mayor</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[47.95%_67.67%_47.37%_27.1%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:25">
            <DesignBox style={designStyle("flex-none h-[hypot(12.2724cqw,16.0917cqh)] rotate-[-40.5deg] w-[hypot(87.7276cqw,-83.9083cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de la Bola</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[84.66%_15.77%_9.73%_81.59%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:26">
            <DesignBox style={designStyle("flex-none h-[hypot(35.7492cqw,5.36306cqh)] rotate-[-72.3deg] w-[hypot(64.2508cqw,-94.6369cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle del León</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[57.56%_22.41%_41.29%_69.4%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:27">
            <DesignBox style={designStyle("flex-none h-[hypot(-0.23183cqw,86.3065cqh)] rotate-[1.1deg] w-[hypot(99.7682cqw,13.6935cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de los Jardines</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[40.59%_31.23%_52.5%_66.11%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:28">
            <DesignBox style={designStyle("flex-none h-[hypot(36.0899cqw,3.53912cqh)] rotate-[-75.7deg] w-[hypot(63.9101cqw,-96.4609cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de Valverde</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[28.7%_1.48%_64.23%_97.21%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:29">
            <DesignBox style={designStyle("flex-none h-[hypot(75.6059cqw,0.635041cqh)] rotate-[-87.4deg] w-[hypot(24.3941cqw,-99.365cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle del Barquillo</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[48.95%_17.21%_47.79%_76.36%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:30">
            <DesignBox style={designStyle("flex-none h-[hypot(-5.51306cqw,28.3654cqh)] rotate-21 w-[hypot(94.4869cqw,71.6346cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de la Reina</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[90.16%_36.3%_2.75%_60.56%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:31">
            <DesignBox style={designStyle("-rotate-72 flex-none h-[hypot(29.9147cqw,4.31188cqh)] w-[hypot(70.0853cqw,-95.6881cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de Relatores</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[70.81%_6.28%_27.74%_87.52%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:32">
            <DesignBox style={designStyle("flex-none h-[hypot(1.19621cqw,68.1676cqh)] rotate-[-4.3deg] w-[hypot(98.8038cqw,-31.8324cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de Zorrilla</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[97.42%_4.39%_0.6%_89.08%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:33">
            <DesignBox style={designStyle("flex-none h-[hypot(2.34323cqw,49.4561cqh)] rotate-[-8.9deg] w-[hypot(97.6568cqw,-50.5439cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de Moratín</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[73.86%_23.16%_19.26%_75.34%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:34">
            <DesignBox style={designStyle("flex-none h-[hypot(-65.858cqw,1.07878cqh)] rotate-[85.7deg] w-[hypot(34.142cqw,98.9212cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle del Príncipe</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[80.01%_9.9%_16.74%_84.2%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:35">
            <DesignBox style={designStyle("-rotate-23 flex-none h-[hypot(6.55346cqw,28.0176cqh)] w-[hypot(93.4465cqw,-71.9824cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle del Prado</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[41.44%_9.95%_50.87%_88.77%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:36">
            <DesignBox style={designStyle("flex-none h-[hypot(77.088cqw,0.494082cqh)] rotate-[-87.8deg] w-[hypot(22.912cqw,-99.5059cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de la Libertad</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[81.17%_7.7%_10.61%_90.86%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:37">
            <DesignBox style={designStyle("flex-none h-[hypot(68.4003cqw,0.672055cqh)] rotate-[-86.8deg] w-[hypot(31.5997cqw,-99.3279cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de San Agustín</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[85.99%_6.59%_12.98%_87.15%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:38">
            <DesignBox style={designStyle("flex-none h-[hypot(-0.110417cqw,95.7769cqh)] rotate-[0.4deg] w-[hypot(99.8896cqw,4.22311cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle Cervantes</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[11.34%_39.47%_86.79%_53.69%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:39">
            <DesignBox style={designStyle("flex-none h-[hypot(-1.91281cqw,52.2758cqh)] rotate-[7.6deg] w-[hypot(98.0872cqw,47.7242cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de la Palma</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[14.65%_36.33%_82.95%_52.9%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:40">
            <DesignBox style={designStyle("flex-none h-[hypot(-1.21569cqw,40.8723cqh)] rotate-[7.6deg] w-[hypot(98.7843cqw,59.1277cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de San Vicente Ferrer</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[1.85%_40.81%_95.06%_50.36%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:41">
            <DesignBox style={designStyle("flex-none h-[hypot(-2.69145cqw,31.1115cqh)] rotate-[13.9deg] w-[hypot(97.3085cqw,68.8885cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle del Divino Pastor</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[5.43%_70.06%_88.52%_27.09%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:42">
            <DesignBox style={designStyle("flex-none h-[hypot(32.8645cqw,5.19569cqh)] rotate-[-71.5deg] w-[hypot(67.1355cqw,-94.8043cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle del Limón</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[1.81%_59.52%_96.68%_32.62%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:43">
            <DesignBox style={designStyle("flex-none h-[hypot(0.8343cqw,65.601cqh)] rotate-[-3.8deg] w-[hypot(99.1657cqw,-34.399cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de Montserrat</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[9.4%_55.96%_84.81%_40.79%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:44">
            <DesignBox style={designStyle("flex-none h-[hypot(27.8863cqw,6.81291cqh)] rotate-[-66.5deg] w-[hypot(72.1137cqw,-93.1871cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle del Norte</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[29.32%_48.64%_64.85%_47.34%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:45">
            <DesignBox style={designStyle("flex-none h-[hypot(21.1256cqw,8.69071cqh)] rotate-[-59.2deg] w-[hypot(78.8744cqw,-91.3093cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de Pizarro</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[17.92%_53.11%_76.22%_45.77%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:46">
            <DesignBox style={designStyle("flex-none h-[hypot(-89.0094cqw,0.354093cqh)] rotate-[88.8deg] w-[hypot(10.9906cqw,99.6459cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de Pozas</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[37.36%_89.63%_58.53%_5.36%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:47">
            <DesignBox style={designStyle("flex-none h-[hypot(-11.8617cqw,19.2723cqh)] rotate-[36.9deg] w-[hypot(88.1383cqw,80.7277cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle Cadarso</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[3.07%_70.64%_88.39%_24.41%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:48">
            <DesignBox style={designStyle("flex-none h-[hypot(17.9021cqw,5.1846cqh)] rotate-[-63.4deg] w-[hypot(82.0979cqw,-94.8154cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle del Conde Duque</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[4.36%_66.07%_89.01%_32.35%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:49">
            <DesignBox style={designStyle("flex-none h-[hypot(-62.3628cqw,1.35375cqh)] rotate-[84.8deg] w-[hypot(37.6372cqw,98.6462cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de Amaniel</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[39.42%_74.96%_55.12%_21.77%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:50">
            <DesignBox style={designStyle("flex-none h-[hypot(-27.3072cqw,7.74372cqh)] rotate-[64.7deg] w-[hypot(72.6928cqw,92.2563cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle del Reloj</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[11.29%_91.83%_77.34%_-0.37%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:51">
            <DesignBox style={designStyle("flex-none h-[hypot(-9.42638cqw,5.06423cqh)] rotate-[54.4deg] w-[hypot(90.5736cqw,94.9358cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de Juan Álvarez Mendizábal</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[15.9%_17.83%_79.35%_75.08%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:52">
            <DesignBox style={designStyle("flex-none h-[hypot(7.10112cqw,17.9354cqh)] rotate-[-30.6deg] w-[hypot(92.8989cqw,-82.0646cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de San Mateo</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[-2.95%_45.29%_95.28%_52.57%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:53">
            <DesignBox style={designStyle("flex-none h-[hypot(45.6709cqw,1.97484cqh)] rotate-[-81.2deg] w-[hypot(54.3291cqw,-98.0252cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de Monteleón</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[8.73%_31.94%_89.49%_61.58%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:54">
            <DesignBox style={designStyle("flex-none h-[hypot(-1.88772cqw,55.3606cqh)] rotate-[7.1deg] w-[hypot(98.1123cqw,44.6394cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de Velarde</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[1.43%_25.29%_91.49%_71.74%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:55">
            <DesignBox style={designStyle("flex-none h-[hypot(-31.9095cqw,3.99829cqh)] rotate-[73.4deg] w-[hypot(68.0905cqw,96.0017cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de Churruca</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[5.55%_21.59%_92.9%_71.42%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:56">
            <DesignBox style={designStyle("flex-none h-[hypot(1.16087cqw,63.4717cqh)] rotate-[-4.7deg] w-[hypot(98.8391cqw,-36.5283cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de Apodaca</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[1.84%_21.87%_92.63%_75.63%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:57">
            <DesignBox style={designStyle("flex-none h-[hypot(-37.9223cqw,5.08737cqh)] rotate-[73.5deg] w-[hypot(62.0777cqw,94.9126cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de Larra</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[34.56%_33.93%_59.43%_63.9%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:58">
            <DesignBox style={designStyle("flex-none h-[hypot(44.5923cqw,3.33635cqh)] rotate-[-78.3deg] w-[hypot(55.4077cqw,-96.6637cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle del Barco</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[9.26%_-0.67%_83.39%_95.12%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:59">
            <DesignBox style={designStyle("flex-none h-[hypot(14.6244cqw,7.69476cqh)] rotate-[-55.1deg] w-[hypot(85.3756cqw,-92.3052cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de Campoamor</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[39.68%_13.93%_56.23%_78.26%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:60">
            <DesignBox style={designStyle("flex-none h-[hypot(-4.99157cqw,22.2396cqh)] rotate-[23.2deg] w-[hypot(95.0084cqw,77.7604cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de San Marcos</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[24.84%_35.16%_70.93%_57.74%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:61">
            <DesignBox style={designStyle("flex-none h-[hypot(-6.26393cqw,20.8971cqh)] rotate-[26.7deg] w-[hypot(93.7361cqw,79.1029cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de El Escorial</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[20.52%_39.02%_72.57%_53.4%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:62">
            <DesignBox style={designStyle("flex-none h-[hypot(8.68441cqw,10.6987cqh)] rotate-[-41.7deg] w-[hypot(91.3156cqw,-89.3013cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de Jesús del Valle</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[24.07%_38.99%_69.43%_55.85%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:63">
            <DesignBox style={designStyle("flex-none h-[hypot(15.4053cqw,9.06702cqh)] rotate-[-53.5deg] w-[hypot(84.5947cqw,-90.933cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de la Madera</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[31.82%_14.08%_62.38%_82.21%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:64">
            <DesignBox style={designStyle("-rotate-62 flex-none h-[hypot(23.5503cqw,8.01133cqh)] w-[hypot(76.4497cqw,-91.9887cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de Pelayo</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[27.75%_0.59%_70.61%_91.85%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:65">
            <DesignBox style={designStyle("flex-none h-[hypot(-1.14119cqw,60.1297cqh)] rotate-5 w-[hypot(98.8588cqw,39.8703cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de San Lucas</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[66.25%_97.89%_26.56%_0.51%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:66">
            <DesignBox style={designStyle("flex-none h-[hypot(61.7986cqw,1.17499cqh)] rotate-[-85.1deg] w-[hypot(38.2014cqw,-98.825cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Paseo de Felipe III</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[51.93%_96.68%_40.98%_1.74%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:67">
            <DesignBox style={designStyle("flex-none h-[hypot(62.6313cqw,1.16803cqh)] rotate-[-85.2deg] w-[hypot(37.3687cqw,-98.832cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Paseo de Felipe V</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[59.17%_43.45%_34.95%_52.9%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:68">
            <DesignBox style={designStyle("flex-none h-[hypot(-24.0897cqw,7.67249cqh)] rotate-[62.9deg] w-[hypot(75.9103cqw,92.3275cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle Preciados</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[65.3%_55.24%_31.68%_38.64%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:69">
            <DesignBox style={designStyle("flex-none h-[hypot(-5.47933cqw,30.903cqh)] rotate-[19.8deg] w-[hypot(94.5207cqw,69.097cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle del Arenal</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[65.24%_22.65%_31.77%_71.54%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2195;2:70">
            <DesignBox style={designStyle("flex-none h-[hypot(6.054cqw,30.8718cqh)] rotate-[-20.8deg] w-[hypot(93.946cqw,-69.1282cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[16px] text-center whitespace-nowrap")}>Calle de Alcalá</DesignText>
            </DesignBox>
          </DesignBox>
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[98.3px] size-[30px] top-[142.6px]")} data-node-id="68:2196" data-name="plaza libre">
          <DesignBox style={designStyle("absolute inset-[-13.33%_-20%_-26.67%_-20%]")}>
            <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgPlazaLibre} />
          </DesignBox>
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[105.3px] size-[16px] top-[149.6px]")} data-node-id="68:2197" data-name="car">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgCar} />
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[203.9px] size-[30px] top-[128.2px]")} data-node-id="68:2198" data-name="plaza libre">
          <DesignBox style={designStyle("absolute inset-[-13.33%_-20%_-26.67%_-20%]")}>
            <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgPlazaLibre} />
          </DesignBox>
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[210.9px] size-[16px] top-[135.2px]")} data-node-id="68:2199" data-name="car">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgCar} />
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[173.5px] size-[30px] top-[229px]")} data-node-id="68:2200" data-name="plaza libre">
          <DesignBox style={designStyle("absolute inset-[-13.33%_-20%_-26.67%_-20%]")}>
            <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgPlazaLibre} />
          </DesignBox>
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[180.5px] size-[16px] top-[236px]")} data-node-id="68:2201" data-name="car">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgCar} />
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[72.7px] size-[30px] top-[206.6px]")} data-node-id="68:2202" data-name="plaza libre">
          <DesignBox style={designStyle("absolute inset-[-13.33%_-20%_-26.67%_-20%]")}>
            <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgPlazaLibre} />
          </DesignBox>
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[79.7px] size-[16px] top-[213.6px]")} data-node-id="68:2203" data-name="car">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgCar} />
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[282.3px] size-[30px] top-[165px]")} data-node-id="68:2204" data-name="plaza libre">
          <DesignBox style={designStyle("absolute inset-[-13.33%_-20%_-26.67%_-20%]")}>
            <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgPlazaLibre} />
          </DesignBox>
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[289.3px] size-[16px] top-[172px]")} data-node-id="68:2205" data-name="car">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgCar} />
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[143.3px] size-[20px] top-[130px]")} data-node-id="68:2206" data-name="plaza ocupada">
          <DesignBox style={designStyle("absolute inset-[-15%_-20%_-25%_-20%]")}>
            <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgPlazaOcupada} />
          </DesignBox>
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[247.3px] size-[20px] top-[234px]")} data-node-id="68:2207" data-name="plaza ocupada">
          <DesignBox style={designStyle("absolute inset-[-15%_-20%_-25%_-20%]")}>
            <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgPlazaOcupada} />
          </DesignBox>
        </DesignBox>
        <DesignBox style={designStyle("absolute bg-[var(--color-action-primary,#0a3d91)] border-[2.5px] border-[var(--color-bg-surface,white)] border-solid drop-shadow-[0px_3px_4px_rgba(0,0,0,0.3)] left-[221.7px] rounded-[var(--radius-10,10px)] size-[36px] top-[187.6px]")} data-node-id="68:2208" data-name="parking">
          <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Bold'] font-bold leading-[normal] left-[15.5px] not-italic text-[20px] text-[color:var(--color-text-inverse,white)] text-center top-[2.5px] w-[36px]")} data-node-id="68:2209">
            P
          </DesignText>
        </DesignBox>
        <DesignBox style={designStyle("absolute bg-[var(--color-status-available,#34c759)] border-2 border-[var(--color-bg-surface,white)] border-solid content-stretch flex h-[20px] items-center left-[247.7px] overflow-clip px-[6px] rounded-[var(--radius-10,10px)] top-[179.6px]")} data-node-id="68:2210" data-name="chip: 12">
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--color-text-inverse,white)] whitespace-nowrap")} data-node-id="68:2211">
            12
          </DesignText>
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[118.1px] size-[64px] top-[157.6px]")} data-node-id="68:2212" data-name="precisión">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgPrecision} />
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[139.1px] size-[22px] top-[178.6px]")} data-node-id="68:2213" data-name="tu ubicación">
          <DesignBox style={designStyle("absolute inset-[-18.18%_-27.27%_-36.36%_-27.27%]")}>
            <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgTuUbicacion} />
          </DesignBox>
        </DesignBox>
        <DesignBox style={designStyle("absolute bg-[var(--color-bg-surface,white)] content-stretch flex gap-[6px] h-[34px] items-center left-[16px] overflow-clip px-[var(--space-12,12px)] rounded-[17px] shadow-[0px_2px_10px_0px_rgba(0,0,0,0.15)] top-[310px]")} data-node-id="68:2214" data-name="chip: 12 plazas libres cerca">
          <DesignBox style={designStyle("relative shrink-0 size-[8px]")} data-node-id="68:2215" data-name="Ellipse">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgEllipse} />
          </DesignBox>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1c1c1e)] whitespace-nowrap")} data-node-id="68:2216">
            12 plazas libres cerca
          </DesignText>
        </DesignBox>
      </DesignBox>
      <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Bold'] font-bold leading-[normal] left-[196.5px] not-italic text-[28px] text-[color:var(--color-text-primary,#1c1c1e)] text-center top-[500px] tracking-[-0.42px] w-[345px]")} data-node-id="68:2217">
        Aparca más fácil, vive la ciudad
      </DesignText>
      <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[24px] left-[196.5px] not-italic text-[17px] text-[color:var(--color-text-secondary,#6e6e73)] text-center top-[584px] w-[345px]")} data-node-id="68:2218">
        Encuentra plazas libres en tiempo real, compara parkings y llega directamente a tu destino.
      </DesignText>
      <DesignBox style={designStyle("absolute bg-[var(--color-brand-accent,#0a7cff)] h-[8px] left-[calc(25%+72.25px)] rounded-[4px] top-[690px] w-[22px]")} data-node-id="68:2219" data-name="punto" />
      <DesignBox style={designStyle("absolute bg-[#d1d1d6] left-[calc(50%+3px)] rounded-[4px] size-[8px] top-[690px]")} data-node-id="68:2220" data-name="punto" />
      <DesignBox style={designStyle("absolute bg-[#d1d1d6] left-[calc(50%+18px)] rounded-[4px] size-[8px] top-[690px]")} data-node-id="68:2221" data-name="punto" />
      <ArcarBoton03 className="absolute bg-[var(--color-action-primary,#0a3d91)] content-stretch cursor-pointer flex gap-[var(--space-8,8px)] h-[52px] items-center justify-center left-[24px] overflow-clip rounded-[var(--radius-14,14px)] top-[750px] w-[345px]" texto1="Siguiente" />
      <IOsHomeIndicator className="absolute h-[34px] left-0 top-[818px] w-[393px]" />
      <IOsStatusBarOscura className="absolute h-[54px] left-0 top-0 w-[393px]" />
    </DesignBox>;
}
