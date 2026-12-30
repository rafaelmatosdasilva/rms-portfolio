import AnimatedGrid from "../../AnimatedGrid";
import HomeHeader from "../../HomeHeader";
import SystemDetails from "../../SystemDetails";
import PortfolioVideo from "../../PortfolioVideo";
import { useActiveBreakpoint } from "./breakpoint";
import { homepageLeadImage as imgHeroImage } from "../../../homepage-images";
const imgHeroImage1 = "/assets/optimized/a8dbb74a7e3cebff14b90a948a424db1e45e5594.webp";
const imgHeroImage2 = "/assets/optimized/679e88de2b6be1f95a58ee3b5c92f20de338d86d.webp";
const imgHeroImage3 = "/assets/optimized/92473e7d6da16195ba34a43a0e373942df150ee3.webp";
const imgHeroImage4 = "/assets/optimized/dd86fd4a84476903cc2bbd746f5172637a001661.webp";
const imgHeroImage5 = "/assets/optimized/16f26df0308041e2bb2414b4f8f6a16c117bf1bf.webp";

function IconHashtag({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[16px]"} data-name="Icon/Hashtag" data-node-id="2138:17024">
      <div className="absolute inset-[2.57px_1.84px]" data-name="Union" data-node-id="2138:17025">
        <svg className="absolute block inset-0 size-full" fill="none" height="10.8672" preserveAspectRatio="none" viewBox="0 0 12.3184 10.8672" width="12.3184">
          <path d="M6.06055 2.61523H7.69336L8.40332 0H10.3984L9.68848 2.61523H12.3184L11.8047 4.53418H9.1748L8.75098 6.09082H11.3809L10.8672 8.02539H8.2373L7.48145 10.8672H5.48633L6.24219 8.02539H4.61035L3.85449 10.8672H1.85938L2.62988 8.02539H0L0.513672 6.09082H3.14355L3.55176 4.53418H0.921875L1.45117 2.61523H4.06543L4.77637 0H6.77148L6.06055 2.61523ZM5.13867 6.09082H6.75586L7.17969 4.53418H5.54688L5.13867 6.09082Z" fill="white" fillOpacity="0.24" />
        </svg>
      </div>
    </div>
  );
}

type TimelineCategorySymbolProps = {
  className?: string;
  type?: "product" | "Branding" | "UI-UX" | "Design Systems" | "AI";
};

function TimelineCategorySymbol({ className, type = "product" }: TimelineCategorySymbolProps) {
  const isAi = type === "AI";
  const isBranding = type === "Branding";
  const isDesignSystems = type === "Design Systems";
  const isUiUx = type === "UI-UX";
  return (
    <div className={className || `h-[12px] relative rounded-[2px] w-[27px] ${isAi ? "bg-[#f6c23d]" : isDesignSystems ? "bg-[#29cf29]" : isUiUx ? "bg-[#e342ff]" : isBranding ? "bg-[#5295ff]" : "bg-[#fc7146]"}`} data-node-id={isAi ? "2188:17523" : isDesignSystems ? "2188:17517" : isUiUx ? "2188:17515" : isBranding ? "2188:17512" : "2188:17510"}>
      <div className={`flex items-center justify-center overflow-clip rounded-[inherit] size-full ${isUiUx ? "flex-col" : "flex-row"}`}>
        <div className={`content-stretch flex items-center justify-center relative size-full ${isUiUx ? "flex-col" : ""}`} />
      </div>
    </div>
  );
}

function YearMobile() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Manrope:Regular',sans-serif] font-[650] items-center justify-between leading-[20px] relative shrink-0 text-[#ffffffe0] text-[14px] text-center w-[1469px] whitespace-nowrap" data-name="Year" data-node-id="I2190:81186;2188:47845">
      <p className="opacity-72 relative shrink-0" data-node-id="I2190:81186;2189:68301">
        2006
      </p>
      <p className="opacity-72 relative shrink-0" data-node-id="I2190:81186;2189:68289">
        2011
      </p>
      <p className="opacity-72 relative shrink-0" data-node-id="I2190:81186;2189:68292">
        2016
      </p>
      <p className="opacity-72 relative shrink-0" data-node-id="I2190:81186;2189:68295">
        2021
      </p>
      <p className="opacity-72 relative shrink-0" data-node-id="I2190:81186;2189:68298">
        2026
      </p>
    </div>
  );
}

function Frame31Mobile() {
  return (
    <div className="content-stretch flex gap-px items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="I2190:81186;2188:17527">
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <div className="flex h-[9px] items-center justify-center relative shrink-0 w-[20px]" data-node-id="I2190:81186;2190:95058">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-72 relative text-[#ffffffe0] text-[14px] text-center whitespace-nowrap">2</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="bg-[#fc7146] h-[12px] relative rounded-bl-[2px] rounded-br-[2px] rounded-tl-[2px] rounded-tr-[8px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81186;2188:17613">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <div className="bg-[#e342ff] h-[12px] relative rounded-bl-[2px] rounded-br-[2px] rounded-tl-[8px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81186;2188:17573">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col items-center justify-center relative size-full" />
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="flex h-[9px] items-center justify-center relative shrink-0 w-[20px]" data-node-id="I2190:81186;2190:95143">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-72 relative text-[#ffffffe0] text-[14px] text-center whitespace-nowrap">2</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <div className="bg-[#5295ff] h-[12px] relative rounded-bl-[2px] rounded-br-[2px] rounded-tl-[2px] rounded-tr-[8px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81186;2188:17929">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <div className="flex h-[9px] items-center justify-center relative shrink-0 w-[20px]" data-node-id="I2190:81186;2190:95183">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-72 relative text-[#ffffffe0] text-[14px] text-center whitespace-nowrap">2</p>
        </div>
      </div>
      <div className="bg-[#fc7146] h-[12px] relative rounded-bl-[2px] rounded-br-[2px] rounded-tl-[8px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81186;2188:17939">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <div className="flex h-[9px] items-center justify-center relative shrink-0 w-[20px]" data-node-id="I2190:81186;2190:95223">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-72 relative text-[#ffffffe0] text-[14px] text-center whitespace-nowrap">2</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
    </div>
  );
}

function Frame38Mobile() {
  return (
    <div className="content-stretch flex gap-px items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="I2190:81186;2188:45246">
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[20px]" data-node-id="I2190:81186;2190:95069">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[20px]" data-node-id="I2190:81186;2190:95142">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[20px]" data-node-id="I2190:81186;2190:95182">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[20px]" data-node-id="I2190:81186;2190:95222">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
    </div>
  );
}

function Frame37Mobile() {
  return (
    <div className="content-stretch flex gap-px items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="I2190:81186;2188:44323">
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[20px]" data-node-id="I2190:81186;2190:95080">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[20px]" data-node-id="I2190:81186;2190:95144">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[20px]" data-node-id="I2190:81186;2190:95184">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[20px]" data-node-id="I2190:81186;2190:95224">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
    </div>
  );
}

function Frame39Mobile() {
  return (
    <div className="content-stretch flex gap-px items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="I2190:81186;2190:90335">
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <div className="flex h-[9px] items-center justify-center relative shrink-0 w-[20px]" data-node-id="I2190:81186;2190:95091">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">6</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="bg-[#5295ff] h-[12px] relative rounded-bl-[2px] rounded-br-[8px] rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81186;2190:90365">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <div className="bg-[#e342ff] h-[12px] relative rounded-bl-[8px] rounded-br-[2px] rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81186;2190:90366">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col items-center justify-center relative size-full" />
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <div className="flex h-[9px] items-center justify-center relative shrink-0 w-[20px]" data-node-id="I2190:81186;2190:95145">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">6</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="bg-[#fc7146] h-[12px] relative rounded-bl-[2px] rounded-br-[8px] rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81186;2190:90393">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <div className="flex h-[9px] items-center justify-center relative shrink-0 w-[20px]" data-node-id="I2190:81186;2190:95185">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">6</p>
        </div>
      </div>
      <div className="bg-[#fc7146] h-[12px] relative rounded-bl-[8px] rounded-br-[2px] rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81186;2190:90394">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="flex h-[9px] items-center justify-center relative shrink-0 w-[20px]" data-node-id="I2190:81186;2190:95225">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">6</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
    </div>
  );
}

function DotsMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-center overflow-clip relative rounded-[8px] shrink-0 w-[1469px]" data-name="Dots" data-node-id="I2190:81186;2189:59874">
      <Frame31Mobile />
      <Frame38Mobile />
      <Frame37Mobile />
      <Frame39Mobile />
    </div>
  );
}

function LegendMobile() {
  return (
    <div className="content-stretch flex gap-[32px] items-center justify-center relative shrink-0 w-[1469px]" data-name="Legend" data-node-id="I2190:81186;2188:21499">
      <div className="bg-[#353535] flex-[1_0_0] h-[2px] min-w-px relative rounded-[6px]" data-name="line" data-node-id="I2190:81186;2189:68629" />
      <div className="relative shrink-0" data-name="timeline/category/full" data-node-id="I2190:81186;2188:21479">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <div className="bg-[#e342ff] relative rounded-[2px] shrink-0 size-[10px]" data-name="timeline/category/symbol" data-node-id="I2190:81186;2188:21479;2188:21384">
              <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex flex-col items-center justify-center relative size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffe0] text-[14px] whitespace-nowrap" data-node-id="I2190:81186;2188:21479;2188:21392">
              UI/UX
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="timeline/category/full" data-node-id="I2190:81186;2188:21459">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <div className="bg-[#5295ff] relative rounded-[2px] shrink-0 size-[10px]" data-name="timeline/category/symbol" data-node-id="I2190:81186;2188:21459;2188:21384">
              <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center relative size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffe0] text-[14px] whitespace-nowrap" data-node-id="I2190:81186;2188:21459;2188:21392">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="timeline/category/full" data-node-id="I2190:81186;2188:21400">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <div className="bg-[#fc7146] relative rounded-[1.667px] shrink-0 size-[10px]" data-name="timeline/category/symbol" data-node-id="I2190:81186;2188:21400;2188:21384">
              <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center relative size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffe0] text-[14px] whitespace-nowrap" data-node-id="I2190:81186;2188:21400;2188:21392">
              Product
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="timeline/category/full" data-node-id="I2190:81186;2188:21563">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <div className="bg-[#29cf29] relative rounded-[2px] shrink-0 size-[10px]" data-name="timeline/category/symbol" data-node-id="I2190:81186;2188:21563;2188:21384">
              <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center relative size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffe0] text-[14px] whitespace-nowrap" data-node-id="I2190:81186;2188:21563;2188:21392">
              Systems
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="timeline/category/full" data-node-id="I2190:81186;2188:21588">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <div className="bg-[#f6c23d] relative rounded-[2px] shrink-0 size-[10px]" data-name="timeline/category/symbol" data-node-id="I2190:81186;2188:21588;2188:21384">
              <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center relative size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffe0] text-[14px] whitespace-nowrap" data-node-id="I2190:81186;2188:21588;2188:21392">
              AI
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#353535] flex-[1_0_0] h-[2px] min-w-px relative rounded-[6px]" data-name="line" data-node-id="I2190:81186;2189:68635" />
    </div>
  );
}

function TimelineDefaultMobile() {
  return (
    <div className="bg-[#050505] relative shrink-0 w-full z-[4]" data-name="timeline/Default" data-node-id="2190:81186">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-center flex flex-col flex-wrap gap-[16px] items-center justify-center pb-[16px] px-[16px] relative size-full">
          <YearMobile />
          <DotsMobile />
          <LegendMobile />
        </div>
      </div>
    </div>
  );
}

function TitleMobile() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Title" data-node-id="I97:47407;187:99040">
      <h2 className="block leading-[22px] relative shrink-0 text-[#18d818] text-[15px] w-full" data-node-id="I97:47407;13:7656">
        ECO - Economia Online
      </h2>
      <h3 className="block leading-[33px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[28px] w-full" data-node-id="I97:47407;13:7657">{`Portugal's first mobile-native platform reshaping financial news`}</h3>
    </div>
  );
}

function TagsMobile() {
  return (
    <div className="content-start flex flex-wrap gap-[2px_12px] items-start justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I97:47407;187:99098">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47407;187:99099">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I97:47407;187:99099;26:121536">
              Design System
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47407;187:99100">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I97:47407;187:99100;26:121536">
              Product UX
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderMobile() {
  return (
    <div className="max-w-[624px] relative shrink-0 w-full" data-name="Header" data-node-id="I97:47407;13:7655">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[inherit] pt-[16px] px-[16px] relative size-full">
          <TitleMobile />
          <TagsMobile />
        </div>
      </div>
    </div>
  );
}

function ButtonMaskMobile() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full z-[2]" data-name="ButtonMask" data-node-id="I97:47407;201:19996">
      <div className="bg-[#18d818] h-[40px] relative rounded-[24px] shrink-0 w-full" data-name="Button/Primary" data-node-id="I97:47407;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[#090c09] text-[15px] text-center whitespace-nowrap" data-node-id="I97:47407;13:7671;52:155568">
              See the product
            </p>
            <div aria-hidden className="relative shrink-0 size-[12px]" role="presentation" data-name="Icon" data-node-id="I97:47407;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I97:47407;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="11.8355" preserveAspectRatio="none" viewBox="0 0 11.8348 11.8355" width="11.8348">
                  <path d="M11.834 0L11.8348 10.2166H9.68756L9.6883 3.6646L1.51741 11.8355L0 10.3181L8.17237 2.14571L1.61743 2.14645L1.61817 0H11.834Z" fill="#090C09" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImageContainerMobile() {
  return (
    <div className="h-[212px] relative shrink-0 w-full" data-name="Image Container" data-node-id="I97:47407;203:38102">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-end p-[16px] relative size-full">
          <div className="absolute bg-[#090c09] inset-0 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I97:47407;60:726019">
            <AnimatedGrid grid="eco">
              <img alt="ECO system and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage} />
            </AnimatedGrid>
            <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#090c09] to-[90%]" data-name="gradient" data-node-id="I97:47407;60:726019;417:31229" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip relative rounded-[24px] shrink-0 w-full z-[3]" data-name="Container" data-node-id="I97:47407;190:81801">
      <ImageContainerMobile />
      <HeaderMobile />
      <ButtonMaskMobile />
    </div>
  );
}

function CardMobile() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pt-[16px] relative shrink-0 w-full z-[1]" data-name="Card" data-node-id="I97:47407;231:27304">
      <ContainerMobile />
      <div className="absolute inset-0 opacity-8 rounded-[24px] z-[2]" data-name="Stroke" data-node-id="I97:47407;111:255027">
        <div aria-hidden className="absolute border-3 border-[#18d818] border-solid inset-0 pointer-events-none rounded-[24px]" />
      </div>
      <div className="absolute bg-[#0f150f] inset-0 rounded-[24px] z-[1]" data-name="Background" data-node-id="I97:47407;111:255026" />
    </div>
  );
}

function TitleMobile1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Title" data-node-id="I97:47853;187:99040">
      <h2 className="block leading-[22px] relative shrink-0 text-[#ff4747] text-[15px] w-full" data-node-id="I97:47853;13:7656">
        OSM - The Art of Engineering
      </h2>
      <h3 className="block leading-[33px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[28px] w-full" data-node-id="I97:47853;13:7657">
        Engineering heritage redesigned into an industrial reference
      </h3>
    </div>
  );
}

function TagsMobile1() {
  return (
    <div className="content-start flex flex-wrap gap-[2px_12px] items-start justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I97:47853;187:99098">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47853;187:99099">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I97:47853;187:99099;26:121536">
              Design System
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47853;187:99100">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I97:47853;187:99100;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderMobile1() {
  return (
    <div className="max-w-[624px] relative shrink-0 w-full" data-name="Header" data-node-id="I97:47853;13:7655">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[inherit] pt-[16px] px-[16px] relative size-full">
          <TitleMobile1 />
          <TagsMobile1 />
        </div>
      </div>
    </div>
  );
}

function ButtonMaskMobile1() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full z-[2]" data-name="ButtonMask" data-node-id="I97:47853;201:19996">
      <div className="bg-[#ff4747] h-[40px] relative rounded-[24px] shrink-0 w-full" data-name="Button/Primary" data-node-id="I97:47853;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[#120d0d] text-[15px] text-center whitespace-nowrap" data-node-id="I97:47853;13:7671;52:155568">
              Inside the rebrand
            </p>
            <div aria-hidden className="relative shrink-0 size-[12px]" role="presentation" data-name="Icon" data-node-id="I97:47853;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I97:47853;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="11.8355" preserveAspectRatio="none" viewBox="0 0 11.8348 11.8355" width="11.8348">
                  <path d="M11.834 0L11.8348 10.2166H9.68756L9.6883 3.6646L1.51741 11.8355L0 10.3181L8.17237 2.14571L1.61743 2.14645L1.61817 0H11.834Z" fill="#120D0D" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImageContainerMobile1() {
  return (
    <div className="h-[212px] relative shrink-0 w-full" data-name="Image Container" data-node-id="I97:47853;203:38102">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-end p-[16px] relative size-full">
          <div className="absolute bg-[#120d0d] inset-0 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I97:47853;60:726019">
            <AnimatedGrid grid="osm">
              <img loading="lazy" decoding="async" alt="OSM system and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage1} />
            </AnimatedGrid>
            <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#120d0d] to-[90%]" data-name="gradient" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerMobile1() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip relative rounded-[24px] shrink-0 w-full z-[3]" data-name="Container" data-node-id="I97:47853;190:81801">
      <ImageContainerMobile1 />
      <HeaderMobile1 />
      <ButtonMaskMobile1 />
    </div>
  );
}

function CardMobile1() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pt-[16px] relative shrink-0 w-full z-[1]" data-name="Card" data-node-id="I97:47853;231:27304">
      <ContainerMobile1 />
      <div className="absolute inset-0 opacity-8 rounded-[24px] z-[2]" data-name="Stroke" data-node-id="I97:47853;111:255027">
        <div aria-hidden className="absolute border-3 border-[#ff4747] border-solid inset-0 pointer-events-none rounded-[24px]" />
      </div>
      <div className="absolute bg-[#1d1616] inset-0 rounded-[24px] z-[1]" data-name="Background" data-node-id="I97:47853;111:255026" />
    </div>
  );
}

function TitleMobile2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Title" data-node-id="I59:583287;187:99040">
      <h2 className="block leading-[22px] relative shrink-0 text-[#ffb92e] text-[15px] w-full" data-node-id="I59:583287;13:7656">
        Smartspanner
      </h2>
      <h3 className="block leading-[33px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[28px] w-full" data-node-id="I59:583287;13:7657">
        Proactive maintenance tools designed for global operations
      </h3>
    </div>
  );
}

function TagsMobile2() {
  return (
    <div className="content-start flex flex-wrap gap-[2px_12px] items-start justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I59:583287;187:99098">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:583287;187:99099">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I59:583287;187:99099;26:121536">
              Design System
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:583287;187:99100">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I59:583287;187:99100;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderMobile2() {
  return (
    <div className="max-w-[624px] relative shrink-0 w-full" data-name="Header" data-node-id="I59:583287;13:7655">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[inherit] pt-[16px] px-[16px] relative size-full">
          <TitleMobile2 />
          <TagsMobile2 />
        </div>
      </div>
    </div>
  );
}

function ButtonMaskMobile2() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full z-[2]" data-name="ButtonMask" data-node-id="I59:583287;201:19996">
      <div className="bg-[#ffb92e] h-[40px] relative rounded-[24px] shrink-0 w-full" data-name="Button/Primary" data-node-id="I59:583287;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[#0e0d0b] text-[15px] text-center whitespace-nowrap" data-node-id="I59:583287;13:7671;52:155568">
              Explore the experience
            </p>
            <div aria-hidden className="relative shrink-0 size-[12px]" role="presentation" data-name="Icon" data-node-id="I59:583287;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I59:583287;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="11.8355" preserveAspectRatio="none" viewBox="0 0 11.8348 11.8355" width="11.8348">
                  <path d="M11.834 0L11.8348 10.2166H9.68756L9.6883 3.6646L1.51741 11.8355L0 10.3181L8.17237 2.14571L1.61743 2.14645L1.61817 0H11.834Z" fill="#0E0D0B" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImageContainerMobile2() {
  return (
    <div className="h-[212px] relative shrink-0 w-full" data-name="Image Container" data-node-id="I59:583287;203:38102">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-end p-[16px] relative size-full">
          <div className="absolute bg-[#0e0d0b] inset-0 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I59:583287;60:726019">
            <AnimatedGrid grid="smartspanner">
              <img loading="lazy" decoding="async" alt="Smartspanner branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage2} />
            </AnimatedGrid>
            <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#0e0d0b] to-[90%]" data-name="gradient" data-node-id="I59:583287;60:726019;417:37361" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerMobile2() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip relative rounded-[24px] shrink-0 w-full z-[3]" data-name="Container" data-node-id="I59:583287;190:81801">
      <ImageContainerMobile2 />
      <HeaderMobile2 />
      <ButtonMaskMobile2 />
    </div>
  );
}

function CardMobile2() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pt-[16px] relative shrink-0 w-full z-[1]" data-name="Card" data-node-id="I59:583287;231:27304">
      <ContainerMobile2 />
      <div className="absolute inset-0 opacity-8 rounded-[24px] z-[2]" data-name="Stroke" data-node-id="I59:583287;111:255027">
        <div aria-hidden className="absolute border-3 border-[#ffb92e] border-solid inset-0 pointer-events-none rounded-[24px]" />
      </div>
      <div className="absolute bg-[#171512] inset-0 rounded-[24px] z-[1]" data-name="Background" data-node-id="I59:583287;111:255026" />
    </div>
  );
}

function TitleMobile3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Title" data-node-id="I120:317799;187:99040">
      <h2 className="block leading-[22px] relative shrink-0 text-[#f02da1] text-[15px] w-full" data-node-id="I120:317799;13:7656">
        Nebulae Software
      </h2>
      <h3 className="block leading-[33px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[28px] w-full" data-node-id="I120:317799;13:7657">
        Cloud software partner branded for startup transformation
      </h3>
    </div>
  );
}

function TagsMobile3() {
  return (
    <div className="content-start flex flex-wrap gap-[2px_12px] items-start justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I120:317799;187:99098">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I120:317799;187:99099">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I120:317799;187:99099;26:121536">
              Identity System
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I120:317799;187:99100">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I120:317799;187:99100;26:121536">
              Art Direction
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderMobile3() {
  return (
    <div className="max-w-[624px] relative shrink-0 w-full" data-name="Header" data-node-id="I120:317799;13:7655">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[inherit] pt-[16px] px-[16px] relative size-full">
          <TitleMobile3 />
          <TagsMobile3 />
        </div>
      </div>
    </div>
  );
}

function ButtonMaskMobile3() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full z-[2]" data-name="ButtonMask" data-node-id="I120:317799;201:19996">
      <div className="bg-[#f02da1] h-[40px] relative rounded-[24px] shrink-0 w-full" data-name="Button/Primary" data-node-id="I120:317799;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[#0a0b10] text-[15px] text-center whitespace-nowrap" data-node-id="I120:317799;13:7671;52:155568">
              Discover the vision
            </p>
            <div aria-hidden className="relative shrink-0 size-[12px]" role="presentation" data-name="Icon" data-node-id="I120:317799;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I120:317799;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="11.8355" preserveAspectRatio="none" viewBox="0 0 11.8348 11.8355" width="11.8348">
                  <path d="M11.834 0L11.8348 10.2166H9.68756L9.6883 3.6646L1.51741 11.8355L0 10.3181L8.17237 2.14571L1.61743 2.14645L1.61817 0H11.834Z" fill="#0A0B10" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImageContainerMobile3() {
  return (
    <div className="h-[212px] relative shrink-0 w-full" data-name="Image Container" data-node-id="I120:317799;203:38102">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-end p-[16px] relative size-full">
          <div className="absolute bg-[#0a0b10] inset-0 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I120:317799;60:726019">
            <AnimatedGrid grid="nebulae">
              <img loading="lazy" decoding="async" alt="Nebulae visual identity detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage3} />
            </AnimatedGrid>
            <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#0a0b10] to-[90%]" data-name="gradient" data-node-id="I120:317799;60:726019;417:37389" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerMobile3() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip relative rounded-[24px] shrink-0 w-full z-[3]" data-name="Container" data-node-id="I120:317799;190:81801">
      <ImageContainerMobile3 />
      <HeaderMobile3 />
      <ButtonMaskMobile3 />
    </div>
  );
}

function CardMobile3() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pt-[16px] relative shrink-0 w-full z-[1]" data-name="Card" data-node-id="I120:317799;231:27304">
      <ContainerMobile3 />
      <div className="absolute inset-0 opacity-8 rounded-[24px] z-[2]" data-name="Stroke" data-node-id="I120:317799;111:255027">
        <div aria-hidden className="absolute border-3 border-[#f02da1] border-solid inset-0 pointer-events-none rounded-[24px]" />
      </div>
      <div className="absolute bg-[#131320] inset-0 rounded-[24px] z-[1]" data-name="Background" data-node-id="I120:317799;111:255026" />
    </div>
  );
}

function TitleMobile4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Title" data-node-id="I61:771519;187:99040">
      <h2 className="block leading-[22px] relative shrink-0 text-[#ff4747] text-[15px] w-full" data-node-id="I61:771519;13:7656">
        Portuguese Resuscitation Council
      </h2>
      <h3 className="block leading-[33px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[28px] w-full" data-node-id="I61:771519;13:7657">
        A life-saving mission evolved into trusted public identity
      </h3>
    </div>
  );
}

function TagsMobile4() {
  return (
    <div className="content-start flex flex-wrap gap-[2px_12px] items-start justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I61:771519;187:99098">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I61:771519;187:99099">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I61:771519;187:99099;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I61:771519;187:99100">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I61:771519;187:99100;26:121536">
              Web UX
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderMobile4() {
  return (
    <div className="max-w-[624px] relative shrink-0 w-full" data-name="Header" data-node-id="I61:771519;13:7655">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[inherit] pt-[16px] px-[16px] relative size-full">
          <TitleMobile4 />
          <TagsMobile4 />
        </div>
      </div>
    </div>
  );
}

function ButtonMaskMobile4() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full z-[2]" data-name="ButtonMask" data-node-id="I61:771519;201:19996">
      <div className="bg-[#ff4747] h-[40px] relative rounded-[24px] shrink-0 w-full" data-name="Button/Primary" data-node-id="I61:771519;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[#120d0d] text-[15px] text-center whitespace-nowrap" data-node-id="I61:771519;13:7671;52:155568">
              See the impact
            </p>
            <div aria-hidden className="relative shrink-0 size-[12px]" role="presentation" data-name="Icon" data-node-id="I61:771519;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I61:771519;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="11.8355" preserveAspectRatio="none" viewBox="0 0 11.8348 11.8355" width="11.8348">
                  <path d="M11.834 0L11.8348 10.2166H9.68756L9.6883 3.6646L1.51741 11.8355L0 10.3181L8.17237 2.14571L1.61743 2.14645L1.61817 0H11.834Z" fill="#120D0D" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImageContainerMobile4() {
  return (
    <div className="h-[212px] relative shrink-0 w-full" data-name="Image Container" data-node-id="I61:771519;203:38102">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-end p-[16px] relative size-full">
          <div className="absolute bg-[#120d0d] inset-0 opacity-88 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I61:771519;60:726019">
            <AnimatedGrid grid="cpr">
              <img loading="lazy" decoding="async" alt="CPR branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage4} />
            </AnimatedGrid>
            <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#120d0d] to-[90%]" data-name="gradient" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerMobile4() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip relative rounded-[24px] shrink-0 w-full z-[3]" data-name="Container" data-node-id="I61:771519;190:81801">
      <ImageContainerMobile4 />
      <HeaderMobile4 />
      <ButtonMaskMobile4 />
    </div>
  );
}

function CardMobile4() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pt-[16px] relative shrink-0 w-full z-[1]" data-name="Card" data-node-id="I61:771519;231:27304">
      <ContainerMobile4 />
      <div className="absolute inset-0 opacity-8 rounded-[24px] z-[2]" data-name="Stroke" data-node-id="I61:771519;111:255027">
        <div aria-hidden className="absolute border-3 border-[#ff4747] border-solid inset-0 pointer-events-none rounded-[24px]" />
      </div>
      <div className="absolute bg-[#1d1616] inset-0 rounded-[24px] z-[1]" data-name="Background" data-node-id="I61:771519;111:255026" />
    </div>
  );
}

function TitleMobile5() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Title" data-node-id="I159:24187;187:99040">
      <h2 className="block leading-[22px] relative shrink-0 text-[#5295ff] text-[15px] w-full" data-node-id="I159:24187;13:7656">{`Slägen & Zonen`}</h2>
      <h3 className="block leading-[33px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[28px] w-full" data-node-id="I159:24187;13:7657">
        Bespoke tailoring reborn as modern executive menswear
      </h3>
    </div>
  );
}

function TagsMobile5() {
  return (
    <div className="content-start flex flex-wrap gap-[2px_12px] items-start justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I159:24187;187:99098">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I159:24187;187:99099">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I159:24187;187:99099;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I159:24187;187:99100">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I159:24187;187:99100;26:121536">
              Web UX
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderMobile5() {
  return (
    <div className="max-w-[624px] relative shrink-0 w-full" data-name="Header" data-node-id="I159:24187;13:7655">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[inherit] pt-[16px] px-[16px] relative size-full">
          <TitleMobile5 />
          <TagsMobile5 />
        </div>
      </div>
    </div>
  );
}

function ButtonMaskMobile5() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full z-[2]" data-name="ButtonMask" data-node-id="I159:24187;201:19996">
      <div className="bg-[#5295ff] h-[40px] relative rounded-[24px] shrink-0 w-full" data-name="Button/Primary" data-node-id="I159:24187;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[#090c10] text-[15px] text-center whitespace-nowrap" data-node-id="I159:24187;13:7671;52:155568">
              Explore the brand
            </p>
            <div aria-hidden className="relative shrink-0 size-[12px]" role="presentation" data-name="Icon" data-node-id="I159:24187;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I159:24187;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="11.8355" preserveAspectRatio="none" viewBox="0 0 11.8348 11.8355" width="11.8348">
                  <path d="M11.834 0L11.8348 10.2166H9.68756L9.6883 3.6646L1.51741 11.8355L0 10.3181L8.17237 2.14571L1.61743 2.14645L1.61817 0H11.834Z" fill="#090C10" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImageContainerMobile5() {
  return (
    <div className="h-[212px] relative shrink-0 w-full" data-name="Image Container" data-node-id="I159:24187;203:38102">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-end p-[16px] relative size-full">
          <div className="absolute bg-[#090c10] inset-0 opacity-88 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I159:24187;60:726019">
            <AnimatedGrid grid="slagen">
              <img loading="lazy" decoding="async" alt="Slagen and Zonen branding detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage5} />
            </AnimatedGrid>
            <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#090c10] to-[90%]" data-name="gradient" data-node-id="I159:24187;60:726019;417:37403" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerMobile5() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip relative rounded-[24px] shrink-0 w-full z-[3]" data-name="Container" data-node-id="I159:24187;190:81801">
      <ImageContainerMobile5 />
      <HeaderMobile5 />
      <ButtonMaskMobile5 />
    </div>
  );
}

function CardMobile5() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pt-[16px] relative shrink-0 w-full z-[1]" data-name="Card" data-node-id="I159:24187;231:27304">
      <ContainerMobile5 />
      <div className="absolute inset-0 opacity-8 rounded-[24px] z-[2]" data-name="Stroke" data-node-id="I159:24187;111:255027">
        <div aria-hidden className="absolute border-3 border-[#5295ff] border-solid inset-0 pointer-events-none rounded-[24px]" />
      </div>
      <div className="absolute bg-[#131820] inset-0 rounded-[24px] z-[1]" data-name="Background" data-node-id="I159:24187;111:255026" />
    </div>
  );
}

function ListMobile() {
  return (
    <main id="main-content" className="bg-[#050505] content-stretch cursor-pointer flex flex-col items-center relative shrink-0 w-full z-[2] outline-none" tabIndex={-1} data-name="List" data-node-id="17:47369">
      <a className="max-w-[800px] relative rounded-[24px] shrink-0 w-full" href="/eco-economia-online" target="_self" data-name="Case Study Card" data-node-id="97:47407">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[var(--page-margin)] relative size-full">
            <CardMobile />
          </div>
        </div>
      </a>
      <a className="max-w-[800px] relative rounded-[24px] shrink-0 w-full" href="/osm-the-art-of-engineering" target="_self" data-name="Case Study Card" data-node-id="97:47853">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[var(--page-margin)] relative size-full">
            <CardMobile1 />
          </div>
        </div>
      </a>
      <a className="max-w-[800px] relative rounded-[24px] shrink-0 w-full" href="/smartspanner" target="_self" data-name="Case Study Card" data-node-id="59:583287">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[var(--page-margin)] relative size-full">
            <CardMobile2 />
          </div>
        </div>
      </a>
      <a className="max-w-[800px] relative rounded-[24px] shrink-0 w-full" href="/nebulae-software" target="_self" data-name="Case Study Card" data-node-id="120:317799">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[var(--page-margin)] relative size-full">
            <CardMobile3 />
          </div>
        </div>
      </a>
      <a className="max-w-[800px] relative rounded-[24px] shrink-0 w-full" href="/cpr-portuguese-resuscitation-council" target="_self" data-name="Case Study Card" data-node-id="61:771519">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[var(--page-margin)] relative size-full">
            <CardMobile4 />
          </div>
        </div>
      </a>
      <a className="max-w-[800px] relative rounded-[24px] shrink-0 w-full" href="/slagen-and-zonen" target="_self" data-name="Case Study Card" data-node-id="159:24187">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[var(--page-margin)] relative size-full">
            <CardMobile5 />
          </div>
        </div>
      </a>
    </main>
  );
}

function VideoBackgroundMobile() {
  return (
    <div className="absolute h-[3508px] inset-0 pointer-events-none" data-node-id="484:27338">
      <div aria-hidden className="block h-[720px] pointer-events-none sticky top-0 z-[1]" role="presentation" tabIndex={-1} data-name="Video Background"><PortfolioVideo assetId="d819a86ac372e3cbc4ac9cbf0a3d5dab8bb0d75e" decorative /></div>
    </div>
  );
}

function MobileMobile() {
  return (
    <div className="bg-[#050505] content-stretch flex flex-col isolate items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-13_4462" data-height="3508" data-name="Mobile" data-node-id="13:4462" data-width="360">
      <HomeHeader />
      <ListMobile />
      <VideoBackgroundMobile />
    </div>
  );
}

function YearTablet() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Manrope:Regular',sans-serif] font-[650] items-center justify-between leading-[21px] relative shrink-0 text-[#ffffffe0] text-[14px] text-center w-[1469px] whitespace-nowrap" data-name="Year" data-node-id="I2190:81185;2188:47845">
      <p className="opacity-72 relative shrink-0" data-node-id="I2190:81185;2189:68301">
        2006
      </p>
      <p className="opacity-72 relative shrink-0" data-node-id="I2190:81185;2189:68289">
        2011
      </p>
      <p className="opacity-72 relative shrink-0" data-node-id="I2190:81185;2189:68292">
        2016
      </p>
      <p className="opacity-72 relative shrink-0" data-node-id="I2190:81185;2189:68295">
        2021
      </p>
      <p className="opacity-72 relative shrink-0" data-node-id="I2190:81185;2189:68298">
        2026
      </p>
    </div>
  );
}

function Frame31Tablet() {
  return (
    <div className="content-stretch flex gap-px items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="I2190:81185;2188:17527">
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <div className="flex h-[9px] items-center justify-center relative shrink-0 w-[21px]" data-node-id="I2190:81185;2190:95058">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-72 relative text-[#ffffffe0] text-[14px] text-center whitespace-nowrap">2</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="bg-[#fc7146] h-[12px] relative rounded-bl-[2px] rounded-br-[2px] rounded-tl-[2px] rounded-tr-[8px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81185;2188:17613">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <div className="bg-[#e342ff] h-[12px] relative rounded-bl-[2px] rounded-br-[2px] rounded-tl-[8px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81185;2188:17573">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col items-center justify-center relative size-full" />
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="flex h-[9px] items-center justify-center relative shrink-0 w-[21px]" data-node-id="I2190:81185;2190:95143">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-72 relative text-[#ffffffe0] text-[14px] text-center whitespace-nowrap">2</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <div className="bg-[#5295ff] h-[12px] relative rounded-bl-[2px] rounded-br-[2px] rounded-tl-[2px] rounded-tr-[8px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81185;2188:17929">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <div className="flex h-[9px] items-center justify-center relative shrink-0 w-[21px]" data-node-id="I2190:81185;2190:95183">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-72 relative text-[#ffffffe0] text-[14px] text-center whitespace-nowrap">2</p>
        </div>
      </div>
      <div className="bg-[#fc7146] h-[12px] relative rounded-bl-[2px] rounded-br-[2px] rounded-tl-[8px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81185;2188:17939">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <div className="flex h-[9px] items-center justify-center relative shrink-0 w-[21px]" data-node-id="I2190:81185;2190:95223">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-72 relative text-[#ffffffe0] text-[14px] text-center whitespace-nowrap">2</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
    </div>
  );
}

function Frame38Tablet() {
  return (
    <div className="content-stretch flex gap-px items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="I2190:81185;2188:45246">
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[21px]" data-node-id="I2190:81185;2190:95069">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[21px]" data-node-id="I2190:81185;2190:95142">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[21px]" data-node-id="I2190:81185;2190:95182">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[21px]" data-node-id="I2190:81185;2190:95222">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
    </div>
  );
}

function Frame37Tablet() {
  return (
    <div className="content-stretch flex gap-px items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="I2190:81185;2188:44323">
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[21px]" data-node-id="I2190:81185;2190:95080">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[21px]" data-node-id="I2190:81185;2190:95144">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[21px]" data-node-id="I2190:81185;2190:95184">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[21px]" data-node-id="I2190:81185;2190:95224">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
    </div>
  );
}

function Frame39Tablet() {
  return (
    <div className="content-stretch flex gap-px items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="I2190:81185;2190:90335">
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <div className="flex h-[9px] items-center justify-center relative shrink-0 w-[21px]" data-node-id="I2190:81185;2190:95091">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">6</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="bg-[#5295ff] h-[12px] relative rounded-bl-[2px] rounded-br-[8px] rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81185;2190:90365">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <div className="bg-[#e342ff] h-[12px] relative rounded-bl-[8px] rounded-br-[2px] rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81185;2190:90366">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col items-center justify-center relative size-full" />
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <div className="flex h-[9px] items-center justify-center relative shrink-0 w-[21px]" data-node-id="I2190:81185;2190:95145">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">6</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="bg-[#fc7146] h-[12px] relative rounded-bl-[2px] rounded-br-[8px] rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81185;2190:90393">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <div className="flex h-[9px] items-center justify-center relative shrink-0 w-[21px]" data-node-id="I2190:81185;2190:95185">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">6</p>
        </div>
      </div>
      <div className="bg-[#fc7146] h-[12px] relative rounded-bl-[8px] rounded-br-[2px] rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81185;2190:90394">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="flex h-[9px] items-center justify-center relative shrink-0 w-[21px]" data-node-id="I2190:81185;2190:95225">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-72 relative text-[#ffffffe0] text-[14px] whitespace-nowrap">6</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
    </div>
  );
}

function DotsTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-center overflow-clip relative rounded-[8px] shrink-0 w-[1469px]" data-name="Dots" data-node-id="I2190:81185;2189:59874">
      <Frame31Tablet />
      <Frame38Tablet />
      <Frame37Tablet />
      <Frame39Tablet />
    </div>
  );
}

function LegendTablet() {
  return (
    <div className="content-stretch flex gap-[32px] items-center justify-center relative shrink-0 w-[1469px]" data-name="Legend" data-node-id="I2190:81185;2188:21499">
      <div className="bg-[#353535] flex-[1_0_0] h-[2px] min-w-px relative rounded-[6px]" data-name="line" data-node-id="I2190:81185;2189:68629" />
      <div className="relative shrink-0" data-name="timeline/category/full" data-node-id="I2190:81185;2188:21479">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <div className="bg-[#e342ff] relative rounded-[2px] shrink-0 size-[10px]" data-name="timeline/category/symbol" data-node-id="I2190:81185;2188:21479;2188:21384">
              <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex flex-col items-center justify-center relative size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffe0] text-[14px] whitespace-nowrap" data-node-id="I2190:81185;2188:21479;2188:21392">
              UI/UX
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="timeline/category/full" data-node-id="I2190:81185;2188:21459">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <div className="bg-[#5295ff] relative rounded-[2px] shrink-0 size-[10px]" data-name="timeline/category/symbol" data-node-id="I2190:81185;2188:21459;2188:21384">
              <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center relative size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffe0] text-[14px] whitespace-nowrap" data-node-id="I2190:81185;2188:21459;2188:21392">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="timeline/category/full" data-node-id="I2190:81185;2188:21400">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <div className="bg-[#fc7146] relative rounded-[1.667px] shrink-0 size-[10px]" data-name="timeline/category/symbol" data-node-id="I2190:81185;2188:21400;2188:21384">
              <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center relative size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffe0] text-[14px] whitespace-nowrap" data-node-id="I2190:81185;2188:21400;2188:21392">
              Product
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="timeline/category/full" data-node-id="I2190:81185;2188:21563">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <div className="bg-[#29cf29] relative rounded-[2px] shrink-0 size-[10px]" data-name="timeline/category/symbol" data-node-id="I2190:81185;2188:21563;2188:21384">
              <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center relative size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffe0] text-[14px] whitespace-nowrap" data-node-id="I2190:81185;2188:21563;2188:21392">
              Systems
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="timeline/category/full" data-node-id="I2190:81185;2188:21588">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <div className="bg-[#f6c23d] relative rounded-[2px] shrink-0 size-[10px]" data-name="timeline/category/symbol" data-node-id="I2190:81185;2188:21588;2188:21384">
              <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center relative size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffe0] text-[14px] whitespace-nowrap" data-node-id="I2190:81185;2188:21588;2188:21392">
              AI
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#353535] flex-[1_0_0] h-[2px] min-w-px relative rounded-[6px]" data-name="line" data-node-id="I2190:81185;2189:68635" />
    </div>
  );
}

function TimelineDefaultTablet() {
  return (
    <div className="bg-[#050505] relative shrink-0 w-full z-[4]" data-name="timeline/Default" data-node-id="2190:81185">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-center flex flex-col flex-wrap gap-[16px] items-center justify-center pb-[32px] px-[32px] relative size-full">
          <YearTablet />
          <DotsTablet />
          <LegendTablet />
        </div>
      </div>
    </div>
  );
}

function TitleTablet() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Title" data-node-id="I97:47406;187:99040">
      <h2 className="block leading-[27px] relative shrink-0 text-[#18d818] text-[17px] w-full" data-node-id="I97:47406;13:7656">
        ECO - Economia Online
      </h2>
      <h3 className="block leading-[52px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[48px] w-full" data-node-id="I97:47406;13:7657">{`Portugal's first mobile-native platform reshaping financial news`}</h3>
    </div>
  );
}

function TagsTablet() {
  return (
    <div className="content-start flex flex-wrap gap-[4px_12px] items-start justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I97:47406;187:99098">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47406;187:99099">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I97:47406;187:99099;26:121536">
              Design System
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47406;187:99100">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I97:47406;187:99100;26:121536">
              Product UX
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47406;187:99101">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I97:47406;187:99101;26:121536">
              Editorial
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderTablet() {
  return (
    <div className="max-w-[624px] relative shrink-0 w-full" data-name="Header" data-node-id="I97:47406;13:7655">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[inherit] pt-[16px] px-[16px] relative size-full">
          <TitleTablet />
          <TagsTablet />
        </div>
      </div>
    </div>
  );
}

function ButtonMaskTablet() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full z-[2]" data-name="ButtonMask" data-node-id="I97:47406;201:19996">
      <div className="bg-[#18d818] h-[40px] relative rounded-[24px] shrink-0 w-full" data-name="Button/Primary" data-node-id="I97:47406;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[#090c09] text-[17px] text-center whitespace-nowrap" data-node-id="I97:47406;13:7671;52:155568">
              See the product
            </p>
            <div aria-hidden className="relative shrink-0 size-[14px]" role="presentation" data-name="Icon" data-node-id="I97:47406;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I97:47406;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="13.8081" preserveAspectRatio="none" viewBox="0 0 13.8072 13.8081" width="13.8072">
                  <path d="M13.8063 0L13.8072 11.9193H11.3022L11.303 4.27537L1.77031 13.8081L0 12.0378L9.53444 2.50333L1.88701 2.50419L1.88787 0H13.8063Z" fill="#090C09" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImageContainerTablet() {
  return (
    <div className="h-[300px] relative shrink-0 w-full" data-name="Image Container" data-node-id="I97:47406;203:38102">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-end p-[16px] relative size-full">
          <div className="absolute bg-[#090c09] inset-0 opacity-88 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I97:47406;60:726019">
            <AnimatedGrid grid="eco">
              <img alt="ECO system and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage} />
            </AnimatedGrid>
            <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#090c09] to-[90%]" data-name="gradient" data-node-id="I97:47406;60:726019;417:31229" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip relative rounded-[32px] shrink-0 w-full z-[3]" data-name="Container" data-node-id="I97:47406;190:81801">
      <ImageContainerTablet />
      <HeaderTablet />
      <ButtonMaskTablet />
    </div>
  );
}

function CardTablet() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pt-[16px] relative shrink-0 w-full z-[1]" data-name="Card" data-node-id="I97:47406;231:27304">
      <ContainerTablet />
      <div className="absolute inset-0 opacity-8 rounded-[32px] z-[2]" data-name="Stroke" data-node-id="I97:47406;111:255027">
        <div aria-hidden className="absolute border-3 border-[#18d818] border-solid inset-0 pointer-events-none rounded-[32px]" />
      </div>
      <div className="absolute bg-[#0f150f] inset-0 rounded-[32px] z-[1]" data-name="Background" data-node-id="I97:47406;111:255026" />
    </div>
  );
}

function TitleTablet1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Title" data-node-id="I97:47852;187:99040">
      <h2 className="block leading-[27px] relative shrink-0 text-[#ff4747] text-[17px] w-full" data-node-id="I97:47852;13:7656">
        OSM - The Art of Engineering
      </h2>
      <h3 className="block leading-[52px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[48px] w-full" data-node-id="I97:47852;13:7657">
        Engineering heritage redesigned into an industrial reference
      </h3>
    </div>
  );
}

function TagsTablet1() {
  return (
    <div className="content-start flex flex-wrap gap-[4px_12px] items-start justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I97:47852;187:99098">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47852;187:99099">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I97:47852;187:99099;26:121536">
              Design System
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47852;187:99100">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I97:47852;187:99100;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47852;187:99101">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I97:47852;187:99101;26:121536">
              Industrial
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderTablet1() {
  return (
    <div className="max-w-[624px] relative shrink-0 w-full" data-name="Header" data-node-id="I97:47852;13:7655">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[inherit] pt-[16px] px-[16px] relative size-full">
          <TitleTablet1 />
          <TagsTablet1 />
        </div>
      </div>
    </div>
  );
}

function ButtonMaskTablet1() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full z-[2]" data-name="ButtonMask" data-node-id="I97:47852;201:19996">
      <div className="bg-[#ff4747] h-[40px] relative rounded-[24px] shrink-0 w-full" data-name="Button/Primary" data-node-id="I97:47852;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[#120d0d] text-[17px] text-center whitespace-nowrap" data-node-id="I97:47852;13:7671;52:155568">
              Inside the rebrand
            </p>
            <div aria-hidden className="relative shrink-0 size-[14px]" role="presentation" data-name="Icon" data-node-id="I97:47852;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I97:47852;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="13.8081" preserveAspectRatio="none" viewBox="0 0 13.8072 13.8081" width="13.8072">
                  <path d="M13.8063 0L13.8072 11.9193H11.3022L11.303 4.27537L1.77031 13.8081L0 12.0378L9.53444 2.50333L1.88701 2.50419L1.88787 0H13.8063Z" fill="#120D0D" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImageContainerTablet1() {
  return (
    <div className="h-[300px] relative shrink-0 w-full" data-name="Image Container" data-node-id="I97:47852;203:38102">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-end p-[16px] relative size-full">
          <div className="absolute bg-[#120d0d] inset-0 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I97:47852;60:726019">
            <AnimatedGrid grid="osm">
              <img loading="lazy" decoding="async" alt="OSM system and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage1} />
            </AnimatedGrid>
            <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#120d0d] to-[90%]" data-name="gradient" data-node-id="I97:47852;60:726019;417:21630" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerTablet1() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip relative rounded-[32px] shrink-0 w-full z-[3]" data-name="Container" data-node-id="I97:47852;190:81801">
      <ImageContainerTablet1 />
      <HeaderTablet1 />
      <ButtonMaskTablet1 />
    </div>
  );
}

function CardTablet1() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pt-[16px] relative shrink-0 w-full z-[1]" data-name="Card" data-node-id="I97:47852;231:27304">
      <ContainerTablet1 />
      <div className="absolute inset-0 opacity-8 rounded-[32px] z-[2]" data-name="Stroke" data-node-id="I97:47852;111:255027">
        <div aria-hidden className="absolute border-3 border-[#ff4747] border-solid inset-0 pointer-events-none rounded-[32px]" />
      </div>
      <div className="absolute bg-[#1d1616] inset-0 rounded-[32px] z-[1]" data-name="Background" data-node-id="I97:47852;111:255026" />
    </div>
  );
}

function TitleTablet2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Title" data-node-id="I59:583286;187:99040">
      <h2 className="block leading-[27px] relative shrink-0 text-[#ffb92e] text-[17px] w-full" data-node-id="I59:583286;13:7656">
        Smartspanner
      </h2>
      <h3 className="block leading-[52px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[48px] w-full" data-node-id="I59:583286;13:7657">
        Proactive maintenance tools designed for global operations
      </h3>
    </div>
  );
}

function TagsTablet2() {
  return (
    <div className="content-start flex flex-wrap gap-[4px_12px] items-start justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I59:583286;187:99098">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:583286;187:99099">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I59:583286;187:99099;26:121536">
              Design System
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:583286;187:99100">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I59:583286;187:99100;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:583286;187:99101">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I59:583286;187:99101;26:121536">
              SaaS
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderTablet2() {
  return (
    <div className="max-w-[624px] relative shrink-0 w-full" data-name="Header" data-node-id="I59:583286;13:7655">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[inherit] pt-[16px] px-[16px] relative size-full">
          <TitleTablet2 />
          <TagsTablet2 />
        </div>
      </div>
    </div>
  );
}

function ButtonMaskTablet2() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full z-[2]" data-name="ButtonMask" data-node-id="I59:583286;201:19996">
      <div className="bg-[#ffb92e] h-[40px] relative rounded-[24px] shrink-0 w-full" data-name="Button/Primary" data-node-id="I59:583286;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[#0e0d0b] text-[17px] text-center whitespace-nowrap" data-node-id="I59:583286;13:7671;52:155568">
              Explore the experience
            </p>
            <div aria-hidden className="relative shrink-0 size-[14px]" role="presentation" data-name="Icon" data-node-id="I59:583286;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I59:583286;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="13.8081" preserveAspectRatio="none" viewBox="0 0 13.8072 13.8081" width="13.8072">
                  <path d="M13.8063 0L13.8072 11.9193H11.3022L11.303 4.27537L1.77031 13.8081L0 12.0378L9.53444 2.50333L1.88701 2.50419L1.88787 0H13.8063Z" fill="#0E0D0B" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImageContainerTablet2() {
  return (
    <div className="h-[300px] relative shrink-0 w-full" data-name="Image Container" data-node-id="I59:583286;203:38102">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-end p-[16px] relative size-full">
          <div className="absolute bg-[#0e0d0b] inset-0 opacity-88 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I59:583286;60:726019">
            <AnimatedGrid grid="smartspanner">
              <img loading="lazy" decoding="async" alt="Smartspanner branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage2} />
            </AnimatedGrid>
            <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#0e0d0b] to-[90%]" data-name="gradient" data-node-id="I59:583286;60:726019;417:37361" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerTablet2() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip relative rounded-[32px] shrink-0 w-full z-[3]" data-name="Container" data-node-id="I59:583286;190:81801">
      <ImageContainerTablet2 />
      <HeaderTablet2 />
      <ButtonMaskTablet2 />
    </div>
  );
}

function CardTablet2() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pt-[16px] relative shrink-0 w-full z-[1]" data-name="Card" data-node-id="I59:583286;231:27304">
      <ContainerTablet2 />
      <div className="absolute inset-0 opacity-8 rounded-[32px] z-[2]" data-name="Stroke" data-node-id="I59:583286;111:255027">
        <div aria-hidden className="absolute border-3 border-[#ffb92e] border-solid inset-0 pointer-events-none rounded-[32px]" />
      </div>
      <div className="absolute bg-[#171512] inset-0 rounded-[32px] z-[1]" data-name="Background" data-node-id="I59:583286;111:255026" />
    </div>
  );
}

function TitleTablet3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Title" data-node-id="I120:317798;187:99040">
      <h2 className="block leading-[27px] relative shrink-0 text-[#f02da1] text-[17px] w-full" data-node-id="I120:317798;13:7656">
        Nebulae Software
      </h2>
      <h3 className="block leading-[52px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[48px] w-full" data-node-id="I120:317798;13:7657">
        Cloud software partner branded for startup transformation
      </h3>
    </div>
  );
}

function TagsTablet3() {
  return (
    <div className="content-start flex flex-wrap gap-[4px_12px] items-start justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I120:317798;187:99098">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I120:317798;187:99099">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I120:317798;187:99099;26:121536">
              Identity System
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I120:317798;187:99100">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I120:317798;187:99100;26:121536">
              Art Direction
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I120:317798;187:99101">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I120:317798;187:99101;26:121536">
              Technology
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderTablet3() {
  return (
    <div className="max-w-[624px] relative shrink-0 w-full" data-name="Header" data-node-id="I120:317798;13:7655">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[inherit] pt-[16px] px-[16px] relative size-full">
          <TitleTablet3 />
          <TagsTablet3 />
        </div>
      </div>
    </div>
  );
}

function ButtonMaskTablet3() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full z-[2]" data-name="ButtonMask" data-node-id="I120:317798;201:19996">
      <div className="bg-[#f02da1] h-[40px] relative rounded-[24px] shrink-0 w-full" data-name="Button/Primary" data-node-id="I120:317798;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[#0a0b10] text-[17px] text-center whitespace-nowrap" data-node-id="I120:317798;13:7671;52:155568">
              Discover the vision
            </p>
            <div aria-hidden className="relative shrink-0 size-[14px]" role="presentation" data-name="Icon" data-node-id="I120:317798;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I120:317798;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="13.8081" preserveAspectRatio="none" viewBox="0 0 13.8072 13.8081" width="13.8072">
                  <path d="M13.8063 0L13.8072 11.9193H11.3022L11.303 4.27537L1.77031 13.8081L0 12.0378L9.53444 2.50333L1.88701 2.50419L1.88787 0H13.8063Z" fill="#0A0B10" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImageContainerTablet3() {
  return (
    <div className="h-[300px] relative shrink-0 w-full" data-name="Image Container" data-node-id="I120:317798;203:38102">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-end p-[16px] relative size-full">
          <div className="absolute bg-[#0a0b10] inset-0 opacity-88 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I120:317798;60:726019">
            <AnimatedGrid grid="nebulae">
              <img loading="lazy" decoding="async" alt="Nebulae visual identity detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage3} />
            </AnimatedGrid>
            <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#0a0b10] to-[90%]" data-name="gradient" data-node-id="I120:317798;60:726019;417:37389" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerTablet3() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip relative rounded-[32px] shrink-0 w-full z-[3]" data-name="Container" data-node-id="I120:317798;190:81801">
      <ImageContainerTablet3 />
      <HeaderTablet3 />
      <ButtonMaskTablet3 />
    </div>
  );
}

function CardTablet3() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pt-[16px] relative shrink-0 w-full z-[1]" data-name="Card" data-node-id="I120:317798;231:27304">
      <ContainerTablet3 />
      <div className="absolute inset-0 opacity-8 rounded-[32px] z-[2]" data-name="Stroke" data-node-id="I120:317798;111:255027">
        <div aria-hidden className="absolute border-3 border-[#f02da1] border-solid inset-0 pointer-events-none rounded-[32px]" />
      </div>
      <div className="absolute bg-[#131320] inset-0 rounded-[32px] z-[1]" data-name="Background" data-node-id="I120:317798;111:255026" />
    </div>
  );
}

function TitleTablet4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Title" data-node-id="I61:771520;187:99040">
      <h2 className="block leading-[27px] relative shrink-0 text-[#ff4747] text-[17px] w-full" data-node-id="I61:771520;13:7656">
        Portuguese Resuscitation Council
      </h2>
      <h3 className="block leading-[52px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[48px] w-full" data-node-id="I61:771520;13:7657">
        A life-saving mission evolved into trusted public identity
      </h3>
    </div>
  );
}

function TagsTablet4() {
  return (
    <div className="content-start flex flex-wrap gap-[4px_12px] items-start justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I61:771520;187:99098">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I61:771520;187:99099">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I61:771520;187:99099;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I61:771520;187:99100">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I61:771520;187:99100;26:121536">
              Web UX
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I61:771520;187:99101">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I61:771520;187:99101;26:121536">
              Healthcare
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderTablet4() {
  return (
    <div className="max-w-[624px] relative shrink-0 w-full" data-name="Header" data-node-id="I61:771520;13:7655">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[inherit] pt-[16px] px-[16px] relative size-full">
          <TitleTablet4 />
          <TagsTablet4 />
        </div>
      </div>
    </div>
  );
}

function ButtonMaskTablet4() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full z-[2]" data-name="ButtonMask" data-node-id="I61:771520;201:19996">
      <div className="bg-[#ff4747] h-[40px] relative rounded-[24px] shrink-0 w-full" data-name="Button/Primary" data-node-id="I61:771520;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[#120d0d] text-[17px] text-center whitespace-nowrap" data-node-id="I61:771520;13:7671;52:155568">
              See the impact
            </p>
            <div aria-hidden className="relative shrink-0 size-[14px]" role="presentation" data-name="Icon" data-node-id="I61:771520;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I61:771520;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="13.8081" preserveAspectRatio="none" viewBox="0 0 13.8072 13.8081" width="13.8072">
                  <path d="M13.8063 0L13.8072 11.9193H11.3022L11.303 4.27537L1.77031 13.8081L0 12.0378L9.53444 2.50333L1.88701 2.50419L1.88787 0H13.8063Z" fill="#120D0D" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImageContainerTablet4() {
  return (
    <div className="h-[300px] relative shrink-0 w-full" data-name="Image Container" data-node-id="I61:771520;203:38102">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-end p-[16px] relative size-full">
          <div className="absolute bg-[#120d0d] inset-0 opacity-88 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I61:771520;60:726019">
            <AnimatedGrid grid="cpr">
              <img loading="lazy" decoding="async" alt="CPR branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage4} />
            </AnimatedGrid>
            <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#120d0d] to-[90%]" data-name="gradient" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerTablet4() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip relative rounded-[32px] shrink-0 w-full z-[3]" data-name="Container" data-node-id="I61:771520;190:81801">
      <ImageContainerTablet4 />
      <HeaderTablet4 />
      <ButtonMaskTablet4 />
    </div>
  );
}

function CardTablet4() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pt-[16px] relative shrink-0 w-full z-[1]" data-name="Card" data-node-id="I61:771520;231:27304">
      <ContainerTablet4 />
      <div className="absolute inset-0 opacity-8 rounded-[32px] z-[2]" data-name="Stroke" data-node-id="I61:771520;111:255027">
        <div aria-hidden className="absolute border-3 border-[#ff4747] border-solid inset-0 pointer-events-none rounded-[32px]" />
      </div>
      <div className="absolute bg-[#1d1616] inset-0 rounded-[32px] z-[1]" data-name="Background" data-node-id="I61:771520;111:255026" />
    </div>
  );
}

function TitleTablet5() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Title" data-node-id="I159:24186;187:99040">
      <h2 className="block leading-[27px] relative shrink-0 text-[#5295ff] text-[17px] w-full" data-node-id="I159:24186;13:7656">{`Slägen & Zonen`}</h2>
      <h3 className="block leading-[52px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[48px] w-full" data-node-id="I159:24186;13:7657">
        Bespoke tailoring reborn as modern executive menswear
      </h3>
    </div>
  );
}

function TagsTablet5() {
  return (
    <div className="content-start flex flex-wrap gap-[4px_12px] items-start justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I159:24186;187:99098">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I159:24186;187:99099">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I159:24186;187:99099;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I159:24186;187:99100">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I159:24186;187:99100;26:121536">
              Web UX
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I159:24186;187:99101">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I159:24186;187:99101;26:121536">
              Fashion
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderTablet5() {
  return (
    <div className="max-w-[624px] relative shrink-0 w-full" data-name="Header" data-node-id="I159:24186;13:7655">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[inherit] pt-[16px] px-[16px] relative size-full">
          <TitleTablet5 />
          <TagsTablet5 />
        </div>
      </div>
    </div>
  );
}

function ButtonMaskTablet5() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full z-[2]" data-name="ButtonMask" data-node-id="I159:24186;201:19996">
      <div className="bg-[#5295ff] h-[40px] relative rounded-[24px] shrink-0 w-full" data-name="Button/Primary" data-node-id="I159:24186;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[#090c10] text-[17px] text-center whitespace-nowrap" data-node-id="I159:24186;13:7671;52:155568">
              Explore the brand
            </p>
            <div aria-hidden className="relative shrink-0 size-[14px]" role="presentation" data-name="Icon" data-node-id="I159:24186;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I159:24186;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="13.8081" preserveAspectRatio="none" viewBox="0 0 13.8072 13.8081" width="13.8072">
                  <path d="M13.8063 0L13.8072 11.9193H11.3022L11.303 4.27537L1.77031 13.8081L0 12.0378L9.53444 2.50333L1.88701 2.50419L1.88787 0H13.8063Z" fill="#090C10" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImageContainerTablet5() {
  return (
    <div className="h-[300px] relative shrink-0 w-full" data-name="Image Container" data-node-id="I159:24186;203:38102">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-end p-[16px] relative size-full">
          <div className="absolute bg-[#090c10] inset-0 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I159:24186;60:726019">
            <AnimatedGrid grid="slagen">
              <img loading="lazy" decoding="async" alt="Slagen and Zonen branding detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage5} />
            </AnimatedGrid>
            <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#090c10] to-[90%]" data-name="gradient" data-node-id="I159:24186;60:726019;417:37403" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerTablet5() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip relative rounded-[32px] shrink-0 w-full z-[3]" data-name="Container" data-node-id="I159:24186;190:81801">
      <ImageContainerTablet5 />
      <HeaderTablet5 />
      <ButtonMaskTablet5 />
    </div>
  );
}

function CardTablet5() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pt-[16px] relative shrink-0 w-full z-[1]" data-name="Card" data-node-id="I159:24186;231:27304">
      <ContainerTablet5 />
      <div className="absolute inset-0 opacity-8 rounded-[32px] z-[2]" data-name="Stroke" data-node-id="I159:24186;111:255027">
        <div aria-hidden className="absolute border-3 border-[#5295ff] border-solid inset-0 pointer-events-none rounded-[32px]" />
      </div>
      <div className="absolute bg-[#131820] inset-0 rounded-[32px] z-[1]" data-name="Background" data-node-id="I159:24186;111:255026" />
    </div>
  );
}

function ListTablet() {
  return (
    <main id="main-content" className="bg-[#050505] content-stretch cursor-pointer flex flex-col items-center relative shrink-0 w-full z-[2] outline-none" tabIndex={-1} data-name="List" data-node-id="17:47372">
      <a className="max-w-[1000px] relative rounded-[32px] shrink-0 w-full" href="/eco-economia-online" target="_self" data-name="Case Study Card" data-node-id="97:47406">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[32px] relative size-full">
            <CardTablet />
          </div>
        </div>
      </a>
      <a className="max-w-[1000px] relative rounded-[32px] shrink-0 w-full" href="/osm-the-art-of-engineering" target="_self" data-name="Case Study Card" data-node-id="97:47852">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[32px] relative size-full">
            <CardTablet1 />
          </div>
        </div>
      </a>
      <a className="max-w-[1000px] relative rounded-[32px] shrink-0 w-full" href="/smartspanner" target="_self" data-name="Case Study Card" data-node-id="59:583286">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[32px] relative size-full">
            <CardTablet2 />
          </div>
        </div>
      </a>
      <a className="max-w-[1000px] relative rounded-[32px] shrink-0 w-full" href="/nebulae-software" target="_self" data-name="Case Study Card" data-node-id="120:317798">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[32px] relative size-full">
            <CardTablet3 />
          </div>
        </div>
      </a>
      <a className="max-w-[1000px] relative rounded-[32px] shrink-0 w-full" href="/cpr-portuguese-resuscitation-council" target="_self" data-name="Case Study Card" data-node-id="61:771520">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[32px] relative size-full">
            <CardTablet4 />
          </div>
        </div>
      </a>
      <a className="max-w-[1000px] relative rounded-[32px] shrink-0 w-full" href="/slagen-and-zonen" target="_self" data-name="Case Study Card" data-node-id="159:24186">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[32px] relative size-full">
            <CardTablet5 />
          </div>
        </div>
      </a>
    </main>
  );
}

function VideoBackgroundTablet() {
  return (
    <div className="absolute h-[4377px] inset-[1px_0_0_0] pointer-events-none" data-node-id="484:27337">
      <div aria-hidden className="block h-[720px] pointer-events-none sticky top-0 z-[1]" role="presentation" tabIndex={-1} data-name="Video Background"><PortfolioVideo assetId="d819a86ac372e3cbc4ac9cbf0a3d5dab8bb0d75e" decorative /></div>
    </div>
  );
}

function TabletTablet() {
  return (
    <div className="bg-[#050505] content-stretch flex flex-col isolate items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-14_8934" data-height="4378" data-name="Tablet" data-node-id="14:8934" data-width="720">
      <HomeHeader />
      <ListTablet />
      <VideoBackgroundTablet />
    </div>
  );
}

function YearLaptop() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Manrope:Regular',sans-serif] font-[650] items-center justify-between leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] text-center w-[1469px] whitespace-nowrap" data-name="Year" data-node-id="I2190:81184;2188:47845">
      <p className="opacity-72 relative shrink-0" data-node-id="I2190:81184;2189:68301">
        2006
      </p>
      <p className="opacity-72 relative shrink-0" data-node-id="I2190:81184;2189:68289">
        2011
      </p>
      <p className="opacity-72 relative shrink-0" data-node-id="I2190:81184;2189:68292">
        2016
      </p>
      <p className="opacity-72 relative shrink-0" data-node-id="I2190:81184;2189:68295">
        2021
      </p>
      <p className="opacity-72 relative shrink-0" data-node-id="I2190:81184;2189:68298">
        2026
      </p>
    </div>
  );
}

function Frame31Laptop() {
  return (
    <div className="content-stretch flex gap-px items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="I2190:81184;2188:17527">
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81184;2190:95058">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] text-center whitespace-nowrap">2</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="bg-[#fc7146] h-[12px] relative rounded-bl-[2px] rounded-br-[2px] rounded-tl-[2px] rounded-tr-[8px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81184;2188:17613">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <div className="bg-[#e342ff] h-[12px] relative rounded-bl-[2px] rounded-br-[2px] rounded-tl-[8px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81184;2188:17573">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col items-center justify-center relative size-full" />
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81184;2190:95143">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] text-center whitespace-nowrap">2</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <div className="bg-[#5295ff] h-[12px] relative rounded-bl-[2px] rounded-br-[2px] rounded-tl-[2px] rounded-tr-[8px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81184;2188:17929">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81184;2190:95183">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] text-center whitespace-nowrap">2</p>
        </div>
      </div>
      <div className="bg-[#fc7146] h-[12px] relative rounded-bl-[2px] rounded-br-[2px] rounded-tl-[8px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81184;2188:17939">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81184;2190:95223">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] text-center whitespace-nowrap">2</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
    </div>
  );
}

function Frame38Laptop() {
  return (
    <div className="content-stretch flex gap-px items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="I2190:81184;2188:45246">
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <div className="flex h-[11px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81184;2190:95069">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <div className="flex h-[11px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81184;2190:95142">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <div className="flex h-[11px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81184;2190:95182">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <div className="flex h-[11px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81184;2190:95222">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
    </div>
  );
}

function Frame37Laptop() {
  return (
    <div className="content-stretch flex gap-px items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="I2190:81184;2188:44323">
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <div className="flex h-[11px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81184;2190:95080">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="flex h-[11px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81184;2190:95144">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <div className="flex h-[11px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81184;2190:95184">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <div className="flex h-[11px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81184;2190:95224">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
    </div>
  );
}

function Frame39Laptop() {
  return (
    <div className="content-stretch flex gap-px items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="I2190:81184;2190:90335">
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81184;2190:95091">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">6</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="bg-[#5295ff] h-[12px] relative rounded-bl-[2px] rounded-br-[8px] rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81184;2190:90365">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <div className="bg-[#e342ff] h-[12px] relative rounded-bl-[8px] rounded-br-[2px] rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81184;2190:90366">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col items-center justify-center relative size-full" />
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81184;2190:95145">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">6</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="bg-[#fc7146] h-[12px] relative rounded-bl-[2px] rounded-br-[8px] rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81184;2190:90393">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81184;2190:95185">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">6</p>
        </div>
      </div>
      <div className="bg-[#fc7146] h-[12px] relative rounded-bl-[8px] rounded-br-[2px] rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81184;2190:90394">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81184;2190:95225">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">6</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
    </div>
  );
}

function DotsLaptop() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-center overflow-clip relative rounded-[8px] shrink-0 w-[1469px]" data-name="Dots" data-node-id="I2190:81184;2189:59874">
      <Frame31Laptop />
      <Frame38Laptop />
      <Frame37Laptop />
      <Frame39Laptop />
    </div>
  );
}

function LegendLaptop() {
  return (
    <div className="content-stretch flex gap-[32px] items-center justify-center relative shrink-0 w-[1469px]" data-name="Legend" data-node-id="I2190:81184;2188:21499">
      <div className="bg-[#353535] flex-[1_0_0] h-[2px] min-w-px relative rounded-[6px]" data-name="line" data-node-id="I2190:81184;2189:68629" />
      <div className="relative shrink-0" data-name="timeline/category/full" data-node-id="I2190:81184;2188:21479">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <div className="bg-[#e342ff] relative rounded-[2px] shrink-0 size-[10px]" data-name="timeline/category/symbol" data-node-id="I2190:81184;2188:21479;2188:21384">
              <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex flex-col items-center justify-center relative size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] whitespace-nowrap" data-node-id="I2190:81184;2188:21479;2188:21392">
              UI/UX
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="timeline/category/full" data-node-id="I2190:81184;2188:21459">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <div className="bg-[#5295ff] relative rounded-[2px] shrink-0 size-[10px]" data-name="timeline/category/symbol" data-node-id="I2190:81184;2188:21459;2188:21384">
              <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center relative size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] whitespace-nowrap" data-node-id="I2190:81184;2188:21459;2188:21392">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="timeline/category/full" data-node-id="I2190:81184;2188:21400">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <div className="bg-[#fc7146] relative rounded-[1.667px] shrink-0 size-[10px]" data-name="timeline/category/symbol" data-node-id="I2190:81184;2188:21400;2188:21384">
              <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center relative size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] whitespace-nowrap" data-node-id="I2190:81184;2188:21400;2188:21392">
              Product
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="timeline/category/full" data-node-id="I2190:81184;2188:21563">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <div className="bg-[#29cf29] relative rounded-[2px] shrink-0 size-[10px]" data-name="timeline/category/symbol" data-node-id="I2190:81184;2188:21563;2188:21384">
              <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center relative size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] whitespace-nowrap" data-node-id="I2190:81184;2188:21563;2188:21392">
              Systems
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="timeline/category/full" data-node-id="I2190:81184;2188:21588">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <div className="bg-[#f6c23d] relative rounded-[2px] shrink-0 size-[10px]" data-name="timeline/category/symbol" data-node-id="I2190:81184;2188:21588;2188:21384">
              <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center relative size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] whitespace-nowrap" data-node-id="I2190:81184;2188:21588;2188:21392">
              AI
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#353535] flex-[1_0_0] h-[2px] min-w-px relative rounded-[6px]" data-name="line" data-node-id="I2190:81184;2189:68635" />
    </div>
  );
}

function TimelineDefaultLaptop() {
  return (
    <div className="bg-[#050505] relative shrink-0 w-full z-[4]" data-name="timeline/Default" data-node-id="2190:81184">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-center flex flex-col flex-wrap gap-[16px] items-center justify-center pb-[40px] px-[40px] relative size-full">
          <YearLaptop />
          <DotsLaptop />
          <LegendLaptop />
        </div>
      </div>
    </div>
  );
}

function ImageContainerLaptop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[408px] items-start min-w-px overflow-hidden pb-[72px] relative rounded-[16px]" data-name="Image Container" data-node-id="I97:47405;161:24720">
      <div className="absolute bg-[#090c09] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I97:47405;161:26522">
        <AnimatedGrid grid="eco">
          <img alt="ECO system and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage} />
        </AnimatedGrid>
      </div>
    </div>
  );
}

function TitleLaptop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I97:47405;187:98994">
      <h2 className="block leading-[26px] relative shrink-0 text-[#18d818] text-[18px] whitespace-nowrap" data-node-id="I97:47405;23:3011">
        ECO - Economia Online
      </h2>
      <h3 className="block leading-[64px] max-w-[820px] min-w-full relative shrink-0 text-[#ffffffe0] text-[55px] w-[min-content]" data-node-id="I97:47405;1:61">{`Portugal's first mobile-native platform reshaping financial news`}</h3>
    </div>
  );
}

function TagsLaptop() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Tags" data-node-id="I97:47405;187:87440">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47405;187:87305">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I97:47405;187:87305;26:121536">
              Design System
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47405;187:87350">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I97:47405;187:87350;26:121536">
              Product UX
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47405;187:87395">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I97:47405;187:87395;26:121536">
              Editorial
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderLaptop() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[820px] relative shrink-0 w-full" data-name="Header" data-node-id="I97:47405;4:215">
      <TitleLaptop />
      <TagsLaptop />
    </div>
  );
}

function ButtonMaskLaptop() {
  return (
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-hidden relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I97:47405;163:51263">
      <div className="bg-[#18d818] h-[48px] relative rounded-[32px] shrink-0" data-name="Button/Primary" data-node-id="I97:47405;6:661">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#090c09] text-[18px] text-center whitespace-nowrap" data-node-id="I97:47405;6:661;52:155568">
              See the product
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I97:47405;6:661;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I97:47405;6:661;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#090C09" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentLaptop1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[408px] min-w-[640px] relative" data-name="Content" data-node-id="I97:47405;1:59">
      <HeaderLaptop />
      <ButtonMaskLaptop />
    </div>
  );
}

function ContainerLaptop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[72px] items-center justify-center max-w-[1200px] min-w-px relative z-[2]" data-name="Container" data-node-id="I97:47405;190:81417">
      <ImageContainerLaptop />
      <ContentLaptop1 />
    </div>
  );
}

function TitleLaptop1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I97:47851;432:79515">
      <h2 className="block leading-[26px] relative shrink-0 text-[#ff4747] text-[18px] whitespace-nowrap" data-node-id="I97:47851;432:79516">
        OSM - The Art of Engineering
      </h2>
      <h3 className="block leading-[64px] max-w-[820px] min-w-full relative shrink-0 text-[#ffffffe0] text-[55px] w-[min-content]" data-node-id="I97:47851;432:79517">
        Engineering heritage redesigned into an industrial reference
      </h3>
    </div>
  );
}

function TagsLaptop1() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Tags" data-node-id="I97:47851;432:79519">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47851;432:79520">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I97:47851;432:79520;26:121536">
              Design System
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47851;432:79521">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I97:47851;432:79521;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47851;432:79522">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I97:47851;432:79522;26:121536">
              Industrial
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderLaptop1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[820px] relative shrink-0 w-full" data-name="Header" data-node-id="I97:47851;432:79514">
      <TitleLaptop1 />
      <TagsLaptop1 />
    </div>
  );
}

function ButtonMaskLaptop1() {
  return (
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-hidden relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I97:47851;432:79523">
      <div className="bg-[#ff4747] h-[48px] relative rounded-[32px] shrink-0" data-name="Button/Primary" data-node-id="I97:47851;432:79524">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#120d0d] text-[18px] text-center whitespace-nowrap" data-node-id="I97:47851;432:79524;52:155568">
              Inside the rebrand
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I97:47851;432:79524;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I97:47851;432:79524;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#120D0D" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentLaptop2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[408px] min-w-[640px] relative" data-name="Content" data-node-id="I97:47851;432:79513">
      <HeaderLaptop1 />
      <ButtonMaskLaptop1 />
    </div>
  );
}

function ImageContainerLaptop1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[408px] items-start min-w-px overflow-hidden pb-[72px] relative rounded-[16px]" data-name="Image Container" data-node-id="I97:47851;432:79511">
      <div className="absolute bg-[#120d0d] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I97:47851;432:79512">
        <AnimatedGrid grid="osm">
          <img loading="lazy" decoding="async" alt="OSM system and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage1} />
        </AnimatedGrid>
      </div>
    </div>
  );
}

function ContainerLaptop1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[72px] items-center justify-center max-w-[1200px] min-w-px relative z-[2]" data-name="Container" data-node-id="I97:47851;432:79510">
      <ContentLaptop2 />
      <ImageContainerLaptop1 />
    </div>
  );
}

function ImageContainerLaptop2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[408px] items-start min-w-px overflow-hidden pb-[72px] relative rounded-[16px]" data-name="Image Container" data-node-id="I59:583285;161:24720">
      <div className="absolute bg-[#0e0d0b] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I59:583285;161:26522">
        <AnimatedGrid grid="smartspanner">
          <img loading="lazy" decoding="async" alt="Smartspanner branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage2} />
        </AnimatedGrid>
      </div>
    </div>
  );
}

function TitleLaptop2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I59:583285;187:98994">
      <h2 className="block leading-[26px] relative shrink-0 text-[#ffb92e] text-[18px] whitespace-nowrap" data-node-id="I59:583285;23:3011">
        Smartspanner
      </h2>
      <h3 className="block leading-[64px] max-w-[820px] min-w-full relative shrink-0 text-[#ffffffe0] text-[55px] w-[min-content]" data-node-id="I59:583285;1:61">
        Proactive maintenance tools designed for global operations
      </h3>
    </div>
  );
}

function TagsLaptop2() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Tags" data-node-id="I59:583285;187:87440">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:583285;187:87305">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I59:583285;187:87305;26:121536">
              Design System
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:583285;187:87350">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I59:583285;187:87350;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:583285;187:87395">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I59:583285;187:87395;26:121536">
              SaaS
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderLaptop2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[820px] relative shrink-0 w-full" data-name="Header" data-node-id="I59:583285;4:215">
      <TitleLaptop2 />
      <TagsLaptop2 />
    </div>
  );
}

function ButtonMaskLaptop2() {
  return (
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-hidden relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I59:583285;163:51263">
      <div className="bg-[#ffb92e] h-[48px] relative rounded-[32px] shrink-0" data-name="Button/Primary" data-node-id="I59:583285;6:661">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#0e0d0b] text-[18px] text-center whitespace-nowrap" data-node-id="I59:583285;6:661;52:155568">
              Explore the experience
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I59:583285;6:661;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I59:583285;6:661;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#0E0D0B" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentLaptop3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[408px] min-w-[640px] relative" data-name="Content" data-node-id="I59:583285;1:59">
      <HeaderLaptop2 />
      <ButtonMaskLaptop2 />
    </div>
  );
}

function ContainerLaptop2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[72px] items-center justify-center max-w-[1200px] min-w-px relative z-[2]" data-name="Container" data-node-id="I59:583285;190:81417">
      <ImageContainerLaptop2 />
      <ContentLaptop3 />
    </div>
  );
}

function TitleLaptop3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I120:317797;432:79515">
      <h2 className="block leading-[26px] relative shrink-0 text-[#f02da1] text-[18px] whitespace-nowrap" data-node-id="I120:317797;432:79516">
        Nebulae Software
      </h2>
      <h3 className="block leading-[64px] max-w-[820px] min-w-full relative shrink-0 text-[#ffffffe0] text-[55px] w-[min-content]" data-node-id="I120:317797;432:79517">
        Cloud software partner branded for startup transformation
      </h3>
    </div>
  );
}

function TagsLaptop3() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Tags" data-node-id="I120:317797;432:79519">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I120:317797;432:79520">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I120:317797;432:79520;26:121536">
              Identity System
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I120:317797;432:79521">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I120:317797;432:79521;26:121536">
              Art Direction
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I120:317797;432:79522">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I120:317797;432:79522;26:121536">
              Technology
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderLaptop3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[820px] relative shrink-0 w-full" data-name="Header" data-node-id="I120:317797;432:79514">
      <TitleLaptop3 />
      <TagsLaptop3 />
    </div>
  );
}

function ButtonMaskLaptop3() {
  return (
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-hidden relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I120:317797;432:79523">
      <div className="bg-[#f02da1] h-[48px] relative rounded-[32px] shrink-0" data-name="Button/Primary" data-node-id="I120:317797;432:79524">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#0a0b10] text-[18px] text-center whitespace-nowrap" data-node-id="I120:317797;432:79524;52:155568">
              Discover the vision
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I120:317797;432:79524;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I120:317797;432:79524;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#0A0B10" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentLaptop4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[408px] min-w-[640px] relative" data-name="Content" data-node-id="I120:317797;432:79513">
      <HeaderLaptop3 />
      <ButtonMaskLaptop3 />
    </div>
  );
}

function ImageContainerLaptop3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[408px] items-start min-w-px overflow-hidden pb-[72px] relative rounded-[16px]" data-name="Image Container" data-node-id="I120:317797;432:79511">
      <div className="absolute bg-[#0a0b10] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I120:317797;432:79512">
        <AnimatedGrid grid="nebulae">
          <img loading="lazy" decoding="async" alt="Nebulae visual identity detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage3} />
        </AnimatedGrid>
      </div>
    </div>
  );
}

function ContainerLaptop3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[72px] items-center justify-center max-w-[1200px] min-w-px relative z-[2]" data-name="Container" data-node-id="I120:317797;432:79510">
      <ContentLaptop4 />
      <ImageContainerLaptop3 />
    </div>
  );
}

function ImageContainerLaptop4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[408px] items-start min-w-px overflow-hidden pb-[72px] relative rounded-[16px]" data-name="Image Container" data-node-id="I61:771521;161:24720">
      <div className="absolute bg-[#120d0d] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I61:771521;161:26522">
        <AnimatedGrid grid="cpr">
          <img loading="lazy" decoding="async" alt="CPR branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage4} />
        </AnimatedGrid>
      </div>
    </div>
  );
}

function TitleLaptop4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I61:771521;187:98994">
      <h2 className="block leading-[26px] relative shrink-0 text-[#ff4747] text-[18px] whitespace-nowrap" data-node-id="I61:771521;23:3011">
        Portuguese Resuscitation Council
      </h2>
      <h3 className="block leading-[64px] max-w-[820px] min-w-full relative shrink-0 text-[#ffffffe0] text-[55px] w-[min-content]" data-node-id="I61:771521;1:61">
        A life-saving mission evolved into trusted public identity
      </h3>
    </div>
  );
}

function TagsLaptop4() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Tags" data-node-id="I61:771521;187:87440">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I61:771521;187:87305">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I61:771521;187:87305;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I61:771521;187:87350">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I61:771521;187:87350;26:121536">
              Web UX
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I61:771521;187:87395">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I61:771521;187:87395;26:121536">
              Healthcare
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderLaptop4() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[820px] relative shrink-0 w-full" data-name="Header" data-node-id="I61:771521;4:215">
      <TitleLaptop4 />
      <TagsLaptop4 />
    </div>
  );
}

function ButtonMaskLaptop4() {
  return (
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-hidden relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I61:771521;163:51263">
      <div className="bg-[#ff4747] h-[48px] relative rounded-[32px] shrink-0" data-name="Button/Primary" data-node-id="I61:771521;6:661">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#120d0d] text-[18px] text-center whitespace-nowrap" data-node-id="I61:771521;6:661;52:155568">
              See the impact
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I61:771521;6:661;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I61:771521;6:661;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#120D0D" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentLaptop5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[408px] min-w-[640px] relative" data-name="Content" data-node-id="I61:771521;1:59">
      <HeaderLaptop4 />
      <ButtonMaskLaptop4 />
    </div>
  );
}

function ContainerLaptop4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[72px] items-center justify-center max-w-[1200px] min-w-px relative z-[2]" data-name="Container" data-node-id="I61:771521;190:81417">
      <ImageContainerLaptop4 />
      <ContentLaptop5 />
    </div>
  );
}

function TitleLaptop5() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I159:24185;432:79515">
      <h2 className="block leading-[26px] relative shrink-0 text-[#5295ff] text-[18px] whitespace-nowrap" data-node-id="I159:24185;432:79516">{`Slägen & Zonen`}</h2>
      <h3 className="block leading-[64px] max-w-[820px] min-w-full relative shrink-0 text-[#ffffffe0] text-[55px] w-[min-content]" data-node-id="I159:24185;432:79517">
        Bespoke tailoring reborn as modern executive menswear
      </h3>
    </div>
  );
}

function TagsLaptop5() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Tags" data-node-id="I159:24185;432:79519">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I159:24185;432:79520">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I159:24185;432:79520;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I159:24185;432:79521">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I159:24185;432:79521;26:121536">
              Web UX
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I159:24185;432:79522">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I159:24185;432:79522;26:121536">
              Fashion
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderLaptop5() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[820px] relative shrink-0 w-full" data-name="Header" data-node-id="I159:24185;432:79514">
      <TitleLaptop5 />
      <TagsLaptop5 />
    </div>
  );
}

function ButtonMaskLaptop5() {
  return (
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-hidden relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I159:24185;432:79523">
      <div className="bg-[#5295ff] h-[48px] relative rounded-[32px] shrink-0" data-name="Button/Primary" data-node-id="I159:24185;432:79524">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#090c10] text-[18px] text-center whitespace-nowrap" data-node-id="I159:24185;432:79524;52:155568">
              Explore the brand
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I159:24185;432:79524;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I159:24185;432:79524;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#090C10" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentLaptop6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[408px] min-w-[640px] relative" data-name="Content" data-node-id="I159:24185;432:79513">
      <HeaderLaptop5 />
      <ButtonMaskLaptop5 />
    </div>
  );
}

function ImageContainerLaptop5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[408px] items-start min-w-px overflow-hidden pb-[72px] relative rounded-[16px]" data-name="Image Container" data-node-id="I159:24185;432:79511">
      <div className="absolute bg-[#090c10] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I159:24185;432:79512">
        <AnimatedGrid grid="slagen">
          <img loading="lazy" decoding="async" alt="Slagen and Zonen branding detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage5} />
        </AnimatedGrid>
      </div>
    </div>
  );
}

function ContainerLaptop5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[72px] items-center justify-center max-w-[1200px] min-w-px relative z-[2]" data-name="Container" data-node-id="I159:24185;432:79510">
      <ContentLaptop6 />
      <ImageContainerLaptop5 />
    </div>
  );
}

function ListLaptop() {
  return (
    <main id="main-content" className="bg-[#050505] content-stretch cursor-pointer flex flex-col items-center relative shrink-0 w-full z-[2] outline-none" tabIndex={-1} data-name="List" data-node-id="17:47373">
      <a className="relative rounded-[32px] shrink-0 w-full" href="/eco-economia-online" target="_self" data-name="Case Study Card" data-node-id="97:47405">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center px-[64px] py-[var(--section-space)] relative size-full">
            <ContainerLaptop />
            <div className="absolute bg-[#0f150f] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I97:47405;111:252952" />
          </div>
        </div>
      </a>
      <a className="relative rounded-[32px] shrink-0 w-full" href="/osm-the-art-of-engineering" target="_self" data-name="Case Study Card" data-node-id="97:47851">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center px-[64px] py-[var(--section-space)] relative size-full">
            <ContainerLaptop1 />
            <div className="absolute bg-[#1d1616] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I97:47851;432:79525" />
          </div>
        </div>
      </a>
      <a className="relative rounded-[32px] shrink-0 w-full" href="/smartspanner" target="_self" data-name="Case Study Card" data-node-id="59:583285">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center px-[64px] py-[var(--section-space)] relative size-full">
            <ContainerLaptop2 />
            <div className="absolute bg-[#171512] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I59:583285;111:252952" />
          </div>
        </div>
      </a>
      <a className="relative rounded-[32px] shrink-0 w-full" href="/nebulae-software" target="_self" data-name="Case Study Card" data-node-id="120:317797">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center px-[64px] py-[var(--section-space)] relative size-full">
            <ContainerLaptop3 />
            <div className="absolute bg-[#131320] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I120:317797;432:79525" />
          </div>
        </div>
      </a>
      <a className="relative rounded-[32px] shrink-0 w-full" href="/cpr-portuguese-resuscitation-council" target="_self" data-name="Case Study Card" data-node-id="61:771521">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center px-[64px] py-[var(--section-space)] relative size-full">
            <ContainerLaptop4 />
            <div className="absolute bg-[#1d1616] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I61:771521;111:252952" />
          </div>
        </div>
      </a>
      <a className="relative rounded-[32px] shrink-0 w-full" href="/slagen-and-zonen" target="_self" data-name="Case Study Card" data-node-id="159:24185">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center px-[64px] py-[var(--section-space)] relative size-full">
            <ContainerLaptop5 />
            <div className="absolute bg-[#131820] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I159:24185;432:79525" />
          </div>
        </div>
      </a>
    </main>
  );
}

function VideoBackgroundLaptop() {
  return (
    <div className="absolute h-[4187px] inset-[1px_0_0_0] pointer-events-none" data-node-id="484:27336">
      <div aria-hidden className="block h-[720px] pointer-events-none sticky top-0 z-[1]" role="presentation" tabIndex={-1} data-name="Video Background"><PortfolioVideo assetId="d819a86ac372e3cbc4ac9cbf0a3d5dab8bb0d75e" decorative /></div>
    </div>
  );
}

function LaptopLaptop() {
  return (
    <div className="bg-[#050505] content-stretch flex flex-col isolate items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-13_7477" data-height="4188" data-name="Laptop" data-node-id="13:7477" data-width="1140">
      <HomeHeader />
      <ListLaptop />
      <VideoBackgroundLaptop />
    </div>
  );
}

function YearDesktop() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Manrope:Regular',sans-serif] font-[650] items-center justify-between leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] text-center w-[1469px] whitespace-nowrap" data-name="Year" data-node-id="I2190:81183;2188:47845">
      <p className="opacity-72 relative shrink-0" data-node-id="I2190:81183;2189:68301">
        2006
      </p>
      <p className="opacity-72 relative shrink-0" data-node-id="I2190:81183;2189:68289">
        2011
      </p>
      <p className="opacity-72 relative shrink-0" data-node-id="I2190:81183;2189:68292">
        2016
      </p>
      <p className="opacity-72 relative shrink-0" data-node-id="I2190:81183;2189:68295">
        2021
      </p>
      <p className="opacity-72 relative shrink-0" data-node-id="I2190:81183;2189:68298">
        2026
      </p>
    </div>
  );
}

function Frame31Desktop() {
  return (
    <div className="content-stretch flex gap-px items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="I2190:81183;2188:17527">
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81183;2190:95058">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] text-center whitespace-nowrap">2</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="bg-[#fc7146] h-[12px] relative rounded-bl-[2px] rounded-br-[2px] rounded-tl-[2px] rounded-tr-[8px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81183;2188:17613">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <div className="bg-[#e342ff] h-[12px] relative rounded-bl-[2px] rounded-br-[2px] rounded-tl-[8px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81183;2188:17573">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col items-center justify-center relative size-full" />
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81183;2190:95143">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] text-center whitespace-nowrap">2</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <div className="bg-[#5295ff] h-[12px] relative rounded-bl-[2px] rounded-br-[2px] rounded-tl-[2px] rounded-tr-[8px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81183;2188:17929">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81183;2190:95183">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] text-center whitespace-nowrap">2</p>
        </div>
      </div>
      <div className="bg-[#fc7146] h-[12px] relative rounded-bl-[2px] rounded-br-[2px] rounded-tl-[8px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81183;2188:17939">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81183;2190:95223">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] text-center whitespace-nowrap">2</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
    </div>
  );
}

function Frame38Desktop() {
  return (
    <div className="content-stretch flex gap-px items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="I2190:81183;2188:45246">
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <div className="flex h-[11px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81183;2190:95069">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <div className="flex h-[11px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81183;2190:95142">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <div className="flex h-[11px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81183;2190:95182">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <div className="flex h-[11px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81183;2190:95222">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
    </div>
  );
}

function Frame37Desktop() {
  return (
    <div className="content-stretch flex gap-px items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="I2190:81183;2188:44323">
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <div className="flex h-[11px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81183;2190:95080">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="flex h-[11px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81183;2190:95144">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <div className="flex h-[11px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81183;2190:95184">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <div className="flex h-[11px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81183;2190:95224">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">0</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
    </div>
  );
}

function Frame39Desktop() {
  return (
    <div className="content-stretch flex gap-px items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="I2190:81183;2190:90335">
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81183;2190:95091">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">6</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="bg-[#5295ff] h-[12px] relative rounded-bl-[2px] rounded-br-[8px] rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81183;2190:90365">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <div className="bg-[#e342ff] h-[12px] relative rounded-bl-[8px] rounded-br-[2px] rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81183;2190:90366">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col items-center justify-center relative size-full" />
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81183;2190:95145">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">6</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="bg-[#fc7146] h-[12px] relative rounded-bl-[2px] rounded-br-[8px] rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81183;2190:90393">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81183;2190:95185">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">6</p>
        </div>
      </div>
      <div className="bg-[#fc7146] h-[12px] relative rounded-bl-[8px] rounded-br-[2px] rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[27px]" data-name="timeline/category/symbol" data-node-id="I2190:81183;2190:90394">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full" />
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[24px]" data-node-id="I2190:81183;2190:95225">
        <div className="flex-none rotate-90">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-72 relative text-[#ffffffe0] text-[16px] whitespace-nowrap">6</p>
        </div>
      </div>
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#fc7146] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
      <TimelineCategorySymbol className="bg-[#5295ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="Branding" />
      <TimelineCategorySymbol className="bg-[#29cf29] h-[12px] opacity-0 relative rounded-[2px] shrink-0 w-[27px]" type="Design Systems" />
      <TimelineCategorySymbol className="bg-[#e342ff] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="UI-UX" />
      <TimelineCategorySymbol className="bg-[#f6c23d] h-[12px] relative rounded-[2px] shrink-0 w-[27px]" type="AI" />
    </div>
  );
}

function DotsDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-center overflow-clip relative rounded-[8px] shrink-0 w-[1469px]" data-name="Dots" data-node-id="I2190:81183;2189:59874">
      <Frame31Desktop />
      <Frame38Desktop />
      <Frame37Desktop />
      <Frame39Desktop />
    </div>
  );
}

function LegendDesktop() {
  return (
    <div className="content-stretch flex gap-[32px] items-center justify-center relative shrink-0 w-[1469px]" data-name="Legend" data-node-id="I2190:81183;2188:21499">
      <div className="bg-[#353535] flex-[1_0_0] h-[2px] min-w-px relative rounded-[6px]" data-name="line" data-node-id="I2190:81183;2189:68629" />
      <div className="relative shrink-0" data-name="timeline/category/full" data-node-id="I2190:81183;2188:21479">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <div className="bg-[#e342ff] relative rounded-[2px] shrink-0 size-[10px]" data-name="timeline/category/symbol" data-node-id="I2190:81183;2188:21479;2188:21384">
              <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex flex-col items-center justify-center relative size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] whitespace-nowrap" data-node-id="I2190:81183;2188:21479;2188:21392">
              UI/UX
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="timeline/category/full" data-node-id="I2190:81183;2188:21459">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <div className="bg-[#5295ff] relative rounded-[2px] shrink-0 size-[10px]" data-name="timeline/category/symbol" data-node-id="I2190:81183;2188:21459;2188:21384">
              <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center relative size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] whitespace-nowrap" data-node-id="I2190:81183;2188:21459;2188:21392">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="timeline/category/full" data-node-id="I2190:81183;2188:21400">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <div className="bg-[#fc7146] relative rounded-[1.667px] shrink-0 size-[10px]" data-name="timeline/category/symbol" data-node-id="I2190:81183;2188:21400;2188:21384">
              <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center relative size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] whitespace-nowrap" data-node-id="I2190:81183;2188:21400;2188:21392">
              Product
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="timeline/category/full" data-node-id="I2190:81183;2188:21563">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <div className="bg-[#29cf29] relative rounded-[2px] shrink-0 size-[10px]" data-name="timeline/category/symbol" data-node-id="I2190:81183;2188:21563;2188:21384">
              <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center relative size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] whitespace-nowrap" data-node-id="I2190:81183;2188:21563;2188:21392">
              Systems
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="timeline/category/full" data-node-id="I2190:81183;2188:21588">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <div className="bg-[#f6c23d] relative rounded-[2px] shrink-0 size-[10px]" data-name="timeline/category/symbol" data-node-id="I2190:81183;2188:21588;2188:21384">
              <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center relative size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] whitespace-nowrap" data-node-id="I2190:81183;2188:21588;2188:21392">
              AI
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#353535] flex-[1_0_0] h-[2px] min-w-px relative rounded-[6px]" data-name="line" data-node-id="I2190:81183;2189:68635" />
    </div>
  );
}

function TimelineDefaultDesktop() {
  return (
    <div className="bg-[#050505] relative shrink-0 w-full z-[3]" data-name="timeline/Default" data-node-id="2190:81183">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-center flex flex-col flex-wrap gap-[16px] items-center justify-center pb-[48px] px-[48px] relative size-full">
          <YearDesktop />
          <DotsDesktop />
          <LegendDesktop />
        </div>
      </div>
    </div>
  );
}

function ImageContainerDesktop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[464px] items-start min-w-px overflow-hidden pb-[96px] relative rounded-[16px]" data-name="Image Container" data-node-id="I97:47404;161:24720">
      <div className="absolute bg-[#090c09] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I97:47404;161:26522">
        <AnimatedGrid grid="eco">
          <img alt="ECO system and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage} />
        </AnimatedGrid>
      </div>
    </div>
  );
}

function TitleDesktop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I97:47404;187:98994">
      <h2 className="block leading-[26px] relative shrink-0 text-[#18d818] text-[18px] whitespace-nowrap" data-node-id="I97:47404;23:3011">
        ECO - Economia Online
      </h2>
      <h3 className="block leading-[70px] max-w-[764px] min-w-full relative shrink-0 text-[#ffffffe0] text-[61px] w-[min-content]" data-node-id="I97:47404;1:61">{`Portugal's first mobile-native platform reshaping financial news`}</h3>
    </div>
  );
}

function TagsDesktop() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Tags" data-node-id="I97:47404;187:87440">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47404;187:87305">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I97:47404;187:87305;26:121536">
              Design System
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47404;187:87350">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I97:47404;187:87350;26:121536">
              Product UX
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47404;187:87395">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I97:47404;187:87395;26:121536">
              Editorial
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[764px] relative shrink-0 w-full" data-name="Header" data-node-id="I97:47404;4:215">
      <TitleDesktop />
      <TagsDesktop />
    </div>
  );
}

function ButtonMaskDesktop() {
  return (
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-hidden relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I97:47404;163:51263">
      <div className="bg-[#18d818] h-[48px] relative rounded-[32px] shrink-0" data-name="Button/Primary" data-node-id="I97:47404;6:661">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#090c09] text-[18px] text-center whitespace-nowrap" data-node-id="I97:47404;6:661;52:155568">
              See the product
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I97:47404;6:661;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I97:47404;6:661;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#090C09" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentDesktop1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[456px] min-w-[764px] relative" data-name="Content" data-node-id="I97:47404;1:59">
      <HeaderDesktop />
      <ButtonMaskDesktop />
    </div>
  );
}

function ContainerDesktop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[80px] items-center justify-center max-w-[1440px] min-w-px relative z-[2]" data-name="Container" data-node-id="I97:47404;190:81417">
      <ImageContainerDesktop />
      <ContentDesktop1 />
    </div>
  );
}

function TitleDesktop1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I97:47850;432:79515">
      <h2 className="block leading-[26px] relative shrink-0 text-[#ff4747] text-[18px] whitespace-nowrap" data-node-id="I97:47850;432:79516">
        OSM - The Art of Engineering
      </h2>
      <h3 className="block leading-[70px] max-w-[764px] min-w-full relative shrink-0 text-[#ffffffe0] text-[61px] w-[min-content]" data-node-id="I97:47850;432:79517">
        Engineering heritage redesigned into an industrial reference
      </h3>
    </div>
  );
}

function TagsDesktop1() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Tags" data-node-id="I97:47850;432:79519">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47850;432:79520">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I97:47850;432:79520;26:121536">
              Design System
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47850;432:79521">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I97:47850;432:79521;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I97:47850;432:79522">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I97:47850;432:79522;26:121536">
              Industrial
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderDesktop1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[764px] relative shrink-0 w-full" data-name="Header" data-node-id="I97:47850;432:79514">
      <TitleDesktop1 />
      <TagsDesktop1 />
    </div>
  );
}

function ButtonMaskDesktop1() {
  return (
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-hidden relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I97:47850;432:79523">
      <div className="bg-[#ff4747] h-[48px] relative rounded-[32px] shrink-0" data-name="Button/Primary" data-node-id="I97:47850;432:79524">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#120d0d] text-[18px] text-center whitespace-nowrap" data-node-id="I97:47850;432:79524;52:155568">
              Inside the rebrand
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I97:47850;432:79524;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I97:47850;432:79524;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#120D0D" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentDesktop2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[456px] min-w-[764px] relative" data-name="Content" data-node-id="I97:47850;432:79513">
      <HeaderDesktop1 />
      <ButtonMaskDesktop1 />
    </div>
  );
}

function ImageContainerDesktop1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[464px] items-start min-w-px overflow-hidden pb-[96px] relative rounded-[16px]" data-name="Image Container" data-node-id="I97:47850;432:79511">
      <div className="absolute bg-[#120d0d] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I97:47850;432:79512">
        <AnimatedGrid grid="osm">
          <img loading="lazy" decoding="async" alt="OSM system and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage1} />
        </AnimatedGrid>
      </div>
    </div>
  );
}

function ContainerDesktop1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[80px] items-center justify-center max-w-[1440px] min-w-px relative z-[2]" data-name="Container" data-node-id="I97:47850;432:79510">
      <ContentDesktop2 />
      <ImageContainerDesktop1 />
    </div>
  );
}

function ImageContainerDesktop2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[464px] items-start min-w-px overflow-hidden pb-[96px] relative rounded-[16px]" data-name="Image Container" data-node-id="I59:583284;161:24720">
      <div className="absolute bg-[#0e0d0b] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I59:583284;161:26522">
        <AnimatedGrid grid="smartspanner">
          <img loading="lazy" decoding="async" alt="Smartspanner branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage2} />
        </AnimatedGrid>
      </div>
    </div>
  );
}

function TitleDesktop2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I59:583284;187:98994">
      <h2 className="block leading-[26px] relative shrink-0 text-[#ffb92e] text-[18px] whitespace-nowrap" data-node-id="I59:583284;23:3011">
        Smartspanner
      </h2>
      <h3 className="block leading-[70px] max-w-[764px] min-w-full relative shrink-0 text-[#ffffffe0] text-[61px] w-[min-content]" data-node-id="I59:583284;1:61">
        Proactive maintenance tools designed for global operations
      </h3>
    </div>
  );
}

function TagsDesktop2() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Tags" data-node-id="I59:583284;187:87440">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:583284;187:87305">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I59:583284;187:87305;26:121536">
              Design System
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:583284;187:87350">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I59:583284;187:87350;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:583284;187:87395">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I59:583284;187:87395;26:121536">
              SaaS
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderDesktop2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[764px] relative shrink-0 w-full" data-name="Header" data-node-id="I59:583284;4:215">
      <TitleDesktop2 />
      <TagsDesktop2 />
    </div>
  );
}

function ButtonMaskDesktop2() {
  return (
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-hidden relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I59:583284;163:51263">
      <div className="bg-[#ffb92e] h-[48px] relative rounded-[32px] shrink-0" data-name="Button/Primary" data-node-id="I59:583284;6:661">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#0e0d0b] text-[18px] text-center whitespace-nowrap" data-node-id="I59:583284;6:661;52:155568">
              Explore the experience
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I59:583284;6:661;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I59:583284;6:661;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#0E0D0B" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentDesktop3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[456px] min-w-[764px] relative" data-name="Content" data-node-id="I59:583284;1:59">
      <HeaderDesktop2 />
      <ButtonMaskDesktop2 />
    </div>
  );
}

function ContainerDesktop2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[80px] items-center justify-center max-w-[1440px] min-w-px relative z-[2]" data-name="Container" data-node-id="I59:583284;190:81417">
      <ImageContainerDesktop2 />
      <ContentDesktop3 />
    </div>
  );
}

function TitleDesktop3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I120:317796;432:79515">
      <h2 className="block leading-[26px] relative shrink-0 text-[#f02da1] text-[18px] whitespace-nowrap" data-node-id="I120:317796;432:79516">
        Nebulae Software
      </h2>
      <h3 className="block leading-[70px] max-w-[764px] min-w-full relative shrink-0 text-[#ffffffe0] text-[61px] w-[min-content]" data-node-id="I120:317796;432:79517">
        Cloud software partner branded for startup transformation
      </h3>
    </div>
  );
}

function TagsDesktop3() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Tags" data-node-id="I120:317796;432:79519">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I120:317796;432:79520">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I120:317796;432:79520;26:121536">
              Identity System
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I120:317796;432:79521">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I120:317796;432:79521;26:121536">
              Art Direction
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I120:317796;432:79522">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I120:317796;432:79522;26:121536">
              Technology
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderDesktop3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[764px] relative shrink-0 w-full" data-name="Header" data-node-id="I120:317796;432:79514">
      <TitleDesktop3 />
      <TagsDesktop3 />
    </div>
  );
}

function ButtonMaskDesktop3() {
  return (
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-hidden relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I120:317796;432:79523">
      <div className="bg-[#f02da1] h-[48px] relative rounded-[32px] shrink-0" data-name="Button/Primary" data-node-id="I120:317796;432:79524">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#0a0b10] text-[18px] text-center whitespace-nowrap" data-node-id="I120:317796;432:79524;52:155568">
              Discover the vision
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I120:317796;432:79524;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I120:317796;432:79524;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#0A0B10" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentDesktop4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[456px] min-w-[764px] relative" data-name="Content" data-node-id="I120:317796;432:79513">
      <HeaderDesktop3 />
      <ButtonMaskDesktop3 />
    </div>
  );
}

function ImageContainerDesktop3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[464px] items-start min-w-px overflow-hidden pb-[96px] relative rounded-[16px]" data-name="Image Container" data-node-id="I120:317796;432:79511">
      <div className="absolute bg-[#0a0b10] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I120:317796;432:79512">
        <AnimatedGrid grid="nebulae">
          <img loading="lazy" decoding="async" alt="Nebulae visual identity detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage3} />
        </AnimatedGrid>
      </div>
    </div>
  );
}

function ContainerDesktop3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[80px] items-center justify-center max-w-[1440px] min-w-px relative z-[2]" data-name="Container" data-node-id="I120:317796;432:79510">
      <ContentDesktop4 />
      <ImageContainerDesktop3 />
    </div>
  );
}

function ImageContainerDesktop4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[464px] items-start min-w-px overflow-hidden pb-[96px] relative rounded-[16px]" data-name="Image Container" data-node-id="I61:771518;161:24720">
      <div className="absolute bg-[#120d0d] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I61:771518;161:26522">
        <AnimatedGrid grid="cpr">
          <img loading="lazy" decoding="async" alt="CPR branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage4} />
        </AnimatedGrid>
      </div>
    </div>
  );
}

function TitleDesktop4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I61:771518;187:98994">
      <h2 className="block leading-[26px] relative shrink-0 text-[#ff4747] text-[18px] whitespace-nowrap" data-node-id="I61:771518;23:3011">
        Portuguese Resuscitation Council
      </h2>
      <h3 className="block leading-[70px] max-w-[764px] min-w-full relative shrink-0 text-[#ffffffe0] text-[61px] w-[min-content]" data-node-id="I61:771518;1:61">
        A life-saving mission evolved into trusted public identity
      </h3>
    </div>
  );
}

function TagsDesktop4() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Tags" data-node-id="I61:771518;187:87440">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I61:771518;187:87305">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I61:771518;187:87305;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I61:771518;187:87350">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I61:771518;187:87350;26:121536">
              Web UX
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I61:771518;187:87395">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I61:771518;187:87395;26:121536">
              Healthcare
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderDesktop4() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[764px] relative shrink-0 w-full" data-name="Header" data-node-id="I61:771518;4:215">
      <TitleDesktop4 />
      <TagsDesktop4 />
    </div>
  );
}

function ButtonMaskDesktop4() {
  return (
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-hidden relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I61:771518;163:51263">
      <div className="bg-[#ff4747] h-[48px] relative rounded-[32px] shrink-0" data-name="Button/Primary" data-node-id="I61:771518;6:661">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#120d0d] text-[18px] text-center whitespace-nowrap" data-node-id="I61:771518;6:661;52:155568">
              See the impact
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I61:771518;6:661;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I61:771518;6:661;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#120D0D" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentDesktop5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[456px] min-w-[764px] relative" data-name="Content" data-node-id="I61:771518;1:59">
      <HeaderDesktop4 />
      <ButtonMaskDesktop4 />
    </div>
  );
}

function ContainerDesktop4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[80px] items-center justify-center max-w-[1440px] min-w-px relative z-[2]" data-name="Container" data-node-id="I61:771518;190:81417">
      <ImageContainerDesktop4 />
      <ContentDesktop5 />
    </div>
  );
}

function TitleDesktop5() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I159:24184;432:79515">
      <h2 className="block leading-[26px] relative shrink-0 text-[#5295ff] text-[18px] whitespace-nowrap" data-node-id="I159:24184;432:79516">{`Slägen & Zonen`}</h2>
      <h3 className="block leading-[70px] max-w-[764px] min-w-full relative shrink-0 text-[#ffffffe0] text-[61px] w-[min-content]" data-node-id="I159:24184;432:79517">
        Bespoke tailoring reborn as modern executive menswear
      </h3>
    </div>
  );
}

function TagsDesktop5() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Tags" data-node-id="I159:24184;432:79519">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I159:24184;432:79520">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I159:24184;432:79520;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I159:24184;432:79521">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I159:24184;432:79521;26:121536">
              Web UX
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I159:24184;432:79522">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I159:24184;432:79522;26:121536">
              Fashion
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderDesktop5() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[764px] relative shrink-0 w-full" data-name="Header" data-node-id="I159:24184;432:79514">
      <TitleDesktop5 />
      <TagsDesktop5 />
    </div>
  );
}

function ButtonMaskDesktop5() {
  return (
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-hidden relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I159:24184;432:79523">
      <div className="bg-[#5295ff] h-[48px] relative rounded-[32px] shrink-0" data-name="Button/Primary" data-node-id="I159:24184;432:79524">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#090c10] text-[18px] text-center whitespace-nowrap" data-node-id="I159:24184;432:79524;52:155568">
              Explore the brand
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I159:24184;432:79524;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I159:24184;432:79524;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#090C10" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentDesktop6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[456px] min-w-[764px] relative" data-name="Content" data-node-id="I159:24184;432:79513">
      <HeaderDesktop5 />
      <ButtonMaskDesktop5 />
    </div>
  );
}

function ImageContainerDesktop5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[464px] items-start min-w-px overflow-hidden pb-[96px] relative rounded-[16px]" data-name="Image Container" data-node-id="I159:24184;432:79511">
      <div className="absolute bg-[#090c10] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I159:24184;432:79512">
        <AnimatedGrid grid="slagen">
          <img loading="lazy" decoding="async" alt="Slagen and Zonen branding detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage5} />
        </AnimatedGrid>
      </div>
    </div>
  );
}

function ContainerDesktop5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[80px] items-center justify-center max-w-[1440px] min-w-px relative z-[2]" data-name="Container" data-node-id="I159:24184;432:79510">
      <ContentDesktop6 />
      <ImageContainerDesktop5 />
    </div>
  );
}

function ListDesktop() {
  return (
    <main id="main-content" className="bg-[#050505] content-stretch cursor-pointer flex flex-col items-center relative shrink-0 w-full z-[2] outline-none" tabIndex={-1} data-name="List" data-node-id="17:47370">
      <a className="relative rounded-[32px] shrink-0 w-full" href="/eco-economia-online" target="_self" data-name="Case Study Card" data-node-id="97:47404">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center px-[72px] py-[var(--section-space)] relative size-full">
            <ContainerDesktop />
            <div className="absolute bg-[#0f150f] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I97:47404;111:252952" />
          </div>
        </div>
      </a>
      <a className="relative rounded-[32px] shrink-0 w-full" href="/osm-the-art-of-engineering" target="_self" data-name="Case Study Card" data-node-id="97:47850">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center px-[72px] py-[var(--section-space)] relative size-full">
            <ContainerDesktop1 />
            <div className="absolute bg-[#1d1616] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I97:47850;432:79525" />
          </div>
        </div>
      </a>
      <a className="relative rounded-[32px] shrink-0 w-full" href="/smartspanner" target="_self" data-name="Case Study Card" data-node-id="59:583284">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center px-[72px] py-[var(--section-space)] relative size-full">
            <ContainerDesktop2 />
            <div className="absolute bg-[#171512] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I59:583284;111:252952" />
          </div>
        </div>
      </a>
      <a className="relative rounded-[32px] shrink-0 w-full" href="/nebulae-software" target="_self" data-name="Case Study Card" data-node-id="120:317796">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center px-[72px] py-[var(--section-space)] relative size-full">
            <ContainerDesktop3 />
            <div className="absolute bg-[#131320] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I120:317796;432:79525" />
          </div>
        </div>
      </a>
      <a className="relative rounded-[32px] shrink-0 w-full" href="/cpr-portuguese-resuscitation-council" target="_self" data-name="Case Study Card" data-node-id="61:771518">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center px-[72px] py-[var(--section-space)] relative size-full">
            <ContainerDesktop4 />
            <div className="absolute bg-[#1d1616] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I61:771518;111:252952" />
          </div>
        </div>
      </a>
      <a className="relative rounded-[32px] shrink-0 w-full" href="/slagen-and-zonen" target="_self" data-name="Case Study Card" data-node-id="159:24184">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center px-[72px] py-[var(--section-space)] relative size-full">
            <ContainerDesktop5 />
            <div className="absolute bg-[#131820] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I159:24184;432:79525" />
          </div>
        </div>
      </a>
    </main>
  );
}

function VideoBackgroundDesktop() {
  return (
    <div className="absolute h-[4677px] inset-[1px_0_0_0] pointer-events-none" data-node-id="484:27335">
      <div aria-hidden className="block h-[720px] pointer-events-none sticky top-0 z-[1]" role="presentation" tabIndex={-1} data-name="Video Background"><PortfolioVideo assetId="d819a86ac372e3cbc4ac9cbf0a3d5dab8bb0d75e" decorative /></div>
    </div>
  );
}

function DesktopDesktop() {
  return (
    <div className="bg-[#050505] content-stretch flex flex-col isolate items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-0_4" data-height="4678" data-name="Desktop" data-node-id="0:4" data-width="1680">
      <HomeHeader />
      <ListDesktop />
      <VideoBackgroundDesktop />
    </div>
  );
}

function Layout() {
  const { width } = useActiveBreakpoint();
  if (width < 720) {
    return <MobileMobile />;
  }
  if (width < 1140) {
    return <TabletTablet />;
  }
  if (width < 1680) {
    return <LaptopLaptop />;
  }
  return <DesktopDesktop />;
}

function Desktop() {
  return (
    <>
      <Layout />
      <SystemDetails />
    </>
  );
}

export function HomepageIntro() {
  return <div className="relative isolate overflow-clip bg-[#050505]"><HomeHeader /></div>;
}

export default Desktop;
