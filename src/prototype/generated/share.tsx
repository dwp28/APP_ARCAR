// Geometry, typography and assets adapted from the team's Figma prototype.
import { Asset } from 'expo-asset';
import { designStyle, DesignText, DesignBox, DesignImage } from '../design-style';

const imgWifi = Asset.fromModule(require("../../../assets/prototype/817866a3f3589a23e6f1.svg")).uri;
const imgMapaMadridCentroOsm = Asset.fromModule(require("../../../assets/prototype/0fad4ba399a5feeaa55c.svg")).uri;
const imgVector = Asset.fromModule(require("../../../assets/prototype/f6e8016289492bc74210.svg")).uri;
const imgVector1 = Asset.fromModule(require("../../../assets/prototype/170b130a1b807dd37db4.svg")).uri;
const imgVector2 = Asset.fromModule(require("../../../assets/prototype/d6463e6e4a762effab4c.svg")).uri;
const imgVector3 = Asset.fromModule(require("../../../assets/prototype/952233644f8c7772b888.svg")).uri;
const imgVector4 = Asset.fromModule(require("../../../assets/prototype/b3a249ade23ea45d44c4.svg")).uri;
const imgVector5 = Asset.fromModule(require("../../../assets/prototype/d64617766a1f2f417e45.svg")).uri;
const imgVector6 = Asset.fromModule(require("../../../assets/prototype/490f6ddc5961b7e1cf11.svg")).uri;
const imgVector7 = Asset.fromModule(require("../../../assets/prototype/ce3d4d3833ae8710317d.svg")).uri;
const imgVector8 = Asset.fromModule(require("../../../assets/prototype/6f713da68589f68437db.svg")).uri;
const imgVector9 = Asset.fromModule(require("../../../assets/prototype/4e46ba54a3f454d061ef.svg")).uri;
const imgVector10 = Asset.fromModule(require("../../../assets/prototype/33e9c3754f13e6a7acf2.svg")).uri;
const imgVector11 = Asset.fromModule(require("../../../assets/prototype/aa3704a935a7b625add5.svg")).uri;
const imgVector12 = Asset.fromModule(require("../../../assets/prototype/fa76154aeddc74e61bba.svg")).uri;
const imgIconShare = Asset.fromModule(require("../../../assets/prototype/fa029e3e75b0b16c426e.svg")).uri;
const imgMapaMadridCentroOsm1 = Asset.fromModule(require("../../../assets/prototype/d56da9563042db4426a1.svg")).uri;
const imgVector13 = Asset.fromModule(require("../../../assets/prototype/b6938efccb9ed44ba947.svg")).uri;
const imgVector14 = Asset.fromModule(require("../../../assets/prototype/2a487f7429bc8112835a.svg")).uri;
const imgVector15 = Asset.fromModule(require("../../../assets/prototype/eb8fe25dd7ca97415c5a.svg")).uri;
const imgVector16 = Asset.fromModule(require("../../../assets/prototype/b39632378935f7434559.svg")).uri;
const imgVector17 = Asset.fromModule(require("../../../assets/prototype/de1265117a963039d83e.svg")).uri;
const imgVector18 = Asset.fromModule(require("../../../assets/prototype/84c5bc995b16170b48f3.svg")).uri;
const imgVector19 = Asset.fromModule(require("../../../assets/prototype/85fb148b2d54253a1afa.svg")).uri;
const imgVector20 = Asset.fromModule(require("../../../assets/prototype/8392b1d67586a1100def.svg")).uri;
const imgVector21 = Asset.fromModule(require("../../../assets/prototype/c99e858d352f4d174808.svg")).uri;
const imgVector22 = Asset.fromModule(require("../../../assets/prototype/6c56283ea49edfe24c50.svg")).uri;
const imgVector23 = Asset.fromModule(require("../../../assets/prototype/1441a0b43e33e54a6917.svg")).uri;
const imgVector24 = Asset.fromModule(require("../../../assets/prototype/aa201f937217fe352008.svg")).uri;
const imgVector25 = Asset.fromModule(require("../../../assets/prototype/b434685bcda4f6b66f0b.svg")).uri;
const imgPlazaLibre = Asset.fromModule(require("../../../assets/prototype/6aadc489cbe788a13a3c.svg")).uri;
const imgCar = Asset.fromModule(require("../../../assets/prototype/3f691004fd7daed9890c.svg")).uri;
const imgPlazaOcupada = Asset.fromModule(require("../../../assets/prototype/bed6707e02e33c483146.svg")).uri;
const imgBriefcase = Asset.fromModule(require("../../../assets/prototype/5b93a2aabe679eae5f40.svg")).uri;
const imgChevLeft = Asset.fromModule(require("../../../assets/prototype/df864922381eb0b399fe.svg")).uri;
const imgShare = Asset.fromModule(require("../../../assets/prototype/ccfe6cae5b4b1f3b7732.svg")).uri;
const imgHeart = Asset.fromModule(require("../../../assets/prototype/d1bf53ea06e3e2815c85.svg")).uri;
const imgPencil = Asset.fromModule(require("../../../assets/prototype/055c9464e600bad65eda.svg")).uri;
const imgEllipse = Asset.fromModule(require("../../../assets/prototype/e5c8382b348080c9edea.svg")).uri;
const imgNote = Asset.fromModule(require("../../../assets/prototype/f14381f0e905f2b2b6aa.svg")).uri;
const imgChevUp = Asset.fromModule(require("../../../assets/prototype/e42b21ccd8fe8bd3359e.svg")).uri;
const imgBriefcase1 = Asset.fromModule(require("../../../assets/prototype/5ba9f546666b97533cf1.svg")).uri;
const imgClose = Asset.fromModule(require("../../../assets/prototype/097c7ad957535bcbdc0c.svg")).uri;
const imgCirculo = Asset.fromModule(require("../../../assets/prototype/ccfd70e71ff1d0fd0055.svg")).uri;
const imgWhatsapp = Asset.fromModule(require("../../../assets/prototype/0a59bb9e96f9d599b9d1.svg")).uri;
const imgInstagram = Asset.fromModule(require("../../../assets/prototype/6ff7e099b470241582e8.svg")).uri;
const imgTelegram = Asset.fromModule(require("../../../assets/prototype/d07f51aeae0b8af3b14a.svg")).uri;
const imgX = Asset.fromModule(require("../../../assets/prototype/cbbe27a8f33c0cc62742.svg")).uri;
const imgMailFill = Asset.fromModule(require("../../../assets/prototype/97419b274241c6b605ef.svg")).uri;
const imgChat = Asset.fromModule(require("../../../assets/prototype/94434d9403a9292cb726.svg")).uri;
const imgMap = Asset.fromModule(require("../../../assets/prototype/d2021e3af3f36af24b9c.svg")).uri;
const imgCopy = Asset.fromModule(require("../../../assets/prototype/24896098673eaabc8652.svg")).uri;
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
type ArcarBoton29Props = {
  className?: string;
  texto1?: string;
};
function ArcarBoton29({
  className,
  texto1 = "Cancelar"
}: ArcarBoton29Props) {
  return <DesignBox style={designStyle(className || "bg-[#eeeef0] content-stretch flex gap-[var(--space-8,8px)] h-[52px] items-center justify-center overflow-clip relative rounded-[var(--radius-14,14px)] w-[353px]")} data-node-id="115:2834" data-name="Arcar/Botón/29">
      <DesignText style={designStyle("[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[17px] text-[color:var(--color-text-primary,#1c1c1e)] whitespace-nowrap")} data-node-id="115:2833">
        {texto1}
      </DesignText>
    </DesignBox>;
}
function MapaMadridCentroOsm({
  className
}: {
  className?: string;
}) {
  return <DesignBox style={designStyle(className || "overflow-clip relative size-[1200px]")} data-node-id="3:60" data-name="Mapa/Madrid Centro (OSM)">
      <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgMapaMadridCentroOsm} />
      <DesignBox style={designStyle("absolute inset-[-3.52%_-3.11%_-25.66%_-4.08%]")} data-node-id="3:62" data-name="Vector">
        <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgVector} />
      </DesignBox>
      <DesignBox style={designStyle("absolute inset-[-0.13%_0.13%_0.57%_2.11%]")} data-node-id="3:63" data-name="Vector">
        <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgVector1} />
      </DesignBox>
      <DesignBox style={designStyle("absolute inset-[1.21%_-6.93%_1.55%_4.13%]")} data-node-id="3:64" data-name="Vector">
        <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgVector2} />
      </DesignBox>
      <DesignBox style={designStyle("absolute inset-[-3.46%_-2.66%_-2.36%_-5.12%]")} data-node-id="3:65" data-name="Vector">
        <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgVector3} />
      </DesignBox>
      <DesignBox style={designStyle("absolute inset-[-6.3%_-8.54%_-2.29%_-16.96%]")} data-node-id="3:66" data-name="Vector">
        <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgVector4} />
      </DesignBox>
      <DesignBox style={designStyle("absolute inset-[-1.28%_0.07%_-1.99%_-15.03%]")} data-node-id="3:67" data-name="Vector">
        <DesignBox style={designStyle("absolute inset-[-0.24%_-0.22%]")}>
          <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector5} />
        </DesignBox>
      </DesignBox>
      <DesignBox style={designStyle("absolute inset-[-21.58%_-14.42%_-19.67%_-14.6%]")} data-node-id="3:68" data-name="Vector">
        <DesignBox style={designStyle("absolute inset-[-0.25%_-0.27%]")}>
          <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector6} />
        </DesignBox>
      </DesignBox>
      <DesignBox style={designStyle("absolute inset-[-4.08%_-7.13%_-5.38%_-2.27%]")} data-node-id="3:69" data-name="Vector">
        <DesignBox style={designStyle("absolute inset-[-0.46%]")}>
          <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector7} />
        </DesignBox>
      </DesignBox>
      <DesignBox style={designStyle("absolute inset-[-3.13%_-2.14%_48.56%_-16.38%]")} data-node-id="3:70" data-name="Vector">
        <DesignBox style={designStyle("absolute inset-[-1.11%_-0.51%]")}>
          <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector8} />
        </DesignBox>
      </DesignBox>
      <DesignBox style={designStyle("absolute inset-[-1.28%_0.07%_-1.99%_-15.03%]")} data-node-id="3:71" data-name="Vector">
        <DesignBox style={designStyle("absolute inset-[-0.18%_-0.16%]")}>
          <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector9} />
        </DesignBox>
      </DesignBox>
      <DesignBox style={designStyle("absolute inset-[-21.58%_-14.42%_-19.67%_-14.6%]")} data-node-id="3:72" data-name="Vector">
        <DesignBox style={designStyle("absolute inset-[-0.21%_-0.23%]")}>
          <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector10} />
        </DesignBox>
      </DesignBox>
      <DesignBox style={designStyle("absolute inset-[-4.08%_-7.13%_-5.38%_-2.27%]")} data-node-id="3:73" data-name="Vector">
        <DesignBox style={designStyle("absolute inset-[-0.4%]")}>
          <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector11} />
        </DesignBox>
      </DesignBox>
      <DesignBox style={designStyle("absolute inset-[-3.13%_-2.14%_48.56%_-16.38%]")} data-node-id="3:74" data-name="Vector">
        <DesignBox style={designStyle("absolute inset-[-0.95%_-0.44%]")}>
          <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector12} />
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[11.94%_79.14%_79.07%_15.12%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:75">
        <DesignBox style={designStyle("flex-none h-[hypot(-19.0487cqw,6.74262cqh)] rotate-61 w-[hypot(80.9513cqw,93.2574cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative text-[#6b6b70] text-[12px] text-center whitespace-nowrap")}>Calle de la Princesa</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[57.44%_83.79%_36.07%_14.57%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:76">
        <DesignBox style={designStyle("-rotate-85 flex-none h-[hypot(65.8674cqw,1.45558cqh)] w-[hypot(34.1326cqw,-98.5444cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[11px] text-center whitespace-nowrap")}>Calle de Bailén</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[88.56%_88.2%_10.34%_4.55%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:77">
        <DesignBox style={designStyle("flex-none h-[hypot(-0.0260729cqw,98.8455cqh)] rotate-[0.1deg] w-[hypot(99.9739cqw,1.15454cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[11px] text-center whitespace-nowrap")}>Calle de Segovia</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[53.22%_15.51%_44.45%_80.6%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:78">
        <DesignBox style={designStyle("flex-none h-[hypot(-9.79502cqw,43.4573cqh)] rotate-[20.6deg] w-[hypot(90.205cqw,56.5427cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[11px] text-center whitespace-nowrap")}>Gran Vía</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[91.39%_23.49%_4.44%_69.97%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:79">
        <DesignBox style={designStyle("flex-none h-[hypot(-7.80442cqw,22.8938cqh)] rotate-[28.1deg] w-[hypot(92.1956cqw,77.1062cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[11px] text-center whitespace-nowrap")}>Calle de Atocha</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[35.07%_19.56%_57.44%_75.56%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:80">
        <DesignBox style={designStyle("flex-none h-[hypot(19.3124cqw,7.11629cqh)] rotate-[-60.5deg] w-[hypot(80.6876cqw,-92.8837cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[11px] text-center whitespace-nowrap")}>Calle de Hortaleza</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[7.87%_18.58%_88.18%_74.53%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:81">
        <DesignBox style={designStyle("flex-none h-[hypot(6.60043cqw,24.8682cqh)] rotate-[-24.8deg] w-[hypot(93.3996cqw,-75.1318cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[11px] text-center whitespace-nowrap")}>Calle de Barceló</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[72.98%_48.74%_25.29%_46.5%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:82">
        <DesignBox style={designStyle("flex-none h-[hypot(3.35426cqw,56.953cqh)] rotate-[-9.2deg] w-[hypot(96.6457cqw,-43.047cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle Mayor</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[47.92%_67.63%_47.36%_27.1%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:83">
        <DesignBox style={designStyle("flex-none h-[hypot(12.3112cqw,16.1403cqh)] rotate-[-40.5deg] w-[hypot(87.6888cqw,-83.8597cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de la Bola</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[84.65%_15.76%_9.73%_81.59%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:84">
        <DesignBox style={designStyle("flex-none h-[hypot(35.9471cqw,5.4069cqh)] rotate-[-72.3deg] w-[hypot(64.0529cqw,-94.5931cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle del León</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[57.56%_22.42%_41.28%_69.4%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:85">
        <DesignBox style={designStyle("flex-none h-[hypot(-0.234563cqw,86.4448cqh)] rotate-[1.1deg] w-[hypot(99.7654cqw,13.5552cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de los Jardines</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[40.55%_31.21%_52.5%_66.11%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:86">
        <DesignBox style={designStyle("flex-none h-[hypot(36.1921cqw,3.55427cqh)] rotate-[-75.7deg] w-[hypot(63.8079cqw,-96.4457cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de Valverde</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[28.7%_1.47%_64.18%_97.21%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:87">
        <DesignBox style={designStyle("flex-none h-[hypot(75.6629cqw,0.636995cqh)] rotate-[-87.4deg] w-[hypot(24.3371cqw,-99.363cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle del Barquillo</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[48.95%_17.22%_47.79%_76.36%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:88">
        <DesignBox style={designStyle("flex-none h-[hypot(-5.57629cqw,28.6114cqh)] rotate-21 w-[hypot(94.4237cqw,71.3886cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de la Reina</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[90.13%_36.28%_2.75%_60.56%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:89">
        <DesignBox style={designStyle("-rotate-72 flex-none h-[hypot(30.0427cqw,4.33713cqh)] w-[hypot(69.9573cqw,-95.6629cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de Relatores</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[70.81%_6.25%_27.73%_87.52%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:90">
        <DesignBox style={designStyle("flex-none h-[hypot(1.20462cqw,68.3212cqh)] rotate-[-4.3deg] w-[hypot(98.7954cqw,-31.6788cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de Zorrilla</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[97.42%_4.35%_0.59%_89.08%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:91">
        <DesignBox style={designStyle("flex-none h-[hypot(2.35249cqw,49.5571cqh)] rotate-[-8.9deg] w-[hypot(97.6475cqw,-50.4429cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de Moratín</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[73.86%_23.16%_19.25%_75.33%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:92">
        <DesignBox style={designStyle("flex-none h-[hypot(-66.0589cqw,1.08837cqh)] rotate-[85.7deg] w-[hypot(33.9411cqw,98.9116cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle del Príncipe</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[80%_9.88%_16.73%_84.2%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:93">
        <DesignBox style={designStyle("-rotate-23 flex-none h-[hypot(6.60715cqw,28.194cqh)] w-[hypot(93.3928cqw,-71.806cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle del Prado</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[41.43%_9.94%_50.87%_88.77%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:94">
        <DesignBox style={designStyle("flex-none h-[hypot(77.2485cqw,0.498582cqh)] rotate-[-87.8deg] w-[hypot(22.7515cqw,-99.5014cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de la Libertad</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[81.18%_7.69%_10.61%_90.86%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:95">
        <DesignBox style={designStyle("flex-none h-[hypot(68.6536cqw,0.679941cqh)] rotate-[-86.8deg] w-[hypot(31.3464cqw,-99.3201cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de San Agustín</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[85.99%_6.59%_12.97%_87.15%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:96">
        <DesignBox style={designStyle("flex-none h-[hypot(-0.111578cqw,95.819cqh)] rotate-[0.4deg] w-[hypot(99.8884cqw,4.18096cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle Cervantes</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[11.34%_39.44%_86.77%_53.74%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:97">
        <DesignBox style={designStyle("flex-none h-[hypot(-1.9384cqw,52.6138cqh)] rotate-[7.6deg] w-[hypot(98.0616cqw,47.3862cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de la Palma</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[14.65%_36.31%_82.94%_52.9%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:98">
        <DesignBox style={designStyle("flex-none h-[hypot(-1.22598cqw,41.0786cqh)] rotate-[7.6deg] w-[hypot(98.774cqw,58.9214cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de San Vicente Ferrer</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[1.85%_40.75%_95.03%_50.36%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:99">
        <DesignBox style={designStyle("flex-none h-[hypot(-2.70047cqw,31.1852cqh)] rotate-[13.9deg] w-[hypot(97.2995cqw,68.8148cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle del Divino Pastor</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[5.39%_70.04%_88.52%_27.09%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:100">
        <DesignBox style={designStyle("flex-none h-[hypot(32.944cqw,5.21345cqh)] rotate-[-71.5deg] w-[hypot(67.056cqw,-94.7866cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle del Limón</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[1.81%_59.5%_96.67%_32.62%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:101">
        <DesignBox style={designStyle("flex-none h-[hypot(0.840785cqw,65.777cqh)] rotate-[-3.8deg] w-[hypot(99.1592cqw,-34.223cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de Montserrat</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[9.37%_55.93%_84.8%_40.79%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:102">
        <DesignBox style={designStyle("flex-none h-[hypot(27.9905cqw,6.84584cqh)] rotate-[-66.5deg] w-[hypot(72.0095cqw,-93.1542cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle del Norte</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[29.32%_48.63%_64.8%_47.31%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:103">
        <DesignBox style={designStyle("flex-none h-[hypot(21.1607cqw,8.70741cqh)] rotate-[-59.2deg] w-[hypot(78.8393cqw,-91.2926cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de Pizarro</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[17.92%_53.11%_76.22%_45.76%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:104">
        <DesignBox style={designStyle("flex-none h-[hypot(-89.1114cqw,0.357807cqh)] rotate-[88.8deg] w-[hypot(10.8886cqw,99.6422cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de Pozas</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[37.39%_89.61%_58.51%_5.39%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:105">
        <DesignBox style={designStyle("flex-none h-[hypot(-12.0116cqw,19.495cqh)] rotate-[36.9deg] w-[hypot(87.9884cqw,80.505cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle Cadarso</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[3.05%_70.63%_88.38%_24.41%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:106">
        <DesignBox style={designStyle("flex-none h-[hypot(18.0226cqw,5.22493cqh)] rotate-[-63.4deg] w-[hypot(81.9774cqw,-94.7751cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle del Conde Duque</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[4.36%_66.07%_88.99%_32.34%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:107">
        <DesignBox style={designStyle("flex-none h-[hypot(-62.534cqw,1.36354cqh)] rotate-[84.8deg] w-[hypot(37.466cqw,98.6365cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de Amaniel</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[39.42%_74.95%_55.1%_21.76%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:108">
        <DesignBox style={designStyle("flex-none h-[hypot(-27.4783cqw,7.80541cqh)] rotate-[64.7deg] w-[hypot(72.5217cqw,92.1946cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle del Reloj</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[11.29%_91.85%_77.36%_-0.38%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:109">
        <DesignBox style={designStyle("flex-none h-[hypot(-9.53646cqw,5.12626cqh)] rotate-[54.4deg] w-[hypot(90.4635cqw,94.8737cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de Juan Álvarez Mendizábal</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[15.9%_17.82%_79.34%_75.08%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:110">
        <DesignBox style={designStyle("flex-none h-[hypot(7.16146cqw,18.0699cqh)] rotate-[-30.6deg] w-[hypot(92.8385cqw,-81.9301cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de San Mateo</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[-3.01%_45.27%_95.28%_52.57%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:111">
        <DesignBox style={designStyle("flex-none h-[hypot(45.7276cqw,1.97927cqh)] rotate-[-81.2deg] w-[hypot(54.2724cqw,-98.0207cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de Monteleón</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[8.73%_31.93%_89.48%_61.58%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:112">
        <DesignBox style={designStyle("flex-none h-[hypot(-1.90418cqw,55.5791cqh)] rotate-[7.1deg] w-[hypot(98.0958cqw,44.4209cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de Velarde</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[1.43%_25.29%_91.49%_71.73%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:113">
        <DesignBox style={designStyle("flex-none h-[hypot(-32.1375cqw,4.03868cqh)] rotate-[73.4deg] w-[hypot(67.8625cqw,95.9613cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de Churruca</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[5.55%_21.57%_92.88%_71.37%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:114">
        <DesignBox style={designStyle("flex-none h-[hypot(1.16087cqw,63.4717cqh)] rotate-[-4.7deg] w-[hypot(98.8391cqw,-36.5283cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de Apodaca</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[1.84%_21.86%_92.6%_75.62%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:115">
        <DesignBox style={designStyle("flex-none h-[hypot(-38.0348cqw,5.11047cqh)] rotate-[73.5deg] w-[hypot(61.9652cqw,94.8895cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de Larra</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[34.53%_33.91%_59.48%_63.91%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:116">
        <DesignBox style={designStyle("flex-none h-[hypot(44.9381cqw,3.38175cqh)] rotate-[-78.3deg] w-[hypot(55.0619cqw,-96.6183cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle del Barco</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[9.28%_-0.66%_83.38%_95.12%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:117">
        <DesignBox style={designStyle("flex-none h-[hypot(14.8032cqw,7.7966cqh)] rotate-[-55.1deg] w-[hypot(85.1968cqw,-92.2034cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de Campoamor</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[39.68%_13.92%_56.22%_78.25%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:118">
        <DesignBox style={designStyle("flex-none h-[hypot(-5.03529cqw,22.3988cqh)] rotate-[23.2deg] w-[hypot(94.9647cqw,77.6012cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de San Marcos</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[24.82%_35.16%_70.92%_57.69%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:119">
        <DesignBox style={designStyle("flex-none h-[hypot(-6.28453cqw,20.9551cqh)] rotate-[26.7deg] w-[hypot(93.7155cqw,79.0449cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de El Escorial</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[20.48%_38.96%_72.56%_53.4%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:120">
        <DesignBox style={designStyle("flex-none h-[hypot(8.71421cqw,10.7346cqh)] rotate-[-41.7deg] w-[hypot(91.2858cqw,-89.2654cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de Jesús del Valle</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[24.08%_38.99%_69.43%_55.85%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:121">
        <DesignBox style={designStyle("flex-none h-[hypot(15.5609cqw,9.16554cqh)] rotate-[-53.5deg] w-[hypot(84.4391cqw,-90.8345cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de la Madera</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[31.78%_14.05%_62.38%_82.21%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:122">
        <DesignBox style={designStyle("-rotate-62 flex-none h-[hypot(23.6152cqw,8.03788cqh)] w-[hypot(76.3848cqw,-91.9621cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de Pelayo</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[27.75%_0.59%_70.6%_91.85%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:123">
        <DesignBox style={designStyle("flex-none h-[hypot(-1.15306cqw,60.3805cqh)] rotate-5 w-[hypot(98.8469cqw,39.6195cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de San Lucas</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[66.22%_97.88%_26.56%_0.51%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:124">
        <DesignBox style={designStyle("flex-none h-[hypot(61.9425cqw,1.1821cqh)] rotate-[-85.1deg] w-[hypot(38.0575cqw,-98.8179cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Paseo de Felipe III</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[51.93%_96.67%_40.92%_1.74%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:125">
        <DesignBox style={designStyle("flex-none h-[hypot(62.7036cqw,1.1716cqh)] rotate-[-85.2deg] w-[hypot(37.2964cqw,-98.8284cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Paseo de Felipe V</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[59.13%_43.44%_34.93%_52.86%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:126">
        <DesignBox style={designStyle("flex-none h-[hypot(-24.0637cqw,7.66241cqh)] rotate-[62.9deg] w-[hypot(75.9363cqw,92.3376cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle Preciados</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[65.3%_55.23%_31.67%_38.63%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:127">
        <DesignBox style={designStyle("flex-none h-[hypot(-5.51615cqw,31.0546cqh)] rotate-[19.8deg] w-[hypot(94.4838cqw,68.9454cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle del Arenal</DesignText>
        </DesignBox>
      </DesignBox>
      <DesignBox style={{
      ...designStyle("absolute flex inset-[65.24%_22.65%_31.76%_71.54%] items-center justify-center"),
      ...{
        containerType: "size"
      }
    }} data-node-id="3:128">
        <DesignBox style={designStyle("flex-none h-[hypot(6.11383cqw,31.0957cqh)] rotate-[-20.8deg] w-[hypot(93.8862cqw,-68.9043cqh)]")}>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[10px] text-center whitespace-nowrap")}>Calle de Alcalá</DesignText>
        </DesignBox>
      </DesignBox>
    </DesignBox>;
}
type ArcarBoton27Props = {
  className?: string;
  texto1?: string;
};
function ArcarBoton27({
  className,
  texto1 = "Compartir ubicación"
}: ArcarBoton27Props) {
  return <DesignBox style={designStyle(className || "bg-[var(--color-bg-selected,#e8f2ff)] content-stretch flex gap-[var(--space-8,8px)] h-[52px] items-center justify-center overflow-clip relative rounded-[var(--radius-14,14px)] w-[353px]")} data-node-id="115:2815" data-name="Arcar/Botón/27">
      <DesignBox style={designStyle("relative shrink-0 size-[18px]")} data-node-id="115:2812" data-name="icon/share">
        <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgIconShare} />
      </DesignBox>
      <DesignText style={designStyle("[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[17px] text-[color:var(--color-action-primary,#0a3d91)] whitespace-nowrap")} data-node-id="115:2813">
        {texto1}
      </DesignText>
    </DesignBox>;
}
type ArcarBoton16Props = {
  className?: string;
  texto1?: string;
};
function ArcarBoton16({
  className,
  texto1 = "Buscar plazas cercanas"
}: ArcarBoton16Props) {
  return <DesignBox style={designStyle(className || "bg-[var(--color-action-primary,#0a3d91)] content-stretch flex gap-[var(--space-8,8px)] h-[52px] items-center justify-center overflow-clip relative rounded-[var(--radius-14,14px)] w-[353px]")} data-node-id="115:2570" data-name="Arcar/Botón/16">
      <DesignText style={designStyle("[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[17px] text-[color:var(--color-text-inverse,white)] whitespace-nowrap")} data-node-id="115:2569">
        {texto1}
      </DesignText>
    </DesignBox>;
}
export default function D3CompartirDesplegable() {
  return <DesignBox style={designStyle("bg-[var(--color-bg-surface,white)] relative size-full")} data-node-id="68:2772" data-name="D3 · Compartir (desplegable)">
      <DesignBox style={designStyle("absolute bg-[#f2f1ee] h-[330px] left-0 overflow-clip top-0 w-[393px]")} data-node-id="68:2773" data-name="mapa">
        <DesignBox style={designStyle("absolute left-[-1105.9px] overflow-clip size-[2640px] top-[-1155px]")} data-node-id="68:2774" data-name="Mapa/Madrid Centro (OSM)">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgMapaMadridCentroOsm1} />
          <DesignBox style={designStyle("absolute inset-[-3.52%_-3.11%_-25.66%_-4.08%]")} data-node-id="I68:2774;2:4" data-name="Vector">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgVector13} />
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-0.13%_0.13%_0.57%_2.11%]")} data-node-id="I68:2774;2:5" data-name="Vector">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgVector14} />
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[1.21%_-6.93%_1.55%_4.13%]")} data-node-id="I68:2774;2:6" data-name="Vector">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgVector15} />
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-3.46%_-2.66%_-2.36%_-5.12%]")} data-node-id="I68:2774;2:7" data-name="Vector">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgVector16} />
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-6.3%_-8.54%_-2.29%_-16.96%]")} data-node-id="I68:2774;2:8" data-name="Vector">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgVector17} />
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-1.28%_0.07%_-1.99%_-15.03%]")} data-node-id="I68:2774;2:9" data-name="Vector">
            <DesignBox style={designStyle("absolute inset-[-0.24%_-0.22%]")}>
              <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector18} />
            </DesignBox>
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-21.58%_-14.42%_-19.67%_-14.6%]")} data-node-id="I68:2774;2:10" data-name="Vector">
            <DesignBox style={designStyle("absolute inset-[-0.25%_-0.27%]")}>
              <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector19} />
            </DesignBox>
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-4.08%_-7.13%_-5.37%_-2.28%]")} data-node-id="I68:2774;2:11" data-name="Vector">
            <DesignBox style={designStyle("absolute inset-[-0.46%]")}>
              <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector20} />
            </DesignBox>
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-3.13%_-2.14%_48.56%_-16.38%]")} data-node-id="I68:2774;2:12" data-name="Vector">
            <DesignBox style={designStyle("absolute inset-[-1.11%_-0.51%]")}>
              <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector21} />
            </DesignBox>
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-1.28%_0.07%_-1.99%_-15.03%]")} data-node-id="I68:2774;2:13" data-name="Vector">
            <DesignBox style={designStyle("absolute inset-[-0.18%_-0.16%]")}>
              <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector22} />
            </DesignBox>
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-21.58%_-14.42%_-19.67%_-14.6%]")} data-node-id="I68:2774;2:14" data-name="Vector">
            <DesignBox style={designStyle("absolute inset-[-0.21%_-0.23%]")}>
              <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector23} />
            </DesignBox>
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-4.08%_-7.13%_-5.37%_-2.28%]")} data-node-id="I68:2774;2:15" data-name="Vector">
            <DesignBox style={designStyle("absolute inset-[-0.4%]")}>
              <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector24} />
            </DesignBox>
          </DesignBox>
          <DesignBox style={designStyle("absolute inset-[-3.13%_-2.14%_48.56%_-16.38%]")} data-node-id="I68:2774;2:16" data-name="Vector">
            <DesignBox style={designStyle("absolute inset-[-0.95%_-0.44%]")}>
              <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgVector25} />
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[11.94%_79.16%_79.12%_15.15%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:17">
            <DesignBox style={designStyle("flex-none h-[hypot(-18.6387cqw,6.57597cqh)] rotate-61 w-[hypot(81.3613cqw,93.424cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative text-[#6b6b70] text-[26.4px] text-center whitespace-nowrap")}>Calle de la Princesa</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[57.46%_83.77%_36.07%_14.57%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:18">
            <DesignBox style={designStyle("-rotate-85 flex-none h-[hypot(66.2318cqw,1.47908cqh)] w-[hypot(33.7682cqw,-98.5209cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[24.2px] text-center whitespace-nowrap")}>Calle de Bailén</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[88.56%_88.21%_10.33%_4.55%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:19">
            <DesignBox style={designStyle("flex-none h-[hypot(-0.0264928cqw,98.8636cqh)] rotate-[0.1deg] w-[hypot(99.9735cqw,1.13645cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[24.2px] text-center whitespace-nowrap")}>Calle de Segovia</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[53.22%_15.54%_44.45%_80.6%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:20">
            <DesignBox style={designStyle("flex-none h-[hypot(-10.0095cqw,44.049cqh)] rotate-[20.6deg] w-[hypot(89.9905cqw,55.951cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[24.2px] text-center whitespace-nowrap")}>Gran Vía</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[91.39%_23.5%_4.43%_69.97%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:21">
            <DesignBox style={designStyle("flex-none h-[hypot(-7.92112cqw,23.1794cqh)] rotate-[28.1deg] w-[hypot(92.0789cqw,76.8206cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[24.2px] text-center whitespace-nowrap")}>Calle de Atocha</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[35.07%_19.55%_57.43%_75.56%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:22">
            <DesignBox style={designStyle("flex-none h-[hypot(19.5447cqw,7.21498cqh)] rotate-[-60.5deg] w-[hypot(80.4553cqw,-92.785cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[24.2px] text-center whitespace-nowrap")}>Calle de Hortaleza</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[7.88%_18.61%_88.17%_74.53%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:23">
            <DesignBox style={designStyle("flex-none h-[hypot(6.7201cqw,25.2297cqh)] rotate-[-24.8deg] w-[hypot(93.2799cqw,-74.7703cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[24.2px] text-center whitespace-nowrap")}>Calle de Barceló</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[72.98%_48.74%_25.26%_46.5%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:24">
            <DesignBox style={designStyle("flex-none h-[hypot(3.43326cqw,57.5427cqh)] rotate-[-9.2deg] w-[hypot(96.5667cqw,-42.4573cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle Mayor</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[47.94%_67.63%_47.35%_27.1%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:25">
            <DesignBox style={designStyle("flex-none h-[hypot(12.597cqw,16.4983cqh)] rotate-[-40.5deg] w-[hypot(87.403cqw,-83.5017cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de la Bola</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[84.66%_15.74%_9.72%_81.59%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:26">
            <DesignBox style={designStyle("flex-none h-[hypot(36.5291cqw,5.53719cqh)] rotate-[-72.3deg] w-[hypot(63.4709cqw,-94.4628cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle del León</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[57.56%_22.44%_41.26%_69.4%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:27">
            <DesignBox style={designStyle("flex-none h-[hypot(-0.240549cqw,86.738cqh)] rotate-[1.1deg] w-[hypot(99.7595cqw,13.262cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de los Jardines</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[40.57%_31.19%_52.53%_66.12%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:28">
            <DesignBox style={designStyle("flex-none h-[hypot(36.9174cqw,3.66305cqh)] rotate-[-75.7deg] w-[hypot(63.0826cqw,-96.337cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de Valverde</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[28.74%_1.45%_64.18%_97.21%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:29">
            <DesignBox style={designStyle("flex-none h-[hypot(76.1718cqw,0.654857cqh)] rotate-[-87.4deg] w-[hypot(23.8282cqw,-99.3451cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle del Barquillo</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[48.94%_17.24%_47.77%_76.31%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:30">
            <DesignBox style={designStyle("flex-none h-[hypot(-5.68331cqw,29.0246cqh)] rotate-21 w-[hypot(94.3167cqw,70.9754cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de la Reina</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[90.17%_36.27%_2.74%_60.56%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:31">
            <DesignBox style={designStyle("-rotate-72 flex-none h-[hypot(30.6522cqw,4.45836cqh)] w-[hypot(69.3478cqw,-95.5416cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de Relatores</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[70.82%_6.28%_27.7%_87.52%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:32">
            <DesignBox style={designStyle("flex-none h-[hypot(1.23766cqw,68.9112cqh)] rotate-[-4.3deg] w-[hypot(98.7623cqw,-31.0888cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de Zorrilla</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[97.42%_4.4%_0.57%_89.08%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:33">
            <DesignBox style={designStyle("flex-none h-[hypot(2.42675cqw,50.3531cqh)] rotate-[-8.9deg] w-[hypot(97.5732cqw,-49.6469cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de Moratín</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[73.86%_23.16%_19.26%_75.3%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:34">
            <DesignBox style={designStyle("flex-none h-[hypot(-66.6103cqw,1.11528cqh)] rotate-[85.7deg] w-[hypot(33.3897cqw,98.8847cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle del Príncipe</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[80.01%_9.89%_16.71%_84.2%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:35">
            <DesignBox style={designStyle("-rotate-23 flex-none h-[hypot(6.76311cqw,28.7029cqh)] w-[hypot(93.2369cqw,-71.2971cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle del Prado</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[41.44%_9.91%_50.87%_88.77%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:36">
            <DesignBox style={designStyle("flex-none h-[hypot(77.6754cqw,0.51086cqh)] rotate-[-87.8deg] w-[hypot(22.3246cqw,-99.4891cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de la Libertad</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[81.21%_7.67%_10.6%_90.86%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:37">
            <DesignBox style={designStyle("flex-none h-[hypot(69.1946cqw,0.697214cqh)] rotate-[-86.8deg] w-[hypot(30.8054cqw,-99.3028cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de San Agustín</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[85.99%_6.59%_12.95%_87.15%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:38">
            <DesignBox style={designStyle("flex-none h-[hypot(-0.114111cqw,95.9081cqh)] rotate-[0.4deg] w-[hypot(99.8859cqw,4.09185cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle Cervantes</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[11.34%_39.44%_86.75%_53.74%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:39">
            <DesignBox style={designStyle("flex-none h-[hypot(-1.98377cqw,53.2017cqh)] rotate-[7.6deg] w-[hypot(98.0162cqw,46.7983cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de la Palma</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[14.65%_36.34%_82.92%_52.9%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:40">
            <DesignBox style={designStyle("flex-none h-[hypot(-1.25699cqw,41.6922cqh)] rotate-[7.6deg] w-[hypot(98.743cqw,58.3078cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de San Vicente Ferrer</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[1.85%_40.8%_95.02%_50.35%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:41">
            <DesignBox style={designStyle("flex-none h-[hypot(-2.77621cqw,31.7987cqh)] rotate-[13.9deg] w-[hypot(97.2238cqw,68.2013cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle del Divino Pastor</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[5.41%_70.02%_88.55%_27.1%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:42">
            <DesignBox style={designStyle("flex-none h-[hypot(33.6656cqw,5.37633cqh)] rotate-[-71.5deg] w-[hypot(66.3344cqw,-94.6237cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle del Limón</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[1.81%_59.53%_96.65%_32.66%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:43">
            <DesignBox style={designStyle("flex-none h-[hypot(0.867213cqw,66.4761cqh)] rotate-[-3.8deg] w-[hypot(99.1328cqw,-33.5239cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de Montserrat</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[9.38%_55.92%_84.79%_40.79%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:44">
            <DesignBox style={designStyle("flex-none h-[hypot(28.4718cqw,6.99889cqh)] rotate-[-66.5deg] w-[hypot(71.5282cqw,-93.0011cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle del Norte</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[29.35%_48.63%_64.79%_47.31%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:45">
            <DesignBox style={designStyle("flex-none h-[hypot(21.6409cqw,8.93707cqh)] rotate-[-59.2deg] w-[hypot(78.3591cqw,-91.0629cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de Pizarro</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[17.92%_53.11%_76.22%_45.74%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:46">
            <DesignBox style={designStyle("flex-none h-[hypot(-89.3275cqw,0.365909cqh)] rotate-[88.8deg] w-[hypot(10.6725cqw,99.6341cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de Pozas</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[37.37%_89.61%_58.49%_5.35%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:47">
            <DesignBox style={designStyle("flex-none h-[hypot(-12.1922cqw,19.7629cqh)] rotate-[36.9deg] w-[hypot(87.8078cqw,80.2371cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle Cadarso</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[3.11%_70.64%_88.37%_24.41%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:48">
            <DesignBox style={designStyle("flex-none h-[hypot(18.4702cqw,5.37554cqh)] rotate-[-63.4deg] w-[hypot(81.5298cqw,-94.6245cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle del Conde Duque</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[4.36%_66.07%_89.02%_32.31%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:49">
            <DesignBox style={designStyle("flex-none h-[hypot(-63.1664cqw,1.40045cqh)] rotate-[84.8deg] w-[hypot(36.8336cqw,98.5995cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de Amaniel</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[39.42%_74.96%_55.11%_21.74%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:50">
            <DesignBox style={designStyle("flex-none h-[hypot(-27.9832cqw,7.98862cqh)] rotate-[64.7deg] w-[hypot(72.0168cqw,92.0114cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle del Reloj</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[11.26%_91.87%_77.37%_-0.42%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:51">
            <DesignBox style={designStyle("flex-none h-[hypot(-9.72709cqw,5.23383cqh)] rotate-[54.4deg] w-[hypot(90.2729cqw,94.7662cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de Juan Álvarez Mendizábal</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[15.91%_17.82%_79.32%_75.08%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:52">
            <DesignBox style={designStyle("flex-none h-[hypot(7.32574cqw,18.4348cqh)] rotate-[-30.6deg] w-[hypot(92.6743cqw,-81.5652cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de San Mateo</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[-2.99%_45.25%_95.31%_52.57%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:53">
            <DesignBox style={designStyle("flex-none h-[hypot(46.4585cqw,2.03715cqh)] rotate-[-81.2deg] w-[hypot(53.5415cqw,-97.9628cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de Monteleón</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[8.73%_31.94%_89.46%_61.58%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:54">
            <DesignBox style={designStyle("flex-none h-[hypot(-1.95113cqw,56.1914cqh)] rotate-[7.1deg] w-[hypot(98.0489cqw,43.8086cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de Velarde</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[1.43%_25.29%_91.49%_71.71%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:55">
            <DesignBox style={designStyle("flex-none h-[hypot(-32.6295cqw,4.12668cqh)] rotate-[73.4deg] w-[hypot(67.3705cqw,95.8733cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de Churruca</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[5.55%_21.6%_92.86%_71.41%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:56">
            <DesignBox style={designStyle("flex-none h-[hypot(1.19847cqw,64.2164cqh)] rotate-[-4.7deg] w-[hypot(98.8015cqw,-35.7836cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de Apodaca</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[1.84%_21.86%_92.6%_75.6%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:57">
            <DesignBox style={designStyle("flex-none h-[hypot(-38.5985cqw,5.22737cqh)] rotate-[73.5deg] w-[hypot(61.4015cqw,94.7726cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de Larra</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[34.53%_33.89%_59.47%_63.91%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:58">
            <DesignBox style={designStyle("flex-none h-[hypot(45.5266cqw,3.46023cqh)] rotate-[-78.3deg] w-[hypot(54.4734cqw,-96.5398cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle del Barco</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[9.31%_-0.66%_83.34%_95.1%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:59">
            <DesignBox style={designStyle("flex-none h-[hypot(15.0772cqw,7.95297cqh)] rotate-[-55.1deg] w-[hypot(84.9228cqw,-92.047cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de Campoamor</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[39.68%_13.94%_56.21%_78.24%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:60">
            <DesignBox style={designStyle("flex-none h-[hypot(-5.153cqw,22.8249cqh)] rotate-[23.2deg] w-[hypot(94.847cqw,77.1751cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de San Marcos</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[24.84%_35.16%_70.9%_57.72%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:61">
            <DesignBox style={designStyle("flex-none h-[hypot(-6.44867cqw,21.4149cqh)] rotate-[26.7deg] w-[hypot(93.5513cqw,78.5851cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de El Escorial</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[20.49%_38.96%_72.57%_53.43%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:62">
            <DesignBox style={designStyle("flex-none h-[hypot(8.94093cqw,11.0075cqh)] rotate-[-41.7deg] w-[hypot(91.0591cqw,-88.9925cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de Jesús del Valle</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[24.1%_38.98%_69.38%_55.83%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:63">
            <DesignBox style={designStyle("flex-none h-[hypot(15.8309cqw,9.33688cqh)] rotate-[-53.5deg] w-[hypot(84.1691cqw,-90.6631cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de la Madera</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[31.8%_14.04%_62.37%_82.21%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:64">
            <DesignBox style={designStyle("-rotate-62 flex-none h-[hypot(24.0913cqw,8.23381cqh)] w-[hypot(75.9087cqw,-91.7662cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de Pelayo</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[27.75%_0.59%_70.58%_91.85%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:65">
            <DesignBox style={designStyle("flex-none h-[hypot(-1.17896cqw,60.9168cqh)] rotate-5 w-[hypot(98.821cqw,39.0832cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de San Lucas</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[66.26%_97.86%_26.56%_0.51%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:66">
            <DesignBox style={designStyle("flex-none h-[hypot(62.6199cqw,1.21626cqh)] rotate-[-85.1deg] w-[hypot(37.3801cqw,-98.7837cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Paseo de Felipe III</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[51.97%_96.65%_40.92%_1.74%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:67">
            <DesignBox style={designStyle("flex-none h-[hypot(63.3522cqw,1.20427cqh)] rotate-[-85.2deg] w-[hypot(36.6478cqw,-98.7957cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Paseo de Felipe V</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[59.16%_43.45%_34.95%_52.86%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:68">
            <DesignBox style={designStyle("flex-none h-[hypot(-24.6828cqw,7.90348cqh)] rotate-[62.9deg] w-[hypot(75.3172cqw,92.0965cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle Preciados</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[65.3%_55.25%_31.65%_38.63%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:69">
            <DesignBox style={designStyle("flex-none h-[hypot(-5.66071cqw,31.6442cqh)] rotate-[19.8deg] w-[hypot(94.3393cqw,68.3558cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle del Arenal</DesignText>
            </DesignBox>
          </DesignBox>
          <DesignBox style={{
          ...designStyle("absolute flex inset-[65.24%_22.64%_31.75%_71.58%] items-center justify-center"),
          ...{
            containerType: "size"
          }
        }} data-node-id="I68:2774;2:70">
            <DesignBox style={designStyle("flex-none h-[hypot(6.28235cqw,31.7202cqh)] rotate-[-20.8deg] w-[hypot(93.7176cqw,-68.2798cqh)]")}>
              <DesignText style={designStyle("[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[#6b6b70] text-[22px] text-center whitespace-nowrap")}>Calle de Alcalá</DesignText>
            </DesignBox>
          </DesignBox>
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[137.5px] size-[30px] top-[123.6px]")} data-node-id="68:2775" data-name="plaza libre">
          <DesignBox style={designStyle("absolute inset-[-13.33%_-20%_-26.67%_-20%]")}>
            <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgPlazaLibre} />
          </DesignBox>
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[144.5px] size-[16px] top-[130.6px]")} data-node-id="68:2776" data-name="car">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgCar} />
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[221.1px] size-[30px] top-[132.4px]")} data-node-id="68:2777" data-name="plaza libre">
          <DesignBox style={designStyle("absolute inset-[-13.33%_-20%_-26.67%_-20%]")}>
            <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgPlazaLibre} />
          </DesignBox>
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[228.1px] size-[16px] top-[139.4px]")} data-node-id="68:2778" data-name="car">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgCar} />
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[111.1px] size-[30px] top-[176.4px]")} data-node-id="68:2779" data-name="plaza libre">
          <DesignBox style={designStyle("absolute inset-[-13.33%_-20%_-26.67%_-20%]")}>
            <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgPlazaLibre} />
          </DesignBox>
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[118.1px] size-[16px] top-[183.4px]")} data-node-id="68:2780" data-name="car">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgCar} />
        </DesignBox>
        <DesignBox style={designStyle("absolute left-[204.1px] size-[20px] top-[203.4px]")} data-node-id="68:2781" data-name="plaza ocupada">
          <DesignBox style={designStyle("absolute inset-[-15%_-20%_-25%_-20%]")}>
            <DesignImage alt="" style={designStyle("block max-w-none size-full")} src={imgPlazaOcupada} />
          </DesignBox>
        </DesignBox>
        <DesignBox style={designStyle("absolute bg-[var(--color-status-warning,#ff9500)] border-3 border-[var(--color-bg-surface,white)] border-solid drop-shadow-[0px_3px_4px_rgba(0,0,0,0.3)] left-[167.9px] rounded-[22px] size-[44px] top-[147.4px]")} data-node-id="68:2782" data-name="lugar">
          <DesignBox style={designStyle("absolute left-[8px] size-[22px] top-[8px]")} data-node-id="68:2783" data-name="briefcase">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgBriefcase} />
          </DesignBox>
        </DesignBox>
      </DesignBox>
      <DesignBox style={designStyle("absolute bg-[rgba(255,255,255,0.96)] block cursor-pointer drop-shadow-[0px_2px_5px_rgba(0,0,0,0.15)] left-[16px] rounded-[var(--radius-20,20px)] size-[40px] top-[56px]")} data-node-id="68:2784" data-name="back">
        <DesignBox style={designStyle("absolute left-[10px] size-[20px] top-[10px]")} data-node-id="68:2785" data-name="chev-left">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgChevLeft} />
        </DesignBox>
      </DesignBox>
      <DesignBox style={designStyle("absolute bg-[rgba(255,255,255,0.96)] drop-shadow-[0px_2px_5px_rgba(0,0,0,0.15)] left-[calc(75%-5.75px)] rounded-[var(--radius-20,20px)] size-[40px] top-[56px]")} data-node-id="68:2786" data-name="btn: compartir">
        <DesignBox style={designStyle("absolute left-[10px] size-[20px] top-[10px]")} data-node-id="68:2787" data-name="share">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgShare} />
        </DesignBox>
      </DesignBox>
      <DesignBox style={designStyle("absolute bg-[rgba(255,255,255,0.96)] drop-shadow-[0px_2px_5px_rgba(0,0,0,0.15)] left-[calc(75%+42.25px)] rounded-[var(--radius-20,20px)] size-[40px] top-[56px]")} data-node-id="68:2788" data-name="btn: favorito">
        <DesignBox style={designStyle("absolute left-[10px] size-[20px] top-[10px]")} data-node-id="68:2789" data-name="heart">
          <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgHeart} />
        </DesignBox>
      </DesignBox>
      <DesignBox style={designStyle("absolute bg-[var(--color-bg-surface,white)] drop-shadow-[0px_-4px_12px_rgba(0,0,0,0.14)] h-[562px] left-0 rounded-tl-[24px] rounded-tr-[24px] top-[290px] w-[393px]")} data-node-id="68:2790" data-name="hoja inferior">
        <DesignBox style={designStyle("absolute bg-[var(--color-border-default,#e5e5ea)] h-[5px] left-[178.5px] rounded-[3px] top-[8px] w-[36px]")} data-node-id="68:2791" data-name="grabber" />
        <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Bold'] font-bold leading-[normal] left-[20px] not-italic text-[28px] text-[color:var(--color-text-primary,#1c1c1e)] top-[28px] tracking-[-0.42px] whitespace-nowrap")} data-node-id="68:2792">
          Trabajo
        </DesignText>
        <DesignBox style={designStyle("absolute h-[36px] left-[333px] top-[28px] w-[40px]")} data-node-id="68:2793" data-name="btn: editar">
          <DesignBox style={designStyle("absolute left-[10px] size-[20px] top-[8px]")} data-node-id="68:2794" data-name="pencil">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgPencil} />
          </DesignBox>
        </DesignBox>
        <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[20px] not-italic text-[15px] text-[color:var(--color-text-secondary,#6e6e73)] top-[66px] whitespace-nowrap")} data-node-id="68:2795">
          Calle Gran Vía, 32 · Madrid
        </DesignText>
        <DesignBox style={designStyle("absolute bg-[var(--color-status-available-bg,#e3f7e8)] content-stretch flex gap-[6px] h-[30px] items-center left-[20px] overflow-clip px-[var(--space-12,12px)] rounded-[15px] top-[98px]")} data-node-id="68:2796" data-name="chip: 8 libres en calle">
          <DesignBox style={designStyle("relative shrink-0 size-[8px]")} data-node-id="68:2797" data-name="Ellipse">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgEllipse} />
          </DesignBox>
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--color-status-available-text,#1b6e32)] whitespace-nowrap")} data-node-id="68:2798">
            8 libres en calle
          </DesignText>
        </DesignBox>
        <DesignBox style={designStyle("absolute bg-[#e6ecf7] content-stretch flex h-[30px] items-center left-[172px] overflow-clip px-[var(--space-12,12px)] rounded-[15px] top-[98px]")} data-node-id="68:2799" data-name="chip: 2 parkings">
          <DesignText style={designStyle("[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--color-action-primary,#0a3d91)] whitespace-nowrap")} data-node-id="68:2800">
            2 parkings
          </DesignText>
        </DesignBox>
        <DesignBox style={designStyle("absolute bg-[var(--color-bg-canvas,#f2f2f7)] h-[156px] left-[20px] rounded-[var(--radius-16,16px)] top-[146px] w-[353px]")} data-node-id="68:2801" data-name="nota">
          <DesignBox style={designStyle("absolute left-[16px] size-[20px] top-[16px]")} data-node-id="68:2802" data-name="note">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgNote} />
          </DesignBox>
          <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[normal] left-[46px] not-italic text-[17px] text-[color:var(--color-text-primary,#1c1c1e)] top-[15px] whitespace-nowrap")} data-node-id="68:2803">
            Nota personal
          </DesignText>
          <DesignBox style={designStyle("absolute left-[321px] size-[16px] top-[18px]")} data-node-id="68:2804" data-name="chev-up">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgChevUp} />
          </DesignBox>
          <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[21px] left-[16px] not-italic text-[15px] text-[color:var(--color-text-primary,#1c1c1e)] top-[52px] w-[321px]")} data-node-id="68:2805">
            Aparcar en la 2ª planta, cerca del ascensor. Entrada por C/ Montera.
          </DesignText>
          <DesignBox style={designStyle("absolute content-stretch flex gap-[var(--space-8,8px)] h-[32px] items-center justify-end left-[213px] overflow-clip top-[112px] w-[124px]")} data-node-id="68:2806" data-name="btn: Guardar nota">
            <DesignText style={designStyle("[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--color-action-primary,#0a3d91)] whitespace-nowrap")} data-node-id="68:2807">
              Guardar nota
            </DesignText>
          </DesignBox>
        </DesignBox>
        <ArcarBoton16 className="absolute bg-[var(--color-action-primary,#0a3d91)] content-stretch flex gap-[var(--space-8,8px)] h-[52px] items-center justify-center left-[20px] overflow-clip rounded-[var(--radius-14,14px)] top-[410px] w-[353px]" texto1="Ver plazas cercanas" />
        <ArcarBoton27 className="absolute bg-[var(--color-bg-selected,#e8f2ff)] content-stretch flex gap-[var(--space-8,8px)] h-[52px] items-center justify-center left-[20px] overflow-clip rounded-[var(--radius-14,14px)] top-[470px] w-[353px]" />
      </DesignBox>
      <DesignBox style={designStyle("absolute bg-[rgba(0,0,0,0.4)] block cursor-pointer h-[852px] left-0 top-0 w-[393px]")} data-node-id="68:2813" data-name="fondo atenuado" />
      <DesignBox style={designStyle("absolute bg-[var(--color-bg-surface,white)] drop-shadow-[0px_-4px_12px_rgba(0,0,0,0.14)] h-[452px] left-0 rounded-tl-[20px] rounded-tr-[20px] top-[400px] w-[393px]")} data-node-id="68:2814" data-name="hoja inferior">
        <DesignBox style={designStyle("absolute bg-[var(--color-border-default,#e5e5ea)] h-[5px] left-[178.5px] rounded-[3px] top-[8px] w-[36px]")} data-node-id="68:2815" data-name="grabber" />
        <DesignBox style={designStyle("absolute bg-[#f2f1ee] left-[20px] overflow-clip rounded-[var(--radius-10,10px)] size-[48px] top-[26px]")} data-node-id="68:2816" data-name="mapa">
          <MapaMadridCentroOsm className="absolute left-[-565px] overflow-clip size-[1200px] top-[-578px]" />
          <DesignBox style={designStyle("absolute bg-[var(--color-status-warning,#ff9500)] border-[1.65px] border-[var(--color-bg-surface,white)] border-solid drop-shadow-[0px_1.65px_2.2px_rgba(0,0,0,0.3)] left-[2px] rounded-[12.1px] size-[24.2px] top-[2px]")} data-node-id="68:2818" data-name="lugar">
            <DesignBox style={designStyle("absolute left-[4.4px] size-[12.1px] top-[4.4px]")} data-node-id="68:2819" data-name="briefcase">
              <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgBriefcase1} />
            </DesignBox>
          </DesignBox>
        </DesignBox>
        <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[normal] left-[80px] not-italic text-[17px] text-[color:var(--color-text-primary,#1c1c1e)] top-[28px] whitespace-nowrap")} data-node-id="68:2820">
          Trabajo
        </DesignText>
        <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[80px] not-italic text-[13px] text-[color:var(--color-text-secondary,#6e6e73)] top-[52px] whitespace-nowrap")} data-node-id="68:2821">
          Calle Gran Vía, 32 · Madrid
        </DesignText>
        <DesignBox style={designStyle("absolute bg-[#eeeef0] block cursor-pointer left-[337px] rounded-[15px] size-[30px] top-[30px]")} data-node-id="68:2822" data-name="btn: cerrar">
          <DesignBox style={designStyle("absolute left-[8px] size-[14px] top-[8px]")} data-node-id="68:2823" data-name="close">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgClose} />
          </DesignBox>
        </DesignBox>
        <DesignBox style={designStyle("absolute bg-[#c6c6c8] h-[0.5px] left-0 top-[90px] w-[393px]")} data-node-id="68:2824" data-name="Rectangle" />
        <DesignBox style={designStyle("absolute h-[40px] left-0 top-[98px] w-[393px]")} data-node-id="115:2829" data-name="row: incluir nota">
          <DesignBox style={designStyle("absolute left-[20px] size-[22px] top-[9px]")} data-node-id="I115:2829;115:2826" data-name="círculo">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgCirculo} />
          </DesignBox>
          <DesignText style={designStyle("[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[52px] not-italic text-[16px] text-[color:var(--color-text-primary,#1c1c1e)] top-[9px] whitespace-nowrap")} data-node-id="I115:2829;115:2827">
            Incluir mi nota personal
          </DesignText>
        </DesignBox>
        <DesignBox style={designStyle("absolute bg-[#25d366] block cursor-pointer left-[20px] rounded-[var(--radius-16,16px)] size-[62px] top-[150px]")} data-node-id="68:2828" data-name="btn: WhatsApp">
          <DesignBox style={designStyle("absolute left-[16px] size-[30px] top-[16px]")} data-node-id="68:2829" data-name="whatsapp">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgWhatsapp} />
          </DesignBox>
        </DesignBox>
        <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[51px] not-italic text-[12px] text-[color:var(--color-text-primary,#1c1c1e)] text-center top-[218px] w-[90px]")} data-node-id="68:2830">
          WhatsApp
        </DesignText>
        <DesignBox style={{
        ...designStyle("absolute block cursor-pointer left-[117px] rounded-[var(--radius-16,16px)] size-[62px] top-[150px]"),
        ...{
          backgroundImage: "linear-gradient(135deg, rgb(249, 160, 63) 14.645%, rgb(193, 53, 132) 85.355%)"
        }
      }} data-node-id="68:2831" data-name="btn: Instagram">
          <DesignBox style={designStyle("absolute left-[16px] size-[30px] top-[16px]")} data-node-id="68:2832" data-name="instagram">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgInstagram} />
          </DesignBox>
        </DesignBox>
        <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[148px] not-italic text-[12px] text-[color:var(--color-text-primary,#1c1c1e)] text-center top-[218px] w-[90px]")} data-node-id="68:2833">
          Instagram
        </DesignText>
        <DesignBox style={designStyle("absolute bg-[#2aabee] block cursor-pointer left-[214px] rounded-[var(--radius-16,16px)] size-[62px] top-[150px]")} data-node-id="68:2834" data-name="btn: Telegram">
          <DesignBox style={designStyle("absolute left-[16px] size-[30px] top-[16px]")} data-node-id="68:2835" data-name="telegram">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgTelegram} />
          </DesignBox>
        </DesignBox>
        <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[245px] not-italic text-[12px] text-[color:var(--color-text-primary,#1c1c1e)] text-center top-[218px] w-[90px]")} data-node-id="68:2836">
          Telegram
        </DesignText>
        <DesignBox style={designStyle("absolute bg-[var(--color-text-primary,#1c1c1e)] block cursor-pointer left-[311px] rounded-[var(--radius-16,16px)] size-[62px] top-[150px]")} data-node-id="68:2837" data-name="btn: X">
          <DesignBox style={designStyle("absolute left-[16px] size-[30px] top-[16px]")} data-node-id="68:2838" data-name="x">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgX} />
          </DesignBox>
        </DesignBox>
        <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[342px] not-italic text-[12px] text-[color:var(--color-text-primary,#1c1c1e)] text-center top-[218px] w-[90px]")} data-node-id="68:2839">
          X
        </DesignText>
        <DesignBox style={designStyle("absolute bg-[#1a8cff] block cursor-pointer left-[20px] rounded-[var(--radius-16,16px)] size-[62px] top-[250px]")} data-node-id="68:2840" data-name="btn: Correo">
          <DesignBox style={designStyle("absolute left-[16px] size-[30px] top-[16px]")} data-node-id="68:2841" data-name="mail-fill">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgMailFill} />
          </DesignBox>
        </DesignBox>
        <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[51px] not-italic text-[12px] text-[color:var(--color-text-primary,#1c1c1e)] text-center top-[318px] w-[90px]")} data-node-id="68:2842">
          Correo
        </DesignText>
        <DesignBox style={designStyle("absolute bg-[var(--color-status-available,#34c759)] block cursor-pointer left-[117px] rounded-[var(--radius-16,16px)] size-[62px] top-[250px]")} data-node-id="68:2843" data-name="btn: Mensajes">
          <DesignBox style={designStyle("absolute left-[16px] size-[30px] top-[16px]")} data-node-id="68:2844" data-name="chat">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgChat} />
          </DesignBox>
        </DesignBox>
        <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[148px] not-italic text-[12px] text-[color:var(--color-text-primary,#1c1c1e)] text-center top-[318px] w-[90px]")} data-node-id="68:2845">
          Mensajes
        </DesignText>
        <DesignBox style={designStyle("absolute bg-[var(--color-bg-surface,white)] block border border-[#e0e0e5] border-solid cursor-pointer left-[214px] rounded-[var(--radius-16,16px)] size-[62px] top-[250px]")} data-node-id="68:2846" data-name="btn: Maps">
          <DesignBox style={designStyle("absolute left-[15px] size-[30px] top-[15px]")} data-node-id="68:2847" data-name="map">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgMap} />
          </DesignBox>
        </DesignBox>
        <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[245px] not-italic text-[12px] text-[color:var(--color-text-primary,#1c1c1e)] text-center top-[318px] w-[90px]")} data-node-id="68:2848">
          Maps
        </DesignText>
        <DesignBox style={designStyle("absolute bg-[#eeeef0] block cursor-pointer left-[311px] rounded-[var(--radius-16,16px)] size-[62px] top-[250px]")} data-node-id="68:2849" data-name="btn: Copiar">
          <DesignBox style={designStyle("absolute left-[16px] size-[30px] top-[16px]")} data-node-id="68:2850" data-name="copy">
            <DesignImage alt="" style={designStyle("absolute block inset-0 max-w-none size-full")} src={imgCopy} />
          </DesignBox>
        </DesignBox>
        <DesignText style={designStyle("-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[342px] not-italic text-[12px] text-[color:var(--color-text-primary,#1c1c1e)] text-center top-[318px] w-[90px]")} data-node-id="68:2851">
          Copiar
        </DesignText>
      </DesignBox>
      <ArcarBoton29 className="absolute bg-[#eeeef0] content-stretch cursor-pointer flex gap-[var(--space-8,8px)] h-[52px] items-center justify-center left-[20px] overflow-clip rounded-[var(--radius-14,14px)] top-[752px] w-[353px]" />
      <IOsHomeIndicator className="absolute h-[34px] left-0 top-[818px] w-[393px]" />
      <IOsStatusBarOscura className="absolute h-[54px] left-0 top-0 w-[393px]" />
    </DesignBox>;
}
