import PortfolioVideo from "../../PortfolioVideo";
import { useActiveBreakpoint } from "./breakpoint";
const imgPicture = "/assets/optimized/a0105c7a22162aad1dd0ee176f0ba497911412d6.webp";
const imgHeroImage = "/assets/optimized/655c71f55c406937bb0c6247cf65677753e521db.webp";
const imgHeroImage1 = "/assets/optimized/8ece1421c3d562a398ef20b018ce2533a8bd5ad6.webp";
const imgHeroImage2 = "/assets/optimized/7294dc824c53311bfe5e02c11c6814351a24f1ec.webp";
const imgHeroImage3 = "/assets/optimized/40901ab79f221b9b42fdaf93de11ecf7ec277950.webp";
const imgHeroImage4 = "/assets/optimized/77633a2f32d6ff413ec376130d38c32cfe8720e7.webp";
const imgHeroImage5 = "/assets/optimized/efee3d4b353eb8d08faa5db76237d1cd47f8d742.webp";
const imgPicture1 = "/assets/optimized/19e81e1295e7542808484973739875e89571a295.webp";
const imgPicture2 = "/assets/optimized/737dcb48a78150b479fd28b222af3da0883732bd.webp";
const imgPicture3 = "/assets/optimized/c0817919d993ccfc4c1e83cfec66c8e5a8c26c3e.webp";

function IconHashtag({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[16px]"} data-name="Icon/Hashtag" data-node-id="2138:17024">
      <div className="absolute inset-[2.57px_1.84px]" data-name="Union" data-node-id="2138:17025">
        <svg className="absolute block inset-0 size-full" fill="none" height="10.8672" preserveAspectRatio="none" viewBox="0 0 12.3184 10.8672" width="12.3184">
          <path d="M6.06055 2.61523H7.69336L8.40332 0H10.3984L9.68848 2.61523H12.3184L11.8047 4.53418H9.1748L8.75098 6.09082H11.3809L10.8672 8.02539H8.2373L7.48145 10.8672H5.48633L6.24219 8.02539H4.61035L3.85449 10.8672H1.85938L2.62988 8.02539H0L0.513672 6.09082H3.14355L3.55176 4.53418H0.921875L1.45117 2.61523H4.06543L4.77637 0H6.77148L6.06055 2.61523ZM5.13867 6.09082H6.75586L7.17969 4.53418H5.54688L5.13867 6.09082Z" fill="white" fillOpacity="0.24" id="Union" />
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

function Frame6Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-node-id="I97:42840;187:159769">
      <h2 className="[word-break:break-word] block font-['Manrope:Bold',sans-serif] font-bold leading-[22px] max-w-[288px] opacity-88 relative shrink-0 text-[#ffffffe0] text-[16px] text-center w-full" data-node-id="I97:42840;97:42727">
        Freelance Design Systems Architect and Brand Identity Lead
      </h2>
    </div>
  );
}

function TextMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-full" data-name="Text" data-node-id="I97:42840;97:42725">
      <h1 className="[word-break:break-word] block font-['Manrope:Bold',sans-serif] font-bold leading-[33px] relative shrink-0 text-[#ffffffe0] text-[28px] text-center w-full" data-node-id="I97:42840;97:42726">
        Rafael Matos da Silva
      </h1>
      <Frame6Mobile />
    </div>
  );
}

function ContentMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I97:42840;97:42721">
      <div className="relative rounded-[100px] shrink-0 size-[112px]" data-name="profilepicture" data-node-id="I97:42840;243:5600">
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <div className="-translate-y-1/2 absolute aspect-[360/360] left-0 right-0 top-1/2" data-name="Colorshift" data-node-id="I97:42840;243:5600;236:61850">
            <div className="absolute bg-[#ff4747] inset-0" data-name="Background" data-node-id="I97:42840;243:5600;236:61850;75:112914" />
          </div>
          <div className="absolute inset-[-2.23%]" data-name="Picture" data-node-id="I97:42840;243:5600;2129:7832">
            <img alt="Rafael Matos da Silva" className="absolute block inset-0 max-w-none size-full" height="117" src={imgPicture} width="117" />
          </div>
        </div>
        <div aria-hidden className="absolute border-[0.5px] border-black border-solid inset-0 pointer-events-none rounded-[100px]" />
      </div>
      <TextMobile />
    </div>
  );
}

function ActionsMobile() {
  return (
    <div className="content-start cursor-pointer flex flex-wrap gap-[12px] items-start justify-center relative shrink-0 w-full" data-name="Actions" data-node-id="I97:42840;97:42728">
      <a aria-label="Book a Session" className="backdrop-blur-[12px] bg-[#242424cc] h-[40px] min-w-[48px] relative rounded-[24px] shrink-0" href="/book-a-session" target="_self" data-name="Button/Secondary" data-node-id="I97:42840;97:42729">
        <div aria-hidden className="absolute border-3 border-[#242424cc] border-solid inset-0 pointer-events-none rounded-[24px]" />
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="opacity-48 relative shrink-0 size-[12px]" data-name="Icon" data-node-id="I97:42840;97:42729;29:284185">
              <div className="absolute inset-[-0.43%_0.7%_0.43%_-0.7%]" data-name="union" data-node-id="I97:42840;97:42729;29:284185;2025:9745">
                <svg className="absolute block inset-0 size-full" fill="none" height="12" preserveAspectRatio="none" viewBox="0 0 12.0007 12" width="12.0007">
                  <g id="union">
                    <path clipRule="evenodd" d="M12.0007 10.5C12.0007 11.3284 11.3292 12 10.5007 12H1.5C0.671573 12 0 11.3284 0 10.5V3.94702H12.0007V10.5ZM7.927 7.927V10.3469H10.3469V7.927H7.927Z" fill="white" fillOpacity="0.88" fillRule="evenodd" />
                    <path d="M10.5007 0C11.3292 0 12.0007 0.671573 12.0007 1.5V1.90137H0V1.5C0 0.671573 0.671573 0 1.5 0H10.5007Z" fill="white" fillOpacity="0.88" />
                  </g>
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] min-w-px relative text-[#ffffffe0] text-[15px] text-center" data-node-id="I97:42840;97:42729;4:255">
              Book a Session
            </p>
          </div>
        </div>
      </a>
      <a aria-label="Connect on Linkedin" className="backdrop-blur-[12px] bg-[#242424cc] h-[40px] min-w-[48px] relative rounded-[24px] shrink-0" href="https://www.linkedin.com/in/rafaelmatosdasilva" target="_blank" rel="noopener noreferrer" data-name="Button/Secondary" data-node-id="I97:42840;97:42730">
        <div aria-hidden className="absolute border-3 border-[#242424cc] border-solid inset-0 pointer-events-none rounded-[24px]" />
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="opacity-48 relative shrink-0 size-[12px]" data-name="Icon" data-node-id="I97:42840;97:42730;29:284185">
              <svg className="absolute block inset-0 size-full" fill="none" height="12" preserveAspectRatio="none" viewBox="0 0 12 12" width="12">
                <path clipRule="evenodd" d="M1.5 0C0.671573 0 0 0.671575 0 1.5V10.5C0 11.3285 0.671573 12 1.5 12H10.5C11.3284 12 12 11.3285 12 10.5V1.5C12 0.671575 11.3284 0 10.5 0H1.5ZM3.12143 3.83954C3.66479 3.83954 4.00307 3.48628 4.00307 3.04484C3.99286 2.59338 3.66479 2.25001 3.13178 2.25001C2.59835 2.25001 2.25 2.59338 2.25 3.04484C2.25 3.48628 2.58814 3.83954 3.11121 3.83954H3.12143ZM3.90045 9.06753V4.46739H2.34198V9.06753H3.90045ZM4.76328 9.06747H6.32161V6.49885C6.32161 6.3615 6.33182 6.22389 6.37295 6.12582C6.48557 5.85099 6.742 5.56653 7.17261 5.56653C7.7364 5.56653 7.96206 5.98834 7.96206 6.60681V9.06747H9.52039V6.42991C9.52039 5.017 8.75164 4.35952 7.72633 4.35952C6.89963 4.35952 6.52887 4.80529 6.32174 5.11869V4.46747H4.76342C4.78364 4.89761 4.76341 9.04034 4.76328 9.06747Z" fill="white" fillOpacity="0.88" fillRule="evenodd" id="Union" />
              </svg>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] min-w-px relative text-[#ffffffe0] text-[15px] text-center" data-node-id="I97:42840;97:42730;4:255">
              Linkedin
            </p>
          </div>
        </div>
      </a>
      <a aria-label="Connect on GitHub" className="backdrop-blur-[12px] bg-[#242424cc] h-[40px] min-w-[48px] relative rounded-[24px] shrink-0" href="https://github.com/rafaelmatosdasilva" target="_blank" rel="noopener noreferrer" data-name="Button/Secondary" data-node-id="I97:42840;2173:8372">
        <div aria-hidden className="absolute border-3 border-[#242424cc] border-solid inset-0 pointer-events-none rounded-[24px]" />
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="opacity-48 relative shrink-0 size-[12px]" data-name="Icon" data-node-id="I97:42840;2173:8372;29:284185">
              <div aria-hidden className="-translate-y-1/2 absolute h-[13.649px] left-[-8.71%] right-[-8.71%] top-[calc(50%-0.25px)]" role="presentation" data-name="Union" data-node-id="I97:42840;2173:8372;29:284185;2173:8405">
                <svg className="absolute block inset-0 size-full" fill="none" height="13.6492" preserveAspectRatio="none" viewBox="0 0 14.0908 13.6492" width="14.0908">
                  <path d="M7.03125 0C10.9262 0.000152336 14.0908 3.17919 14.0908 7.07422C14.0907 10.1553 12.1367 12.6467 9.64648 13.5957C9.23382 13.7611 8.88965 13.5269 8.88965 13.1143V11.6836C8.88964 10.9274 8.57262 10.2673 8.10547 9.96387C9.94846 9.72937 11.2284 8.44989 11.2285 6.75781C11.2285 6.04333 10.9935 5.3417 10.5537 4.81836C10.732 4.34962 10.7044 3.38561 10.5117 3.01465C9.96115 2.94578 9.20533 3.23495 8.77832 3.62012C8.28378 3.46773 7.7328 3.38577 7.05859 3.38574C6.38437 3.38574 5.83481 3.46752 5.31152 3.63281C4.87154 3.23311 4.12783 2.94466 3.57715 3.01367C3.37171 3.41202 3.34435 4.37471 3.52246 4.8291C3.10985 5.3251 2.86237 6.06721 2.8623 6.75586C2.8623 8.4481 4.14218 9.75548 5.95801 9.97559H5.95996C5.79461 10.1136 5.6162 10.3193 5.38184 10.5537C5.0656 10.8699 4.84692 10.9931 4.50195 10.9932C4.15687 10.9932 3.8674 10.8148 3.59277 10.415C3.23485 9.90632 2.89082 9.65918 2.49121 9.65918C2.21531 9.65932 1.94141 9.78299 1.94141 9.94824C1.94145 10.0316 1.99585 10.0989 2.16113 10.1133C2.47739 10.1536 2.64299 10.3752 2.79395 10.7461C3.17929 11.6677 3.71533 12.1641 4.62402 12.1641C4.84401 12.1641 5.09151 12.1073 5.28418 12.0254V13.127C5.28418 13.4979 4.92565 13.7464 4.55469 13.6084C1.93947 12.6593 0 10.1275 0 7.07227C9.58119e-05 3.17867 3.13763 0 7.03125 0Z" fill="white" fillOpacity="0.88" id="Union" />
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] min-w-px relative text-[#ffffffe0] text-[15px] text-center" data-node-id="I97:42840;2173:8372;4:255">
              Github
            </p>
          </div>
        </div>
      </a>
    </div>
  );
}

function CardAboutMobile() {
  return (
    <header className="relative shrink-0 w-full z-[3]" data-name="Card About" data-node-id="97:42840">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center justify-center pb-[64px] pt-[72px] px-[16px] relative size-full">
          <div className="absolute h-[664px] left-0 mix-blend-lighten opacity-16 right-0 top-0" data-name="Colorshift" data-node-id="I97:42840;468:35801">
            <div className="absolute bg-[#ff4747] inset-0" data-name="Background" data-node-id="I97:42840;468:35801;75:112914" />
          </div>
          <div className="absolute bg-gradient-to-t bottom-0 from-[#050505] h-[664px] left-0 right-0 to-[#05050500]" data-name="Gradient Bottom" data-node-id="I97:42840;468:31604" />
          <ContentMobile />
          <ActionsMobile />
        </div>
      </div>
    </header>
  );
}

function TitleMobile() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Title" data-node-id="I97:47407;187:99040">
      <h3 className="block leading-[22px] relative shrink-0 text-[#18d818] text-[15px] w-full" data-node-id="I97:47407;13:7656">
        ECO - Economia Online
      </h3>
      <h4 className="block leading-[33px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[28px] w-full" data-node-id="I97:47407;13:7657">{`Portugal's first mobile-native platform reshaping financial news`}</h4>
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
      <div className="h-[40px] relative shrink-0 w-full" data-name="Button/Primary" data-node-id="I97:47407;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#18d818] inset-0 rounded-[24px]" data-name="Background" data-node-id="I97:47407;13:7671;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[#090c09] text-[15px] text-center whitespace-nowrap" data-node-id="I97:47407;13:7671;52:155568">
              See the product
            </p>
            <div aria-hidden className="relative shrink-0 size-[12px]" role="presentation" data-name="Icon" data-node-id="I97:47407;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I97:47407;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="11.8355" preserveAspectRatio="none" viewBox="0 0 11.8348 11.8355" width="11.8348">
                  <path d="M11.834 0L11.8348 10.2166H9.68756L9.6883 3.6646L1.51741 11.8355L0 10.3181L8.17237 2.14571L1.61743 2.14645L1.61817 0H11.834Z" fill="#090C09" id="Union" />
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
          <ButtonMaskMobile />
          <div className="absolute bg-[#090c09] inset-0 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I97:47407;60:726019">
            <img alt="ECO system and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage} />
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
      <HeaderMobile />
      <ImageContainerMobile />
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
      <h3 className="block leading-[22px] relative shrink-0 text-[#ff4747] text-[15px] w-full" data-node-id="I97:47853;13:7656">
        OSM - The Art of Engineering
      </h3>
      <h4 className="block leading-[33px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[28px] w-full" data-node-id="I97:47853;13:7657">
        Engineering heritage redesigned into an industrial reference
      </h4>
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
      <div className="h-[40px] relative shrink-0 w-full" data-name="Button/Primary" data-node-id="I97:47853;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#ff4747] inset-0 rounded-[24px]" data-name="Background" data-node-id="I97:47853;13:7671;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[#120d0d] text-[15px] text-center whitespace-nowrap" data-node-id="I97:47853;13:7671;52:155568">
              Inside the rebrand
            </p>
            <div aria-hidden className="relative shrink-0 size-[12px]" role="presentation" data-name="Icon" data-node-id="I97:47853;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I97:47853;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="11.8355" preserveAspectRatio="none" viewBox="0 0 11.8348 11.8355" width="11.8348">
                  <path d="M11.834 0L11.8348 10.2166H9.68756L9.6883 3.6646L1.51741 11.8355L0 10.3181L8.17237 2.14571L1.61743 2.14645L1.61817 0H11.834Z" fill="#120D0D" id="Union" />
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
          <ButtonMaskMobile1 />
          <div className="absolute bg-[#120d0d] inset-0 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I97:47853;60:726019">
            <img loading="lazy" decoding="async" alt="OSM system and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage1} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerMobile1() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip relative rounded-[24px] shrink-0 w-full z-[3]" data-name="Container" data-node-id="I97:47853;190:81801">
      <HeaderMobile1 />
      <ImageContainerMobile1 />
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
      <h3 className="block leading-[22px] relative shrink-0 text-[#ffb92e] text-[15px] w-full" data-node-id="I59:583287;13:7656">
        Smartspanner
      </h3>
      <h4 className="block leading-[33px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[28px] w-full" data-node-id="I59:583287;13:7657">
        Proactive maintenance tools designed for global operations
      </h4>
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
      <div className="h-[40px] relative shrink-0 w-full" data-name="Button/Primary" data-node-id="I59:583287;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#ffb92e] inset-0 rounded-[24px]" data-name="Background" data-node-id="I59:583287;13:7671;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[#0e0d0b] text-[15px] text-center whitespace-nowrap" data-node-id="I59:583287;13:7671;52:155568">
              Explore the experience
            </p>
            <div aria-hidden className="relative shrink-0 size-[12px]" role="presentation" data-name="Icon" data-node-id="I59:583287;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I59:583287;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="11.8355" preserveAspectRatio="none" viewBox="0 0 11.8348 11.8355" width="11.8348">
                  <path d="M11.834 0L11.8348 10.2166H9.68756L9.6883 3.6646L1.51741 11.8355L0 10.3181L8.17237 2.14571L1.61743 2.14645L1.61817 0H11.834Z" fill="#0E0D0B" id="Union" />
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
          <ButtonMaskMobile2 />
          <div className="absolute bg-[#0e0d0b] inset-0 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I59:583287;60:726019">
            <img loading="lazy" decoding="async" alt="Smartspanner branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage2} />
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
      <HeaderMobile2 />
      <ImageContainerMobile2 />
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
      <h3 className="block leading-[22px] relative shrink-0 text-[#f02da1] text-[15px] w-full" data-node-id="I120:317799;13:7656">
        Nebulae Software
      </h3>
      <h4 className="block leading-[33px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[28px] w-full" data-node-id="I120:317799;13:7657">
        Cloud software partner branded for startup transformation
      </h4>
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
      <div className="h-[40px] relative shrink-0 w-full" data-name="Button/Primary" data-node-id="I120:317799;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#f02da1] inset-0 rounded-[24px]" data-name="Background" data-node-id="I120:317799;13:7671;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[#0a0b10] text-[15px] text-center whitespace-nowrap" data-node-id="I120:317799;13:7671;52:155568">
              Discover the vision
            </p>
            <div aria-hidden className="relative shrink-0 size-[12px]" role="presentation" data-name="Icon" data-node-id="I120:317799;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I120:317799;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="11.8355" preserveAspectRatio="none" viewBox="0 0 11.8348 11.8355" width="11.8348">
                  <path d="M11.834 0L11.8348 10.2166H9.68756L9.6883 3.6646L1.51741 11.8355L0 10.3181L8.17237 2.14571L1.61743 2.14645L1.61817 0H11.834Z" fill="#0A0B10" id="Union" />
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
          <ButtonMaskMobile3 />
          <div className="absolute bg-[#0a0b10] inset-0 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I120:317799;60:726019">
            <img loading="lazy" decoding="async" alt="Nebulae visual identity detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage3} />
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
      <HeaderMobile3 />
      <ImageContainerMobile3 />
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
      <h3 className="block leading-[22px] relative shrink-0 text-[#ff4747] text-[15px] w-full" data-node-id="I61:771519;13:7656">
        Portuguese Resuscitation Council
      </h3>
      <h4 className="block leading-[33px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[28px] w-full" data-node-id="I61:771519;13:7657">
        A life-saving mission evolved into trusted public identity
      </h4>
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
      <div className="h-[40px] relative shrink-0 w-full" data-name="Button/Primary" data-node-id="I61:771519;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#ff4747] inset-0 rounded-[24px]" data-name="Background" data-node-id="I61:771519;13:7671;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[#120d0d] text-[15px] text-center whitespace-nowrap" data-node-id="I61:771519;13:7671;52:155568">
              See the impact
            </p>
            <div aria-hidden className="relative shrink-0 size-[12px]" role="presentation" data-name="Icon" data-node-id="I61:771519;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I61:771519;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="11.8355" preserveAspectRatio="none" viewBox="0 0 11.8348 11.8355" width="11.8348">
                  <path d="M11.834 0L11.8348 10.2166H9.68756L9.6883 3.6646L1.51741 11.8355L0 10.3181L8.17237 2.14571L1.61743 2.14645L1.61817 0H11.834Z" fill="#120D0D" id="Union" />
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
          <ButtonMaskMobile4 />
          <div className="absolute bg-[#120d0d] inset-0 opacity-88 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I61:771519;60:726019">
            <img loading="lazy" decoding="async" alt="CPR branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage4} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerMobile4() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip relative rounded-[24px] shrink-0 w-full z-[3]" data-name="Container" data-node-id="I61:771519;190:81801">
      <HeaderMobile4 />
      <ImageContainerMobile4 />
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
      <h3 className="block leading-[22px] relative shrink-0 text-[#5295ff] text-[15px] w-full" data-node-id="I159:24187;13:7656">{`Slägen & Zonen`}</h3>
      <h4 className="block leading-[33px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[28px] w-full" data-node-id="I159:24187;13:7657">
        Bespoke tailoring reborn as modern executive menswear
      </h4>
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
      <div className="h-[40px] relative shrink-0 w-full" data-name="Button/Primary" data-node-id="I159:24187;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#5295ff] inset-0 rounded-[24px]" data-name="Background" data-node-id="I159:24187;13:7671;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[#090c10] text-[15px] text-center whitespace-nowrap" data-node-id="I159:24187;13:7671;52:155568">
              Explore the brand
            </p>
            <div aria-hidden className="relative shrink-0 size-[12px]" role="presentation" data-name="Icon" data-node-id="I159:24187;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I159:24187;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="11.8355" preserveAspectRatio="none" viewBox="0 0 11.8348 11.8355" width="11.8348">
                  <path d="M11.834 0L11.8348 10.2166H9.68756L9.6883 3.6646L1.51741 11.8355L0 10.3181L8.17237 2.14571L1.61743 2.14645L1.61817 0H11.834Z" fill="#090C10" id="Union" />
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
          <ButtonMaskMobile5 />
          <div className="absolute bg-[#090c10] inset-0 opacity-88 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I159:24187;60:726019">
            <img loading="lazy" decoding="async" alt="Slagen and Zonen branding detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage5} />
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
      <HeaderMobile5 />
      <ImageContainerMobile5 />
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
    <main className="bg-[#050505] content-stretch cursor-pointer flex flex-col items-center relative shrink-0 w-full z-[2]" tabIndex={-1} data-name="List" data-node-id="17:47369">
      <a aria-label="ECO case study" className="max-w-[800px] relative rounded-[24px] shrink-0 w-full" href="/eco-economia-online" target="_self" data-name="Case Study Card" data-node-id="97:47407">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[16px] relative size-full">
            <CardMobile />
          </div>
        </div>
      </a>
      <a aria-label="OSM The Art of Engineering case study" className="max-w-[800px] relative rounded-[24px] shrink-0 w-full" href="/osm-the-art-of-engineering" target="_self" data-name="Case Study Card" data-node-id="97:47853">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[16px] relative size-full">
            <CardMobile1 />
          </div>
        </div>
      </a>
      <a aria-label="Smartspanner case study" className="max-w-[800px] relative rounded-[24px] shrink-0 w-full" href="/smartspanner" target="_self" data-name="Case Study Card" data-node-id="59:583287">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[16px] relative size-full">
            <CardMobile2 />
          </div>
        </div>
      </a>
      <a aria-label="Nebulae Software case study" className="max-w-[800px] relative rounded-[24px] shrink-0 w-full" href="/nebulae-software" target="_self" data-name="Case Study Card" data-node-id="120:317799">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[16px] relative size-full">
            <CardMobile3 />
          </div>
        </div>
      </a>
      <a aria-label="Portuguese Resuscitation Council case study" className="max-w-[800px] relative rounded-[24px] shrink-0 w-full" href="/cpr-portuguese-resuscitation-council" target="_self" data-name="Case Study Card" data-node-id="61:771519">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[16px] relative size-full">
            <CardMobile4 />
          </div>
        </div>
      </a>
      <a aria-label="Slägen & Zonen case study" className="max-w-[800px] relative rounded-[24px] shrink-0 w-full" href="/slagen-and-zonen" target="_self" data-name="Case Study Card" data-node-id="159:24187">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[16px] relative size-full">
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
      <div aria-hidden className="block h-[456px] pointer-events-none sticky top-0 z-[1]" role="presentation" tabIndex={-1} data-name="Video Background"><PortfolioVideo assetId="d819a86ac372e3cbc4ac9cbf0a3d5dab8bb0d75e" decorative /></div>
    </div>
  );
}

function MobileMobile() {
  return (
    <div className="bg-[#050505] content-stretch flex flex-col isolate items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-13_4462" data-height="3508" data-name="Mobile" data-node-id="13:4462" data-width="360">
      <CardAboutMobile />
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

function Frame6Tablet() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-node-id="I97:42839;187:159769">
      <h2 className="[word-break:break-word] block font-['Manrope:Bold',sans-serif] font-bold leading-[28px] max-w-[360px] opacity-88 relative shrink-0 text-[#ffffffe0] text-[19px] text-center w-full" data-node-id="I97:42839;97:42727">
        Freelance Design Systems Architect and Brand Identity Lead
      </h2>
    </div>
  );
}

function TextTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-full" data-name="Text" data-node-id="I97:42839;97:42725">
      <h1 className="[word-break:break-word] block font-['Manrope:Bold',sans-serif] font-bold leading-[52px] relative shrink-0 text-[#ffffffe0] text-[48px] text-center w-full" data-node-id="I97:42839;97:42726">
        Rafael Matos da Silva
      </h1>
      <Frame6Tablet />
    </div>
  );
}

function ContentTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I97:42839;97:42721">
      <div className="relative rounded-[100px] shrink-0 size-[150px]" data-name="profilepicture" data-node-id="I97:42839;243:5600">
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <div className="-translate-y-1/2 absolute aspect-[360/360] left-0 right-0 top-1/2" data-name="Colorshift" data-node-id="I97:42839;243:5600;236:61850">
            <div className="absolute bg-[#ff4747] inset-0" data-name="Background" data-node-id="I97:42839;243:5600;236:61850;75:112914" />
          </div>
          <div className="absolute inset-[-2.23%]" data-name="Picture" data-node-id="I97:42839;243:5600;2129:7832">
            <img alt="Rafael Matos da Silva" className="absolute block inset-0 max-w-none size-full" height="156.696" src={imgPicture1} width="156.696" />
          </div>
        </div>
        <div aria-hidden className="absolute border-[0.5px] border-black border-solid inset-0 pointer-events-none rounded-[100px]" />
      </div>
      <TextTablet />
    </div>
  );
}

function ActionsTablet() {
  return (
    <div className="content-start cursor-pointer flex flex-wrap gap-[16px] items-start justify-center relative shrink-0 w-full" data-name="Actions" data-node-id="I97:42839;97:42728">
      <a aria-label="Book a Session" className="backdrop-blur-[12px] bg-[#242424cc] h-[40px] min-w-[48px] relative rounded-[24px] shrink-0" href="/book-a-session" target="_self" data-name="Button/Secondary" data-node-id="I97:42839;97:42729">
        <div aria-hidden className="absolute border-3 border-[#242424cc] border-solid inset-0 pointer-events-none rounded-[24px]" />
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="opacity-48 relative shrink-0 size-[14px]" data-name="Icon" data-node-id="I97:42839;97:42729;29:284185">
              <div className="absolute inset-[-0.43%_0.7%_0.43%_-0.7%]" data-name="union" data-node-id="I97:42839;97:42729;29:284185;2025:9745">
                <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14.0009 14" width="14.0009">
                  <g id="union">
                    <path clipRule="evenodd" d="M14.0009 12.25C14.0009 13.2165 13.2174 14 12.2509 14H1.75C0.783502 14 0 13.2165 0 12.25V4.60486H14.0009V12.25ZM9.24817 9.24817V12.0714H12.0714V9.24817H9.24817Z" fill="white" fillOpacity="0.88" fillRule="evenodd" />
                    <path d="M12.2509 0C13.2174 0 14.0009 0.783502 14.0009 1.75V2.21826H0V1.75C0 0.783502 0.783502 0 1.75 0H12.2509Z" fill="white" fillOpacity="0.88" />
                  </g>
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] min-w-px relative text-[#ffffffe0] text-[17px] text-center" data-node-id="I97:42839;97:42729;4:255">
              Book a Session
            </p>
          </div>
        </div>
      </a>
      <a aria-label="Connect on Linkedin" className="backdrop-blur-[12px] bg-[#242424cc] h-[40px] min-w-[48px] relative rounded-[24px] shrink-0" href="https://www.linkedin.com/in/rafaelmatosdasilva" target="_blank" rel="noopener noreferrer" data-name="Button/Secondary" data-node-id="I97:42839;97:42730">
        <div aria-hidden className="absolute border-3 border-[#242424cc] border-solid inset-0 pointer-events-none rounded-[24px]" />
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="opacity-48 relative shrink-0 size-[14px]" data-name="Icon" data-node-id="I97:42839;97:42730;29:284185">
              <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
                <path clipRule="evenodd" d="M1.75 0C0.783502 0 0 0.783504 0 1.75001V12.25C0 13.2165 0.783502 14 1.75 14H12.25C13.2165 14 14 13.2165 14 12.25V1.75001C14 0.783504 13.2165 0 12.25 0H1.75ZM3.64167 4.47947C4.27559 4.47947 4.67025 4.06733 4.67025 3.55232C4.65833 3.02561 4.27559 2.62501 3.65374 2.62501C3.03141 2.62501 2.625 3.02561 2.625 3.55232C2.625 4.06733 3.0195 4.47947 3.62975 4.47947H3.64167ZM4.55052 10.5788V5.21196H2.73231V10.5788H4.55052ZM5.55716 10.5787H7.37521V7.582C7.37521 7.42175 7.38713 7.2612 7.43511 7.14679C7.5665 6.82615 7.86567 6.49429 8.36805 6.49429C9.0258 6.49429 9.28907 6.98639 9.28907 7.70794V10.5787H11.1071V7.50156C11.1071 5.85317 10.2102 5.0861 9.01405 5.0861C8.04957 5.0861 7.61702 5.60617 7.37537 5.97181V5.21205H5.55732C5.58091 5.71388 5.55731 10.5471 5.55716 10.5787Z" fill="white" fillOpacity="0.88" fillRule="evenodd" id="Union" />
              </svg>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] min-w-px relative text-[#ffffffe0] text-[17px] text-center" data-node-id="I97:42839;97:42730;4:255">
              Linkedin
            </p>
          </div>
        </div>
      </a>
      <a aria-label="Connect on GitHub" className="backdrop-blur-[12px] bg-[#242424cc] h-[40px] min-w-[48px] relative rounded-[24px] shrink-0" href="https://github.com/rafaelmatosdasilva" target="_blank" rel="noopener noreferrer" data-name="Button/Secondary" data-node-id="I97:42839;2173:8372">
        <div aria-hidden className="absolute border-3 border-[#242424cc] border-solid inset-0 pointer-events-none rounded-[24px]" />
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="opacity-48 relative shrink-0 size-[14px]" data-name="Icon" data-node-id="I97:42839;2173:8372;29:284185">
              <div aria-hidden className="-translate-y-1/2 absolute h-[15.925px] left-[-8.72%] right-[-8.71%] top-[calc(50%-0.25px)]" role="presentation" data-name="Union" data-node-id="I97:42839;2173:8372;29:284185;2173:8405">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.9246" preserveAspectRatio="none" viewBox="0 0 16.4395 15.9246" width="16.4395">
                  <path d="M8.20312 0C12.7474 0 16.4393 3.70872 16.4395 8.25293C16.4395 11.8477 14.1602 14.7551 11.2549 15.8623C10.7734 16.0552 10.3721 15.7812 10.3721 15.2998V13.6309C10.372 12.7486 10.0012 11.9789 9.45605 11.625C11.6066 11.3516 13.0996 9.85819 13.0996 7.88379C13.0995 7.05022 12.8267 6.23162 12.3135 5.62109C12.5214 5.07419 12.4894 3.95034 12.2646 3.51758C11.6222 3.43706 10.7394 3.77407 10.2412 4.22363C9.66427 4.04589 9.02189 3.9502 8.23535 3.9502C7.44863 3.9502 6.80786 4.04636 6.19727 4.23926C5.68396 3.77292 4.8163 3.43511 4.17383 3.51562C3.93395 3.98029 3.90234 5.10468 4.11035 5.63477C3.62896 6.2135 3.34082 7.07934 3.34082 7.88281C3.34102 9.85702 4.83363 11.382 6.95215 11.6387H6.9541C6.76121 11.7997 6.55269 12.0391 6.2793 12.3125C5.91033 12.6815 5.65538 12.8261 5.25293 12.8262C4.85033 12.8262 4.51278 12.6177 4.19238 12.1514C3.77475 11.5577 3.37351 11.2695 2.90723 11.2695C2.58526 11.2696 2.26465 11.4136 2.26465 11.6064C2.26466 11.7037 2.32875 11.783 2.52148 11.7998C2.89045 11.8468 3.08366 12.1045 3.25977 12.5371C3.70933 13.6124 4.33534 14.1914 5.39551 14.1914C5.65206 14.1914 5.94034 14.1258 6.16504 14.0303V15.3154C6.16498 15.7482 5.74722 16.038 5.31445 15.877C2.2633 14.7697 0 11.8155 0 8.25098C0.000257918 3.70865 3.66078 0.000138815 8.20312 0Z" fill="white" fillOpacity="0.88" id="Union" />
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] min-w-px relative text-[#ffffffe0] text-[17px] text-center" data-node-id="I97:42839;2173:8372;4:255">
              Github
            </p>
          </div>
        </div>
      </a>
    </div>
  );
}

function CardAboutTablet() {
  return (
    <header className="relative shrink-0 w-full z-[3]" data-name="Card About" data-node-id="97:42839">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[20px] items-center justify-center px-[32px] py-[80px] relative size-full">
          <div className="absolute h-[664px] left-0 mix-blend-lighten opacity-16 right-0 top-0" data-name="Colorshift" data-node-id="I97:42839;468:35801">
            <div className="absolute bg-[#ff4747] inset-0" data-name="Background" data-node-id="I97:42839;468:35801;75:112914" />
          </div>
          <div className="absolute bg-gradient-to-t bottom-0 from-[#050505] h-[664px] left-0 right-0 to-[#05050500]" data-name="Gradient Bottom" data-node-id="I97:42839;468:31604" />
          <ContentTablet />
          <ActionsTablet />
        </div>
      </div>
    </header>
  );
}

function TitleTablet() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Title" data-node-id="I97:47406;187:99040">
      <h3 className="block leading-[27px] relative shrink-0 text-[#18d818] text-[17px] w-full" data-node-id="I97:47406;13:7656">
        ECO - Economia Online
      </h3>
      <h4 className="block leading-[52px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[48px] w-full" data-node-id="I97:47406;13:7657">{`Portugal's first mobile-native platform reshaping financial news`}</h4>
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
      <div className="h-[40px] relative shrink-0 w-full" data-name="Button/Primary" data-node-id="I97:47406;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#18d818] inset-0 rounded-[24px]" data-name="Background" data-node-id="I97:47406;13:7671;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[#090c09] text-[17px] text-center whitespace-nowrap" data-node-id="I97:47406;13:7671;52:155568">
              See the product
            </p>
            <div aria-hidden className="relative shrink-0 size-[14px]" role="presentation" data-name="Icon" data-node-id="I97:47406;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I97:47406;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="13.8081" preserveAspectRatio="none" viewBox="0 0 13.8072 13.8081" width="13.8072">
                  <path d="M13.8063 0L13.8072 11.9193H11.3022L11.303 4.27537L1.77031 13.8081L0 12.0378L9.53444 2.50333L1.88701 2.50419L1.88787 0H13.8063Z" fill="#090C09" id="Union" />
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
          <ButtonMaskTablet />
          <div className="absolute bg-[#090c09] inset-0 opacity-88 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I97:47406;60:726019">
            <img alt="ECO system and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage} />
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
      <HeaderTablet />
      <ImageContainerTablet />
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
      <h3 className="block leading-[27px] relative shrink-0 text-[#ff4747] text-[17px] w-full" data-node-id="I97:47852;13:7656">
        OSM - The Art of Engineering
      </h3>
      <h4 className="block leading-[52px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[48px] w-full" data-node-id="I97:47852;13:7657">
        Engineering heritage redesigned into an industrial reference
      </h4>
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
      <div className="h-[40px] relative shrink-0 w-full" data-name="Button/Primary" data-node-id="I97:47852;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#ff4747] inset-0 rounded-[24px]" data-name="Background" data-node-id="I97:47852;13:7671;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[#120d0d] text-[17px] text-center whitespace-nowrap" data-node-id="I97:47852;13:7671;52:155568">
              Inside the rebrand
            </p>
            <div aria-hidden className="relative shrink-0 size-[14px]" role="presentation" data-name="Icon" data-node-id="I97:47852;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I97:47852;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="13.8081" preserveAspectRatio="none" viewBox="0 0 13.8072 13.8081" width="13.8072">
                  <path d="M13.8063 0L13.8072 11.9193H11.3022L11.303 4.27537L1.77031 13.8081L0 12.0378L9.53444 2.50333L1.88701 2.50419L1.88787 0H13.8063Z" fill="#120D0D" id="Union" />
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
          <ButtonMaskTablet1 />
          <div className="absolute bg-[#120d0d] inset-0 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I97:47852;60:726019">
            <img loading="lazy" decoding="async" alt="OSM system and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage1} />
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
      <HeaderTablet1 />
      <ImageContainerTablet1 />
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
      <h3 className="block leading-[27px] relative shrink-0 text-[#ffb92e] text-[17px] w-full" data-node-id="I59:583286;13:7656">
        Smartspanner
      </h3>
      <h4 className="block leading-[52px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[48px] w-full" data-node-id="I59:583286;13:7657">
        Proactive maintenance tools designed for global operations
      </h4>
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
      <div className="h-[40px] relative shrink-0 w-full" data-name="Button/Primary" data-node-id="I59:583286;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#ffb92e] inset-0 rounded-[24px]" data-name="Background" data-node-id="I59:583286;13:7671;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[#0e0d0b] text-[17px] text-center whitespace-nowrap" data-node-id="I59:583286;13:7671;52:155568">
              Explore the experience
            </p>
            <div aria-hidden className="relative shrink-0 size-[14px]" role="presentation" data-name="Icon" data-node-id="I59:583286;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I59:583286;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="13.8081" preserveAspectRatio="none" viewBox="0 0 13.8072 13.8081" width="13.8072">
                  <path d="M13.8063 0L13.8072 11.9193H11.3022L11.303 4.27537L1.77031 13.8081L0 12.0378L9.53444 2.50333L1.88701 2.50419L1.88787 0H13.8063Z" fill="#0E0D0B" id="Union" />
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
          <ButtonMaskTablet2 />
          <div className="absolute bg-[#0e0d0b] inset-0 opacity-88 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I59:583286;60:726019">
            <img loading="lazy" decoding="async" alt="Smartspanner branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage2} />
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
      <HeaderTablet2 />
      <ImageContainerTablet2 />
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
      <h3 className="block leading-[27px] relative shrink-0 text-[#f02da1] text-[17px] w-full" data-node-id="I120:317798;13:7656">
        Nebulae Software
      </h3>
      <h4 className="block leading-[52px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[48px] w-full" data-node-id="I120:317798;13:7657">
        Cloud software partner branded for startup transformation
      </h4>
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
      <div className="h-[40px] relative shrink-0 w-full" data-name="Button/Primary" data-node-id="I120:317798;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#f02da1] inset-0 rounded-[24px]" data-name="Background" data-node-id="I120:317798;13:7671;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[#0a0b10] text-[17px] text-center whitespace-nowrap" data-node-id="I120:317798;13:7671;52:155568">
              Discover the vision
            </p>
            <div aria-hidden className="relative shrink-0 size-[14px]" role="presentation" data-name="Icon" data-node-id="I120:317798;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I120:317798;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="13.8081" preserveAspectRatio="none" viewBox="0 0 13.8072 13.8081" width="13.8072">
                  <path d="M13.8063 0L13.8072 11.9193H11.3022L11.303 4.27537L1.77031 13.8081L0 12.0378L9.53444 2.50333L1.88701 2.50419L1.88787 0H13.8063Z" fill="#0A0B10" id="Union" />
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
          <ButtonMaskTablet3 />
          <div className="absolute bg-[#0a0b10] inset-0 opacity-88 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I120:317798;60:726019">
            <img loading="lazy" decoding="async" alt="Nebulae visual identity detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage3} />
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
      <HeaderTablet3 />
      <ImageContainerTablet3 />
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
      <h3 className="block leading-[27px] relative shrink-0 text-[#ff4747] text-[17px] w-full" data-node-id="I61:771520;13:7656">
        Portuguese Resuscitation Council
      </h3>
      <h4 className="block leading-[52px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[48px] w-full" data-node-id="I61:771520;13:7657">
        A life-saving mission evolved into trusted public identity
      </h4>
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
      <div className="h-[40px] relative shrink-0 w-full" data-name="Button/Primary" data-node-id="I61:771520;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#ff4747] inset-0 rounded-[24px]" data-name="Background" data-node-id="I61:771520;13:7671;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[#120d0d] text-[17px] text-center whitespace-nowrap" data-node-id="I61:771520;13:7671;52:155568">
              See the impact
            </p>
            <div aria-hidden className="relative shrink-0 size-[14px]" role="presentation" data-name="Icon" data-node-id="I61:771520;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I61:771520;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="13.8081" preserveAspectRatio="none" viewBox="0 0 13.8072 13.8081" width="13.8072">
                  <path d="M13.8063 0L13.8072 11.9193H11.3022L11.303 4.27537L1.77031 13.8081L0 12.0378L9.53444 2.50333L1.88701 2.50419L1.88787 0H13.8063Z" fill="#120D0D" id="Union" />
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
          <ButtonMaskTablet4 />
          <div className="absolute bg-[#120d0d] inset-0 opacity-88 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I61:771520;60:726019">
            <img loading="lazy" decoding="async" alt="CPR branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage4} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerTablet4() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip relative rounded-[32px] shrink-0 w-full z-[3]" data-name="Container" data-node-id="I61:771520;190:81801">
      <HeaderTablet4 />
      <ImageContainerTablet4 />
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
      <h3 className="block leading-[27px] relative shrink-0 text-[#5295ff] text-[17px] w-full" data-node-id="I159:24186;13:7656">{`Slägen & Zonen`}</h3>
      <h4 className="block leading-[52px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[48px] w-full" data-node-id="I159:24186;13:7657">
        Bespoke tailoring reborn as modern executive menswear
      </h4>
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
      <div className="h-[40px] relative shrink-0 w-full" data-name="Button/Primary" data-node-id="I159:24186;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#5295ff] inset-0 rounded-[24px]" data-name="Background" data-node-id="I159:24186;13:7671;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[#090c10] text-[17px] text-center whitespace-nowrap" data-node-id="I159:24186;13:7671;52:155568">
              Explore the brand
            </p>
            <div aria-hidden className="relative shrink-0 size-[14px]" role="presentation" data-name="Icon" data-node-id="I159:24186;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I159:24186;13:7671;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="13.8081" preserveAspectRatio="none" viewBox="0 0 13.8072 13.8081" width="13.8072">
                  <path d="M13.8063 0L13.8072 11.9193H11.3022L11.303 4.27537L1.77031 13.8081L0 12.0378L9.53444 2.50333L1.88701 2.50419L1.88787 0H13.8063Z" fill="#090C10" id="Union" />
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
          <ButtonMaskTablet5 />
          <div className="absolute bg-[#090c10] inset-0 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I159:24186;60:726019">
            <img loading="lazy" decoding="async" alt="Slagen and Zonen branding detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage5} />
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
      <HeaderTablet5 />
      <ImageContainerTablet5 />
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
    <main className="bg-[#050505] content-stretch cursor-pointer flex flex-col items-center relative shrink-0 w-full z-[2]" tabIndex={-1} data-name="List" data-node-id="17:47372">
      <a aria-label="ECO case study" className="max-w-[1000px] relative rounded-[32px] shrink-0 w-full" href="/eco-economia-online" target="_self" data-name="Case Study Card" data-node-id="97:47406">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[32px] relative size-full">
            <CardTablet />
          </div>
        </div>
      </a>
      <a aria-label="OSM The Art of Engineering case study" className="max-w-[1000px] relative rounded-[32px] shrink-0 w-full" href="/osm-the-art-of-engineering" target="_self" data-name="Case Study Card" data-node-id="97:47852">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[32px] relative size-full">
            <CardTablet1 />
          </div>
        </div>
      </a>
      <a aria-label="Smartspanner case study" className="max-w-[1000px] relative rounded-[32px] shrink-0 w-full" href="/smartspanner" target="_self" data-name="Case Study Card" data-node-id="59:583286">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[32px] relative size-full">
            <CardTablet2 />
          </div>
        </div>
      </a>
      <a aria-label="Nebulae Software case study" className="max-w-[1000px] relative rounded-[32px] shrink-0 w-full" href="/nebulae-software" target="_self" data-name="Case Study Card" data-node-id="120:317798">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[32px] relative size-full">
            <CardTablet3 />
          </div>
        </div>
      </a>
      <a aria-label="Portuguese Resuscitation Council case study" className="max-w-[1000px] relative rounded-[32px] shrink-0 w-full" href="/cpr-portuguese-resuscitation-council" target="_self" data-name="Case Study Card" data-node-id="61:771520">
        <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[32px] relative size-full">
            <CardTablet4 />
          </div>
        </div>
      </a>
      <a aria-label="Slägen & Zonen case study" className="max-w-[1000px] relative rounded-[32px] shrink-0 w-full" href="/slagen-and-zonen" target="_self" data-name="Case Study Card" data-node-id="159:24186">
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
      <div aria-hidden className="block h-[536px] pointer-events-none sticky top-0 z-[1]" role="presentation" tabIndex={-1} data-name="Video Background"><PortfolioVideo assetId="d819a86ac372e3cbc4ac9cbf0a3d5dab8bb0d75e" decorative /></div>
    </div>
  );
}

function TabletTablet() {
  return (
    <div className="bg-[#050505] content-stretch flex flex-col isolate items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-14_8934" data-height="4378" data-name="Tablet" data-node-id="14:8934" data-width="720">
      <CardAboutTablet />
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

function Frame6Laptop() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-node-id="I97:42841;187:159769">
      <h2 className="[word-break:break-word] block font-['Manrope:Bold',sans-serif] font-bold leading-[31px] max-w-[422px] opacity-88 relative shrink-0 text-[#ffffffe0] text-[23px] text-center w-full" data-node-id="I97:42841;97:42727">
        Freelance Design Systems Architect and Brand Identity Lead
      </h2>
    </div>
  );
}

function TextLaptop() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-full" data-name="Text" data-node-id="I97:42841;97:42725">
      <h1 className="[word-break:break-word] block font-['Manrope:Bold',sans-serif] font-bold leading-[64px] relative shrink-0 text-[#ffffffe0] text-[55px] text-center w-full" data-node-id="I97:42841;97:42726">
        Rafael Matos da Silva
      </h1>
      <Frame6Laptop />
    </div>
  );
}

function ContentLaptop() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I97:42841;97:42721">
      <div className="relative rounded-[100px] shrink-0 size-[168px]" data-name="profilepicture" data-node-id="I97:42841;243:5600">
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <div className="-translate-y-1/2 absolute aspect-[360/360] left-0 right-0 top-1/2" data-name="Colorshift" data-node-id="I97:42841;243:5600;236:61850">
            <div className="absolute bg-[#ff4747] inset-0" data-name="Background" data-node-id="I97:42841;243:5600;236:61850;75:112914" />
          </div>
          <div className="absolute inset-[-2.23%]" data-name="Picture" data-node-id="I97:42841;243:5600;2129:7832">
            <img alt="Rafael Matos da Silva" className="absolute block inset-0 max-w-none size-full" height="175.5" src={imgPicture2} width="175.5" />
          </div>
        </div>
        <div aria-hidden className="absolute border-[0.5px] border-black border-solid inset-0 pointer-events-none rounded-[100px]" />
      </div>
      <TextLaptop />
    </div>
  );
}

function ActionsLaptop() {
  return (
    <div className="content-start cursor-pointer flex flex-wrap gap-[16px] items-start justify-center relative shrink-0 w-full" data-name="Actions" data-node-id="I97:42841;97:42728">
      <a aria-label="Book a Session" className="backdrop-blur-[12px] bg-[#242424cc] h-[48px] min-w-[48px] relative rounded-[32px] shrink-0" href="/book-a-session" target="_self" data-name="Button/Secondary" data-node-id="I97:42841;97:42729">
        <div aria-hidden className="absolute border-3 border-[#242424cc] border-solid inset-0 pointer-events-none rounded-[32px]" />
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="opacity-48 relative shrink-0 size-[16px]" data-name="Icon" data-node-id="I97:42841;97:42729;29:284185">
              <div className="absolute inset-[-0.43%_0.7%_0.43%_-0.7%]" data-name="union" data-node-id="I97:42841;97:42729;29:284185;2025:9745">
                <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16.001 16" width="16.001">
                  <g id="union">
                    <path clipRule="evenodd" d="M16.001 14C16.001 15.1046 15.1055 16 14.001 16H2C0.895431 16 0 15.1046 0 14V5.2627H16.001V14ZM10.5693 10.5693V13.7959H13.7959V10.5693H10.5693Z" fill="white" fillOpacity="0.88" fillRule="evenodd" />
                    <path d="M14.001 0C15.1055 0 16.001 0.895431 16.001 2V2.53516H0V2C0 0.895431 0.895431 0 2 0H14.001Z" fill="white" fillOpacity="0.88" />
                  </g>
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px] text-center" data-node-id="I97:42841;97:42729;4:255">
              Book a Session
            </p>
          </div>
        </div>
      </a>
      <a aria-label="Connect on Linkedin" className="backdrop-blur-[12px] bg-[#242424cc] h-[48px] min-w-[48px] relative rounded-[32px] shrink-0" href="https://www.linkedin.com/in/rafaelmatosdasilva" target="_blank" rel="noopener noreferrer" data-name="Button/Secondary" data-node-id="I97:42841;97:42730">
        <div aria-hidden className="absolute border-3 border-[#242424cc] border-solid inset-0 pointer-events-none rounded-[32px]" />
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="opacity-48 relative shrink-0 size-[16px]" data-name="Icon" data-node-id="I97:42841;97:42730;29:284185">
              <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
                <path clipRule="evenodd" d="M2 0C0.895431 0 0 0.895433 0 2.00001V14C0 15.1046 0.895431 16 2 16H14C15.1046 16 16 15.1046 16 14V2.00001C16 0.895433 15.1046 0 14 0H2ZM4.1619 5.11939C4.88639 5.11939 5.33743 4.64838 5.33743 4.05979C5.32381 3.45784 4.88639 3.00001 4.1757 3.00001C3.46447 3.00001 3 3.45784 3 4.05979C3 4.64838 3.45085 5.11939 4.14829 5.11939H4.1619ZM5.2006 12.09V5.95653H3.12264V12.09H5.2006ZM6.35104 12.09H8.42881V8.66514C8.42881 8.48201 8.44243 8.29852 8.49727 8.16776C8.64743 7.80132 8.98934 7.42205 9.56348 7.42205C10.3152 7.42205 10.6161 7.98445 10.6161 8.80908V12.09H12.6938V8.57321C12.6938 6.68934 11.6689 5.81269 10.3018 5.81269C9.1995 5.81269 8.70516 6.40706 8.42899 6.82492V5.95663H6.35122C6.37819 6.53015 6.35122 12.0538 6.35104 12.09Z" fill="white" fillOpacity="0.88" fillRule="evenodd" id="Union" />
              </svg>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px] text-center" data-node-id="I97:42841;97:42730;4:255">
              Linkedin
            </p>
          </div>
        </div>
      </a>
      <a aria-label="Connect on GitHub" className="backdrop-blur-[12px] bg-[#242424cc] h-[48px] min-w-[48px] relative rounded-[32px] shrink-0" href="https://github.com/rafaelmatosdasilva" target="_blank" rel="noopener noreferrer" data-name="Button/Secondary" data-node-id="I97:42841;2173:8372">
        <div aria-hidden className="absolute border-3 border-[#242424cc] border-solid inset-0 pointer-events-none rounded-[32px]" />
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="opacity-48 relative shrink-0 size-[16px]" data-name="Icon" data-node-id="I97:42841;2173:8372;29:284185">
              <div aria-hidden className="-translate-y-1/2 absolute h-[18.2px] left-[-8.71%] right-[-8.71%] top-[calc(50%-0.25px)]" role="presentation" data-name="Union" data-node-id="I97:42841;2173:8372;29:284185;2173:8405">
                <svg className="absolute block inset-0 size-full" fill="none" height="18.2001" preserveAspectRatio="none" viewBox="0 0 18.7881 18.2001" width="18.7881">
                  <path d="M9.375 0C14.5684 0.000101488 18.7881 4.23919 18.7881 9.43262C18.788 13.5409 16.1827 16.8636 12.8623 18.1289C12.3121 18.3494 11.8536 18.0365 11.8535 17.4863V15.5791C11.8535 14.5707 11.4297 13.6906 10.8066 13.2861C13.2643 12.9736 14.9706 11.2671 14.9707 9.01074C14.9707 8.05793 14.6579 7.12264 14.0713 6.4248C14.309 5.79995 14.2734 4.51535 14.0166 4.02051C13.2824 3.92849 12.2735 4.31342 11.7041 4.82715C11.0446 4.62395 10.3102 4.51465 9.41113 4.51465C8.51209 4.51466 7.77981 4.62428 7.08203 4.84473C6.49539 4.31177 5.50379 3.92653 4.76953 4.01855C4.49552 4.54969 4.45966 5.83366 4.69727 6.43945C4.14705 7.10086 3.81738 8.09049 3.81738 9.00879C3.81743 11.2651 5.52322 13.0073 7.94434 13.3008H7.94629C7.72582 13.4848 7.48827 13.7598 7.17578 14.0723C6.75426 14.4937 6.46275 14.6581 6.00293 14.6582C5.54282 14.6582 5.15719 14.4207 4.79102 13.8877C4.31366 13.2091 3.85522 12.8789 3.32227 12.8789C2.95428 12.879 2.58797 13.0443 2.58789 13.2646C2.58789 13.3758 2.66137 13.4662 2.88184 13.4854C3.30338 13.5391 3.52337 13.8346 3.72461 14.3291C4.23839 15.5579 4.95445 16.2188 6.16602 16.2188C6.45922 16.2187 6.78914 16.1444 7.0459 16.0352V17.5039C7.04563 17.9983 6.56772 18.3295 6.07324 18.1455C2.58621 16.8801 8.25799e-05 13.5043 0 9.43066C0 4.23909 4.18343 0 9.375 0Z" fill="white" fillOpacity="0.88" id="Union" />
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px] text-center" data-node-id="I97:42841;2173:8372;4:255">
              Github
            </p>
          </div>
        </div>
      </a>
    </div>
  );
}

function CardAboutLaptop() {
  return (
    <header className="relative shrink-0 w-full z-[3]" data-name="Card About" data-node-id="97:42841">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[20px] items-center justify-center pb-[48px] pt-[80px] px-[40px] relative size-full">
          <div className="absolute h-[664px] left-0 mix-blend-lighten opacity-16 right-0 top-0" data-name="Colorshift" data-node-id="I97:42841;468:35801">
            <div className="absolute bg-[#ff4747] inset-0" data-name="Background" data-node-id="I97:42841;468:35801;75:112914" />
          </div>
          <div className="absolute bg-gradient-to-t bottom-0 from-[#050505] h-[664px] left-0 right-0 to-[#05050500]" data-name="Gradient Bottom" data-node-id="I97:42841;468:31604" />
          <ContentLaptop />
          <ActionsLaptop />
        </div>
      </div>
    </header>
  );
}

function ImageContainerLaptop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[408px] items-start min-w-px overflow-clip pb-[72px] relative rounded-[16px]" data-name="Image Container" data-node-id="I97:47405;161:24720">
      <div className="absolute bg-[#090c09] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I97:47405;161:26522">
        <img alt="ECO system and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage} />
      </div>
    </div>
  );
}

function TitleLaptop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I97:47405;187:98994">
      <h3 className="block leading-[26px] relative shrink-0 text-[#18d818] text-[18px] whitespace-nowrap" data-node-id="I97:47405;23:3011">
        ECO - Economia Online
      </h3>
      <h4 className="block leading-[64px] max-w-[820px] min-w-full relative shrink-0 text-[#ffffffe0] text-[55px] w-[min-content]" data-node-id="I97:47405;1:61">{`Portugal's first mobile-native platform reshaping financial news`}</h4>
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
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-clip relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I97:47405;163:51263">
      <div className="h-[48px] relative shrink-0" data-name="Button/Primary" data-node-id="I97:47405;6:661">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#18d818] inset-0 rounded-[32px]" data-name="Background" data-node-id="I97:47405;6:661;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#090c09] text-[18px] text-center whitespace-nowrap" data-node-id="I97:47405;6:661;52:155568">
              See the product
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I97:47405;6:661;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I97:47405;6:661;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#090C09" id="Union" />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[440px] min-w-[640px] relative" data-name="Content" data-node-id="I97:47405;1:59">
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
      <h3 className="block leading-[26px] relative shrink-0 text-[#ff4747] text-[18px] whitespace-nowrap" data-node-id="I97:47851;432:79516">
        OSM - The Art of Engineering
      </h3>
      <h4 className="block leading-[64px] max-w-[820px] min-w-full relative shrink-0 text-[#ffffffe0] text-[55px] w-[min-content]" data-node-id="I97:47851;432:79517">
        Engineering heritage redesigned into an industrial reference
      </h4>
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
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-clip relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I97:47851;432:79523">
      <div className="h-[48px] relative shrink-0" data-name="Button/Primary" data-node-id="I97:47851;432:79524">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#ff4747] inset-0 rounded-[32px]" data-name="Background" data-node-id="I97:47851;432:79524;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#120d0d] text-[18px] text-center whitespace-nowrap" data-node-id="I97:47851;432:79524;52:155568">
              Inside the rebrand
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I97:47851;432:79524;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I97:47851;432:79524;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#120D0D" id="Union" />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[440px] min-w-[640px] relative" data-name="Content" data-node-id="I97:47851;432:79513">
      <HeaderLaptop1 />
      <ButtonMaskLaptop1 />
    </div>
  );
}

function ImageContainerLaptop1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[408px] items-start min-w-px overflow-clip pb-[72px] relative rounded-[16px]" data-name="Image Container" data-node-id="I97:47851;432:79511">
      <div className="absolute bg-[#120d0d] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I97:47851;432:79512">
        <img loading="lazy" decoding="async" alt="OSM system and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage1} />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[408px] items-start min-w-px overflow-clip pb-[72px] relative rounded-[16px]" data-name="Image Container" data-node-id="I59:583285;161:24720">
      <div className="absolute bg-[#0e0d0b] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I59:583285;161:26522">
        <img loading="lazy" decoding="async" alt="Smartspanner branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage2} />
      </div>
    </div>
  );
}

function TitleLaptop2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I59:583285;187:98994">
      <h3 className="block leading-[26px] relative shrink-0 text-[#ffb92e] text-[18px] whitespace-nowrap" data-node-id="I59:583285;23:3011">
        Smartspanner
      </h3>
      <h4 className="block leading-[64px] max-w-[820px] min-w-full relative shrink-0 text-[#ffffffe0] text-[55px] w-[min-content]" data-node-id="I59:583285;1:61">
        Proactive maintenance tools designed for global operations
      </h4>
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
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-clip relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I59:583285;163:51263">
      <div className="h-[48px] relative shrink-0" data-name="Button/Primary" data-node-id="I59:583285;6:661">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#ffb92e] inset-0 rounded-[32px]" data-name="Background" data-node-id="I59:583285;6:661;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#0e0d0b] text-[18px] text-center whitespace-nowrap" data-node-id="I59:583285;6:661;52:155568">
              Explore the experience
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I59:583285;6:661;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I59:583285;6:661;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#0E0D0B" id="Union" />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[440px] min-w-[640px] relative" data-name="Content" data-node-id="I59:583285;1:59">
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
      <h3 className="block leading-[26px] relative shrink-0 text-[#f02da1] text-[18px] whitespace-nowrap" data-node-id="I120:317797;432:79516">
        Nebulae Software
      </h3>
      <h4 className="block leading-[64px] max-w-[820px] min-w-full relative shrink-0 text-[#ffffffe0] text-[55px] w-[min-content]" data-node-id="I120:317797;432:79517">
        Cloud software partner branded for startup transformation
      </h4>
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
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-clip relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I120:317797;432:79523">
      <div className="h-[48px] relative shrink-0" data-name="Button/Primary" data-node-id="I120:317797;432:79524">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#f02da1] inset-0 rounded-[32px]" data-name="Background" data-node-id="I120:317797;432:79524;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#0a0b10] text-[18px] text-center whitespace-nowrap" data-node-id="I120:317797;432:79524;52:155568">
              Discover the vision
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I120:317797;432:79524;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I120:317797;432:79524;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#0A0B10" id="Union" />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[440px] min-w-[640px] relative" data-name="Content" data-node-id="I120:317797;432:79513">
      <HeaderLaptop3 />
      <ButtonMaskLaptop3 />
    </div>
  );
}

function ImageContainerLaptop3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[408px] items-start min-w-px overflow-clip pb-[72px] relative rounded-[16px]" data-name="Image Container" data-node-id="I120:317797;432:79511">
      <div className="absolute bg-[#0a0b10] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I120:317797;432:79512">
        <img loading="lazy" decoding="async" alt="Nebulae visual identity detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage3} />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[408px] items-start min-w-px overflow-clip pb-[72px] relative rounded-[16px]" data-name="Image Container" data-node-id="I61:771521;161:24720">
      <div className="absolute bg-[#120d0d] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I61:771521;161:26522">
        <img loading="lazy" decoding="async" alt="CPR branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage4} />
      </div>
    </div>
  );
}

function TitleLaptop4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I61:771521;187:98994">
      <h3 className="block leading-[26px] relative shrink-0 text-[#ff4747] text-[18px] whitespace-nowrap" data-node-id="I61:771521;23:3011">
        Portuguese Resuscitation Council
      </h3>
      <h4 className="block leading-[64px] max-w-[820px] min-w-full relative shrink-0 text-[#ffffffe0] text-[55px] w-[min-content]" data-node-id="I61:771521;1:61">
        A life-saving mission evolved into trusted public identity
      </h4>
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
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-clip relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I61:771521;163:51263">
      <div className="h-[48px] relative shrink-0" data-name="Button/Primary" data-node-id="I61:771521;6:661">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#ff4747] inset-0 rounded-[32px]" data-name="Background" data-node-id="I61:771521;6:661;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#120d0d] text-[18px] text-center whitespace-nowrap" data-node-id="I61:771521;6:661;52:155568">
              See the impact
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I61:771521;6:661;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I61:771521;6:661;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#120D0D" id="Union" />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[440px] min-w-[640px] relative" data-name="Content" data-node-id="I61:771521;1:59">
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
      <h3 className="block leading-[26px] relative shrink-0 text-[#5295ff] text-[18px] whitespace-nowrap" data-node-id="I159:24185;432:79516">{`Slägen & Zonen`}</h3>
      <h4 className="block leading-[64px] max-w-[820px] min-w-full relative shrink-0 text-[#ffffffe0] text-[55px] w-[min-content]" data-node-id="I159:24185;432:79517">
        Bespoke tailoring reborn as modern executive menswear
      </h4>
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
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-clip relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I159:24185;432:79523">
      <div className="h-[48px] relative shrink-0" data-name="Button/Primary" data-node-id="I159:24185;432:79524">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#5295ff] inset-0 rounded-[32px]" data-name="Background" data-node-id="I159:24185;432:79524;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#090c10] text-[18px] text-center whitespace-nowrap" data-node-id="I159:24185;432:79524;52:155568">
              Explore the brand
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I159:24185;432:79524;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I159:24185;432:79524;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#090C10" id="Union" />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[440px] min-w-[640px] relative" data-name="Content" data-node-id="I159:24185;432:79513">
      <HeaderLaptop5 />
      <ButtonMaskLaptop5 />
    </div>
  );
}

function ImageContainerLaptop5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[408px] items-start min-w-px overflow-clip pb-[72px] relative rounded-[16px]" data-name="Image Container" data-node-id="I159:24185;432:79511">
      <div className="absolute bg-[#090c10] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I159:24185;432:79512">
        <img loading="lazy" decoding="async" alt="Slagen and Zonen branding detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage5} />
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
    <main className="bg-[#050505] content-stretch cursor-pointer flex flex-col items-center relative shrink-0 w-full z-[2]" tabIndex={-1} data-name="List" data-node-id="17:47373">
      <a aria-label="ECO case study" className="relative rounded-[32px] shrink-0 w-full" href="/eco-economia-online" target="_self" data-name="Case Study Card" data-node-id="97:47405">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center p-[72px] relative size-full">
            <ContainerLaptop />
            <div className="absolute bg-[#0f150f] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I97:47405;111:252952" />
          </div>
        </div>
      </a>
      <a aria-label="OSM The Art of Engineering case study" className="relative rounded-[32px] shrink-0 w-full" href="/osm-the-art-of-engineering" target="_self" data-name="Case Study Card" data-node-id="97:47851">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center p-[72px] relative size-full">
            <ContainerLaptop1 />
            <div className="absolute bg-[#1d1616] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I97:47851;432:79525" />
          </div>
        </div>
      </a>
      <a aria-label="Smartspanner case study" className="relative rounded-[32px] shrink-0 w-full" href="/smartspanner" target="_self" data-name="Case Study Card" data-node-id="59:583285">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center p-[72px] relative size-full">
            <ContainerLaptop2 />
            <div className="absolute bg-[#171512] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I59:583285;111:252952" />
          </div>
        </div>
      </a>
      <a aria-label="Nebulae Software case study" className="relative rounded-[32px] shrink-0 w-full" href="/nebulae-software" target="_self" data-name="Case Study Card" data-node-id="120:317797">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center p-[72px] relative size-full">
            <ContainerLaptop3 />
            <div className="absolute bg-[#131320] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I120:317797;432:79525" />
          </div>
        </div>
      </a>
      <a aria-label="Portuguese Resuscitation Council case study" className="relative rounded-[32px] shrink-0 w-full" href="/cpr-portuguese-resuscitation-council" target="_self" data-name="Case Study Card" data-node-id="61:771521">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center p-[72px] relative size-full">
            <ContainerLaptop4 />
            <div className="absolute bg-[#1d1616] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I61:771521;111:252952" />
          </div>
        </div>
      </a>
      <a aria-label="Slägen & Zonen case study" className="relative rounded-[32px] shrink-0 w-full" href="/slagen-and-zonen" target="_self" data-name="Case Study Card" data-node-id="159:24185">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center p-[72px] relative size-full">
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
      <div aria-hidden className="block h-[560px] pointer-events-none sticky top-0 z-[1]" role="presentation" tabIndex={-1} data-name="Video Background"><PortfolioVideo assetId="d819a86ac372e3cbc4ac9cbf0a3d5dab8bb0d75e" decorative /></div>
    </div>
  );
}

function LaptopLaptop() {
  return (
    <div className="bg-[#050505] content-stretch flex flex-col isolate items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-13_7477" data-height="4188" data-name="Laptop" data-node-id="13:7477" data-width="1140">
      <CardAboutLaptop />
      <ListLaptop />
      <VideoBackgroundLaptop />
    </div>
  );
}

function Frame6Desktop() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-node-id="I97:42818;187:159769">
      <h2 className="[word-break:break-word] block font-['Manrope:Bold',sans-serif] font-bold leading-[34px] max-w-[432px] opacity-88 relative shrink-0 text-[#ffffffe0] text-[23px] text-center w-full" data-node-id="I97:42818;97:42727">
        Freelance Design Systems Architect and Brand Identity Lead
      </h2>
    </div>
  );
}

function TextDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-full" data-name="Text" data-node-id="I97:42818;97:42725">
      <h1 className="[word-break:break-word] block font-['Manrope:Bold',sans-serif] font-bold leading-[70px] relative shrink-0 text-[#ffffffe0] text-[61px] text-center w-full" data-node-id="I97:42818;97:42726">
        Rafael Matos da Silva
      </h1>
      <Frame6Desktop />
    </div>
  );
}

function ContentDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I97:42818;97:42721">
      <div className="relative rounded-[100px] shrink-0 size-[178px]" data-name="profilepicture" data-node-id="I97:42818;243:5600">
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <div className="-translate-y-1/2 absolute aspect-[360/360] left-0 right-0 top-1/2" data-name="Colorshift" data-node-id="I97:42818;243:5600;236:61850">
            <div className="absolute bg-[#ff4747] inset-0" data-name="Background" data-node-id="I97:42818;243:5600;236:61850;75:112914" />
          </div>
          <div className="absolute inset-[-2.23%]" data-name="Picture" data-node-id="I97:42818;243:5600;2129:7832">
            <img alt="Rafael Matos da Silva" className="absolute block inset-0 max-w-none size-full" height="185.946" src={imgPicture3} width="185.946" />
          </div>
        </div>
        <div aria-hidden className="absolute border-[0.5px] border-black border-solid inset-0 pointer-events-none rounded-[100px]" />
      </div>
      <TextDesktop />
    </div>
  );
}

function ActionsDesktop() {
  return (
    <div className="content-start cursor-pointer flex flex-wrap gap-[24px] items-start justify-center relative shrink-0 w-full" data-name="Actions" data-node-id="I97:42818;97:42728">
      <a aria-label="Book a Session" className="backdrop-blur-[12px] bg-[#242424cc] h-[48px] min-w-[48px] relative rounded-[32px] shrink-0" href="/book-a-session" target="_self" data-name="Button/Secondary" data-node-id="I97:42818;97:42729">
        <div aria-hidden className="absolute border-3 border-[#242424cc] border-solid inset-0 pointer-events-none rounded-[32px]" />
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="opacity-48 relative shrink-0 size-[16px]" data-name="Icon" data-node-id="I97:42818;97:42729;29:284185">
              <div className="absolute inset-[-0.43%_0.7%_0.43%_-0.7%]" data-name="union" data-node-id="I97:42818;97:42729;29:284185;2025:9745">
                <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16.001 16" width="16.001">
                  <g id="union">
                    <path clipRule="evenodd" d="M16.001 14C16.001 15.1046 15.1055 16 14.001 16H2C0.895431 16 0 15.1046 0 14V5.2627H16.001V14ZM10.5693 10.5693V13.7959H13.7959V10.5693H10.5693Z" fill="white" fillOpacity="0.88" fillRule="evenodd" />
                    <path d="M14.001 0C15.1055 0 16.001 0.895431 16.001 2V2.53516H0V2C0 0.895431 0.895431 0 2 0H14.001Z" fill="white" fillOpacity="0.88" />
                  </g>
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px] text-center" data-node-id="I97:42818;97:42729;4:255">
              Book a Session
            </p>
          </div>
        </div>
      </a>
      <a aria-label="Connect on Linkedin" className="backdrop-blur-[12px] bg-[#242424cc] h-[48px] min-w-[48px] relative rounded-[32px] shrink-0" href="https://www.linkedin.com/in/rafaelmatosdasilva" target="_blank" rel="noopener noreferrer" data-name="Button/Secondary" data-node-id="I97:42818;97:42730">
        <div aria-hidden className="absolute border-3 border-[#242424cc] border-solid inset-0 pointer-events-none rounded-[32px]" />
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="opacity-48 relative shrink-0 size-[16px]" data-name="Icon" data-node-id="I97:42818;97:42730;29:284185">
              <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
                <path clipRule="evenodd" d="M2 0C0.895431 0 0 0.895433 0 2.00001V14C0 15.1046 0.895431 16 2 16H14C15.1046 16 16 15.1046 16 14V2.00001C16 0.895433 15.1046 0 14 0H2ZM4.1619 5.11939C4.88639 5.11939 5.33743 4.64838 5.33743 4.05979C5.32381 3.45784 4.88639 3.00001 4.1757 3.00001C3.46447 3.00001 3 3.45784 3 4.05979C3 4.64838 3.45085 5.11939 4.14829 5.11939H4.1619ZM5.2006 12.09V5.95653H3.12264V12.09H5.2006ZM6.35104 12.09H8.42881V8.66514C8.42881 8.48201 8.44243 8.29852 8.49727 8.16776C8.64743 7.80132 8.98934 7.42205 9.56348 7.42205C10.3152 7.42205 10.6161 7.98445 10.6161 8.80908V12.09H12.6938V8.57321C12.6938 6.68934 11.6689 5.81269 10.3018 5.81269C9.1995 5.81269 8.70516 6.40706 8.42899 6.82492V5.95663H6.35122C6.37819 6.53015 6.35122 12.0538 6.35104 12.09Z" fill="white" fillOpacity="0.88" fillRule="evenodd" id="Union" />
              </svg>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px] text-center" data-node-id="I97:42818;97:42730;4:255">
              Linkedin
            </p>
          </div>
        </div>
      </a>
      <a aria-label="Connect on GitHub" className="backdrop-blur-[12px] bg-[#242424cc] h-[48px] min-w-[48px] relative rounded-[32px] shrink-0" href="https://github.com/rafaelmatosdasilva" target="_blank" rel="noopener noreferrer" data-name="Button/Secondary" data-node-id="I97:42818;2173:8372">
        <div aria-hidden className="absolute border-3 border-[#242424cc] border-solid inset-0 pointer-events-none rounded-[32px]" />
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
            <div className="opacity-48 relative shrink-0 size-[16px]" data-name="Icon" data-node-id="I97:42818;2173:8372;29:284185">
              <div aria-hidden className="-translate-y-1/2 absolute h-[18.2px] left-[-8.71%] right-[-8.71%] top-[calc(50%-0.25px)]" role="presentation" data-name="Union" data-node-id="I97:42818;2173:8372;29:284185;2173:8405">
                <svg className="absolute block inset-0 size-full" fill="none" height="18.2001" preserveAspectRatio="none" viewBox="0 0 18.7881 18.2001" width="18.7881">
                  <path d="M9.375 0C14.5684 0.000101488 18.7881 4.23919 18.7881 9.43262C18.788 13.5409 16.1827 16.8636 12.8623 18.1289C12.3121 18.3494 11.8536 18.0365 11.8535 17.4863V15.5791C11.8535 14.5707 11.4297 13.6906 10.8066 13.2861C13.2643 12.9736 14.9706 11.2671 14.9707 9.01074C14.9707 8.05793 14.6579 7.12264 14.0713 6.4248C14.309 5.79995 14.2734 4.51535 14.0166 4.02051C13.2824 3.92849 12.2735 4.31342 11.7041 4.82715C11.0446 4.62395 10.3102 4.51465 9.41113 4.51465C8.51209 4.51466 7.77981 4.62428 7.08203 4.84473C6.49539 4.31177 5.50379 3.92653 4.76953 4.01855C4.49552 4.54969 4.45966 5.83366 4.69727 6.43945C4.14705 7.10086 3.81738 8.09049 3.81738 9.00879C3.81743 11.2651 5.52322 13.0073 7.94434 13.3008H7.94629C7.72582 13.4848 7.48827 13.7598 7.17578 14.0723C6.75426 14.4937 6.46275 14.6581 6.00293 14.6582C5.54282 14.6582 5.15719 14.4207 4.79102 13.8877C4.31366 13.2091 3.85522 12.8789 3.32227 12.8789C2.95428 12.879 2.58797 13.0443 2.58789 13.2646C2.58789 13.3758 2.66137 13.4662 2.88184 13.4854C3.30338 13.5391 3.52337 13.8346 3.72461 14.3291C4.23839 15.5579 4.95445 16.2188 6.16602 16.2188C6.45922 16.2187 6.78914 16.1444 7.0459 16.0352V17.5039C7.04563 17.9983 6.56772 18.3295 6.07324 18.1455C2.58621 16.8801 8.25799e-05 13.5043 0 9.43066C0 4.23909 4.18343 0 9.375 0Z" fill="white" fillOpacity="0.88" id="Union" />
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px] text-center" data-node-id="I97:42818;2173:8372;4:255">
              Github
            </p>
          </div>
        </div>
      </a>
    </div>
  );
}

function CardAboutDesktop() {
  return (
    <header className="relative shrink-0 w-full z-[4]" data-name="Card About" data-node-id="97:42818">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-center justify-center pb-[48px] pt-[104px] px-[48px] relative size-full">
          <div className="absolute h-[664px] left-0 mix-blend-lighten opacity-16 right-0 top-0" data-name="Colorshift" data-node-id="I97:42818;468:35801">
            <div className="absolute bg-[#ff4747] inset-0" data-name="Background" data-node-id="I97:42818;468:35801;75:112914" />
          </div>
          <div className="absolute bg-gradient-to-t bottom-0 from-[#050505] h-[664px] left-0 right-0 to-[#05050500]" data-name="Gradient Bottom" data-node-id="I97:42818;468:31604" />
          <ContentDesktop />
          <ActionsDesktop />
        </div>
      </div>
    </header>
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
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[464px] items-start min-w-px overflow-clip pb-[96px] relative rounded-[16px]" data-name="Image Container" data-node-id="I97:47404;161:24720">
      <div className="absolute bg-[#090c09] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I97:47404;161:26522">
        <img alt="ECO system and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage} />
      </div>
    </div>
  );
}

function TitleDesktop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I97:47404;187:98994">
      <h3 className="block leading-[26px] relative shrink-0 text-[#18d818] text-[18px] whitespace-nowrap" data-node-id="I97:47404;23:3011">
        ECO - Economia Online
      </h3>
      <h4 className="block leading-[70px] max-w-[764px] min-w-full relative shrink-0 text-[#ffffffe0] text-[61px] w-[min-content]" data-node-id="I97:47404;1:61">{`Portugal's first mobile-native platform reshaping financial news`}</h4>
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
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-clip relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I97:47404;163:51263">
      <div className="h-[48px] relative shrink-0" data-name="Button/Primary" data-node-id="I97:47404;6:661">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#18d818] inset-0 rounded-[32px]" data-name="Background" data-node-id="I97:47404;6:661;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#090c09] text-[18px] text-center whitespace-nowrap" data-node-id="I97:47404;6:661;52:155568">
              See the product
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I97:47404;6:661;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I97:47404;6:661;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#090C09" id="Union" />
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
      <h3 className="block leading-[26px] relative shrink-0 text-[#ff4747] text-[18px] whitespace-nowrap" data-node-id="I97:47850;432:79516">
        OSM - The Art of Engineering
      </h3>
      <h4 className="block leading-[70px] max-w-[764px] min-w-full relative shrink-0 text-[#ffffffe0] text-[61px] w-[min-content]" data-node-id="I97:47850;432:79517">
        Engineering heritage redesigned into an industrial reference
      </h4>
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
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-clip relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I97:47850;432:79523">
      <div className="h-[48px] relative shrink-0" data-name="Button/Primary" data-node-id="I97:47850;432:79524">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#ff4747] inset-0 rounded-[32px]" data-name="Background" data-node-id="I97:47850;432:79524;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#120d0d] text-[18px] text-center whitespace-nowrap" data-node-id="I97:47850;432:79524;52:155568">
              Inside the rebrand
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I97:47850;432:79524;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I97:47850;432:79524;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#120D0D" id="Union" />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[464px] items-start min-w-px overflow-clip pb-[96px] relative rounded-[16px]" data-name="Image Container" data-node-id="I97:47850;432:79511">
      <div className="absolute bg-[#120d0d] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I97:47850;432:79512">
        <img loading="lazy" decoding="async" alt="OSM system and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage1} />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[464px] items-start min-w-px overflow-clip pb-[96px] relative rounded-[16px]" data-name="Image Container" data-node-id="I59:583284;161:24720">
      <div className="absolute bg-[#0e0d0b] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I59:583284;161:26522">
        <img loading="lazy" decoding="async" alt="Smartspanner branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage2} />
      </div>
    </div>
  );
}

function TitleDesktop2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I59:583284;187:98994">
      <h3 className="block leading-[26px] relative shrink-0 text-[#ffb92e] text-[18px] whitespace-nowrap" data-node-id="I59:583284;23:3011">
        Smartspanner
      </h3>
      <h4 className="block leading-[70px] max-w-[764px] min-w-full relative shrink-0 text-[#ffffffe0] text-[61px] w-[min-content]" data-node-id="I59:583284;1:61">
        Proactive maintenance tools designed for global operations
      </h4>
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
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-clip relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I59:583284;163:51263">
      <div className="h-[48px] relative shrink-0" data-name="Button/Primary" data-node-id="I59:583284;6:661">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#ffb92e] inset-0 rounded-[32px]" data-name="Background" data-node-id="I59:583284;6:661;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#0e0d0b] text-[18px] text-center whitespace-nowrap" data-node-id="I59:583284;6:661;52:155568">
              Explore the experience
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I59:583284;6:661;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I59:583284;6:661;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#0E0D0B" id="Union" />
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
      <h3 className="block leading-[26px] relative shrink-0 text-[#f02da1] text-[18px] whitespace-nowrap" data-node-id="I120:317796;432:79516">
        Nebulae Software
      </h3>
      <h4 className="block leading-[70px] max-w-[764px] min-w-full relative shrink-0 text-[#ffffffe0] text-[61px] w-[min-content]" data-node-id="I120:317796;432:79517">
        Cloud software partner branded for startup transformation
      </h4>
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
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-clip relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I120:317796;432:79523">
      <div className="h-[48px] relative shrink-0" data-name="Button/Primary" data-node-id="I120:317796;432:79524">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#f02da1] inset-0 rounded-[32px]" data-name="Background" data-node-id="I120:317796;432:79524;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#0a0b10] text-[18px] text-center whitespace-nowrap" data-node-id="I120:317796;432:79524;52:155568">
              Discover the vision
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I120:317796;432:79524;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I120:317796;432:79524;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#0A0B10" id="Union" />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[464px] items-start min-w-px overflow-clip pb-[96px] relative rounded-[16px]" data-name="Image Container" data-node-id="I120:317796;432:79511">
      <div className="absolute bg-[#0a0b10] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I120:317796;432:79512">
        <img loading="lazy" decoding="async" alt="Nebulae visual identity detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage3} />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[464px] items-start min-w-px overflow-clip pb-[96px] relative rounded-[16px]" data-name="Image Container" data-node-id="I61:771518;161:24720">
      <div className="absolute bg-[#120d0d] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I61:771518;161:26522">
        <img loading="lazy" decoding="async" alt="CPR branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage4} />
      </div>
    </div>
  );
}

function TitleDesktop4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I61:771518;187:98994">
      <h3 className="block leading-[26px] relative shrink-0 text-[#ff4747] text-[18px] whitespace-nowrap" data-node-id="I61:771518;23:3011">
        Portuguese Resuscitation Council
      </h3>
      <h4 className="block leading-[70px] max-w-[764px] min-w-full relative shrink-0 text-[#ffffffe0] text-[61px] w-[min-content]" data-node-id="I61:771518;1:61">
        A life-saving mission evolved into trusted public identity
      </h4>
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
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-clip relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I61:771518;163:51263">
      <div className="h-[48px] relative shrink-0" data-name="Button/Primary" data-node-id="I61:771518;6:661">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#ff4747] inset-0 rounded-[32px]" data-name="Background" data-node-id="I61:771518;6:661;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#120d0d] text-[18px] text-center whitespace-nowrap" data-node-id="I61:771518;6:661;52:155568">
              See the impact
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I61:771518;6:661;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I61:771518;6:661;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#120D0D" id="Union" />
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
      <h3 className="block leading-[26px] relative shrink-0 text-[#5295ff] text-[18px] whitespace-nowrap" data-node-id="I159:24184;432:79516">{`Slägen & Zonen`}</h3>
      <h4 className="block leading-[70px] max-w-[764px] min-w-full relative shrink-0 text-[#ffffffe0] text-[61px] w-[min-content]" data-node-id="I159:24184;432:79517">
        Bespoke tailoring reborn as modern executive menswear
      </h4>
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
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-clip relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I159:24184;432:79523">
      <div className="h-[48px] relative shrink-0" data-name="Button/Primary" data-node-id="I159:24184;432:79524">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#5295ff] inset-0 rounded-[32px]" data-name="Background" data-node-id="I159:24184;432:79524;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#090c10] text-[18px] text-center whitespace-nowrap" data-node-id="I159:24184;432:79524;52:155568">
              Explore the brand
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I159:24184;432:79524;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I159:24184;432:79524;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#090C10" id="Union" />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[464px] items-start min-w-px overflow-clip pb-[96px] relative rounded-[16px]" data-name="Image Container" data-node-id="I159:24184;432:79511">
      <div className="absolute bg-[#090c10] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I159:24184;432:79512">
        <img loading="lazy" decoding="async" alt="Slagen and Zonen branding detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage5} />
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
    <main className="bg-[#050505] content-stretch cursor-pointer flex flex-col items-center relative shrink-0 w-full z-[2]" tabIndex={-1} data-name="List" data-node-id="17:47370">
      <a aria-label="ECO case study" className="relative rounded-[32px] shrink-0 w-full" href="/eco-economia-online" target="_self" data-name="Case Study Card" data-node-id="97:47404">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center p-[96px] relative size-full">
            <ContainerDesktop />
            <div className="absolute bg-[#0f150f] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I97:47404;111:252952" />
          </div>
        </div>
      </a>
      <a aria-label="OSM The Art of Engineering case study" className="relative rounded-[32px] shrink-0 w-full" href="/osm-the-art-of-engineering" target="_self" data-name="Case Study Card" data-node-id="97:47850">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center p-[96px] relative size-full">
            <ContainerDesktop1 />
            <div className="absolute bg-[#1d1616] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I97:47850;432:79525" />
          </div>
        </div>
      </a>
      <a aria-label="Smartspanner case study" className="relative rounded-[32px] shrink-0 w-full" href="/smartspanner" target="_self" data-name="Case Study Card" data-node-id="59:583284">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center p-[96px] relative size-full">
            <ContainerDesktop2 />
            <div className="absolute bg-[#171512] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I59:583284;111:252952" />
          </div>
        </div>
      </a>
      <a aria-label="Nebulae Software case study" className="relative rounded-[32px] shrink-0 w-full" href="/nebulae-software" target="_self" data-name="Case Study Card" data-node-id="120:317796">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center p-[96px] relative size-full">
            <ContainerDesktop3 />
            <div className="absolute bg-[#131320] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I120:317796;432:79525" />
          </div>
        </div>
      </a>
      <a aria-label="Portuguese Resuscitation Council case study" className="relative rounded-[32px] shrink-0 w-full" href="/cpr-portuguese-resuscitation-council" target="_self" data-name="Case Study Card" data-node-id="61:771518">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center p-[96px] relative size-full">
            <ContainerDesktop4 />
            <div className="absolute bg-[#1d1616] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I61:771518;111:252952" />
          </div>
        </div>
      </a>
      <a aria-label="Slägen & Zonen case study" className="relative rounded-[32px] shrink-0 w-full" href="/slagen-and-zonen" target="_self" data-name="Case Study Card" data-node-id="159:24184">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex isolate items-start justify-center p-[96px] relative size-full">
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
      <div aria-hidden className="block h-[576px] pointer-events-none sticky top-0 z-[1]" role="presentation" tabIndex={-1} data-name="Video Background"><PortfolioVideo assetId="d819a86ac372e3cbc4ac9cbf0a3d5dab8bb0d75e" decorative /></div>
    </div>
  );
}

function DesktopDesktop() {
  return (
    <div className="bg-[#050505] content-stretch flex flex-col isolate items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-0_4" data-height="4678" data-name="Desktop" data-node-id="0:4" data-width="1680">
      <CardAboutDesktop />
      <ListDesktop />
      <VideoBackgroundDesktop />
    </div>
  );
}

function Desktop() {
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

export function HomepageIntro() {
  return (
    <div className="relative isolate overflow-clip bg-[#050505]">
      <div className="min-[720px]:hidden"><CardAboutMobile /></div>
      <div className="hidden min-[720px]:block min-[1140px]:hidden"><CardAboutTablet /></div>
      <div className="hidden min-[1140px]:block min-[1680px]:hidden"><CardAboutLaptop /></div>
      <div className="hidden min-[1680px]:block"><CardAboutDesktop /></div>
    </div>
  );
}

export default Desktop;
