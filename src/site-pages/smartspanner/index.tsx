import { ProjectImageMarquee } from "../../ProjectMarquee";
import { useActiveBreakpoint } from "./breakpoint";
import "./styles.css";
import { imgFill, imgFill1, imgFill2, imgFill3 } from "./svg-yyq0k";
const imgHeroImage = "/assets/7294dc824c53311bfe5e02c11c6814351a24f1ec.png";
const imgImg = "/assets/5a2eb4d86072478f70e9c3ff5c39f427c23e005f.png";
const imgImg1 = "/assets/34ca2c8a27238b84760fe2b7b6a1b8ec322622a5.png";
const imgImg2 = "/assets/a1431d947d4e40d50d122806c50dca5369b4397d.png";
const imgImg3 = "/assets/bd950857cb46970e871c36dc97e91f05dcec3a33.png";
const imgImg4 = "/assets/154e6bf39f069f082129e423e0b9eb135d3400a9.png";
const imgImg5 = "/assets/4869a2dbab56793007946b31bec103470badf532.png";
const imgImg6 = "/assets/17aac9cd2885d65a4eb3eeae9ed1b979267b53a3.png";
const imgImg7 = "/assets/767839bfad27f20c843f470d83bf96320d5e7d34.png";
const imgImg8 = "/assets/7a222a2278fa0c237208ad26515f6ba9c575b3e8.png";
const imgImg9 = "/assets/10378cef0a2d96fd2929ca4cc98a81584d5fee4f.png";
const imgImg10 = "/assets/b795d2ed9096c1c592ddb4b1034377aebdf12254.png";
const imgImg11 = "/assets/ca548e7b5751ebca34f22d3029a8a2e9882b9b2d.png";
const imgImg12 = "/assets/c1c0d156e74f414504a2c0c5325fe1c23ba87287.png";
const imgImg13 = "/assets/7b87a236055abedec3f509792dd12a6b82c9db39.png";
const imgAuthorPicture = "/assets/068f9e22f190b4ca9857cfe2e601cdcb2816a9b4.png";
const imgHeroImage1 = "/assets/77633a2f32d6ff413ec376130d38c32cfe8720e7.png";

const galleryImages = [
  [imgImg2, imgImg4, imgImg5, imgImg6],
  [imgImg8, imgImg10, imgImg11, imgImg13],
] as const;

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

function NavigationMobile() {
  return (
    <nav className="fixed left-0 top-0 z-[7]" data-name="Navigation" data-node-id="454:48851">
      <div className="content-stretch flex items-start p-[16px] relative size-full">
        <a className="backdrop-blur-[12px] bg-[#242424cc] cursor-pointer h-[40px] min-w-[48px] relative rounded-[24px] shrink-0" href="/" target="_self" data-name="Button/Secondary" data-node-id="I454:48851;51:175550">
          <div aria-hidden className="absolute border-3 border-[#242424cc] border-solid inset-0 pointer-events-none rounded-[24px]" />
          <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
              <div className="relative shrink-0 size-[12px]" data-name="Icon" data-node-id="I454:48851;51:175550;29:284185">
                <div className="absolute flex inset-[11.72%_3.46%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I454:48851;51:175550;29:284185;2039:17497">
                  <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="relative size-full" data-name="Union">
                      <svg className="absolute block inset-0 size-full" fill="none" height="9.1875" preserveAspectRatio="none" viewBox="0 0 11.1689 9.1875" width="11.1689">
                        <path d="M2.375 5.47168C2.92728 5.47168 3.375 5.91939 3.375 6.47168V8.1875C3.375 8.73979 2.92728 9.1875 2.375 9.1875H1C0.447782 9.18742 -4.38441e-08 8.73974 0 8.1875V6.47168C4.38441e-08 5.91944 0.447782 5.47176 1 5.47168H2.375ZM10.1689 5.47168C10.721 5.47193 11.1689 5.91955 11.1689 6.47168V8.1875C11.1689 8.73963 10.721 9.18725 10.1689 9.1875H5.64355C5.09127 9.1875 4.64355 8.73979 4.64355 8.1875V6.47168C4.64355 5.91939 5.09127 5.47168 5.64355 5.47168H10.1689ZM5.52539 0C6.07753 0.000170657 6.52539 0.447824 6.52539 1V2.7168C6.52513 3.26876 6.07737 3.71663 5.52539 3.7168H1C0.447909 3.71676 0.000257331 3.26884 0 2.7168V1C4.92495e-06 0.447745 0.447753 4.09852e-05 1 0H5.52539ZM10.168 0C10.7203 0 11.168 0.447719 11.168 1V2.7168C11.1677 3.26886 10.7201 3.7168 10.168 3.7168H8.79297C8.24105 3.71656 7.79323 3.26872 7.79297 2.7168V1C7.79297 0.447867 8.24089 0.000239072 8.79297 0H10.168Z" fill="white" fillOpacity="0.88" id="Union" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] min-w-px relative text-[#ffffffe0] text-[15px] text-center" data-node-id="I454:48851;51:175550;4:255">
                Home
              </p>
            </div>
          </div>
        </a>
      </div>
    </nav>
  );
}

function BackgroundImageMobile() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-center" data-name="Background Image" data-node-id="I59:589416;429:19880">
      <div className="bg-[#0e0d0b] h-[389px] opacity-28 overflow-clip relative shrink-0 w-full" data-name="Hero Image" data-node-id="I59:589416;59:592321">
        <img alt="Smartspanner branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage} />
        <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#0e0d0b] to-[90%]" data-name="gradient" data-node-id="I59:589416;59:592321;417:37361" />
      </div>
    </div>
  );
}

function TextMobile() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[6px] items-center relative shrink-0 text-center w-full" data-name="Text" data-node-id="I59:589416;49:15034">
      <h2 className="block leading-[22px] relative shrink-0 text-[#ffb92e] text-[16px] w-full" data-node-id="I59:589416;24:82920">
        Smartspanner
      </h2>
      <h1 className="block leading-[33px] max-w-[600px] relative shrink-0 text-[#ffffffe0] text-[30px] w-full" data-node-id="I59:589416;24:82919">
        Proactive maintenance tools designed for global operations
      </h1>
    </div>
  );
}

function TagsMobile() {
  return (
    <div className="content-center flex flex-wrap gap-[2px_12px] items-center justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I59:589416;26:121583">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:589416;65:865417">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I59:589416;65:865417;26:121536">
              Design System
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:589416;65:865469">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I59:589416;65:865469;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadlinesMobile() {
  return (
    <main className="relative shrink-0 w-full" tabIndex={-1} data-name="Headlines" data-node-id="I59:589416;24:82739">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[21px] items-center px-[16px] relative size-full">
          <TextMobile />
          <TagsMobile />
        </div>
      </div>
    </main>
  );
}

function TopMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-center pb-[88px] pt-[200px] relative shrink-0 w-full z-[2]" data-name="Top" data-node-id="I59:589416;58:565118">
      <BackgroundImageMobile />
      <HeadlinesMobile />
    </div>
  );
}

function NumberMobile() {
  return (
    <div className="bg-[#ffb92e] content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[27px]" data-name="Number" data-node-id="I59:589416;67:1284753;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#0e0d0b] text-[14px] whitespace-nowrap" data-node-id="I59:589416;67:1284753;68:6578">
        1
      </p>
    </div>
  );
}

function ContentMobile() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I59:589416;67:1284753;79:45637">
      <NumberMobile />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] min-w-px relative text-[#ffffffe0] text-[15px]" data-node-id="I59:589416;67:1284753;67:1284633">
        Establish Smartspanner as a trusted authority in maintenance
      </p>
    </div>
  );
}

function NumberMobile1() {
  return (
    <div className="bg-[#ffb92e] content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[27px]" data-name="Number" data-node-id="I59:589416;67:1284822;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#0e0d0b] text-[14px] whitespace-nowrap" data-node-id="I59:589416;67:1284822;68:6578">
        2
      </p>
    </div>
  );
}

function ContentMobile1() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I59:589416;67:1284822;79:45637">
      <NumberMobile1 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] min-w-px relative text-[#ffffffe0] text-[15px]" data-node-id="I59:589416;67:1284822;67:1284633">
        Make asset maintenance intuitive and available on the move
      </p>
    </div>
  );
}

function NumberMobile2() {
  return (
    <div className="bg-[#ffb92e] content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[27px]" data-name="Number" data-node-id="I59:589416;67:1284870;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#0e0d0b] text-[14px] whitespace-nowrap" data-node-id="I59:589416;67:1284870;68:6578">
        3
      </p>
    </div>
  );
}

function ContentMobile2() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I59:589416;67:1284870;79:45637">
      <NumberMobile2 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] min-w-px relative text-[#ffffffe0] text-[15px]" data-node-id="I59:589416;67:1284870;67:1284633">
        Create clarity and control across teams and workflows
      </p>
    </div>
  );
}

function ListMobile() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[640px] relative shrink-0 w-full" data-name="List" data-node-id="I59:589416;68:43725">
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I59:589416;67:1284753">
        <div className="flex flex-col justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[20px] items-start justify-center max-w-[inherit] pt-[20px] relative size-full">
            <ContentMobile />
            <div className="bg-[#ffffffe0] h-[3px] opacity-8 relative shrink-0 w-full" data-name="Border" data-node-id="I59:589416;67:1284753;79:45843" />
          </div>
        </div>
      </div>
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I59:589416;67:1284822">
        <div className="flex flex-col justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[20px] items-start justify-center max-w-[inherit] pt-[20px] relative size-full">
            <ContentMobile1 />
            <div className="bg-[#ffffffe0] h-[3px] opacity-8 relative shrink-0 w-full" data-name="Border" data-node-id="I59:589416;67:1284822;79:45843" />
          </div>
        </div>
      </div>
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I59:589416;67:1284870">
        <div className="flex flex-col justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[20px] items-start justify-center max-w-[inherit] pt-[20px] relative size-full">
            <ContentMobile2 />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerMobile() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Container" data-node-id="I59:589416;68:6790">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center px-[16px] relative size-full">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[27px] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[15px] w-full" data-node-id="I59:589416;51:86342">{`Most industrial operations run on reactive maintenance, and Smartspanner is built to end that. This SaaS platform helps businesses stay ahead by bringing control and confidence to asset management across manufacturing, facilities, energy, and distribution. Designing for that scale without losing usability wasn't simple.`}</p>
          <ListMobile />
        </div>
      </div>
    </div>
  );
}

function DetailHeaderMobile() {
  return (
    <div className="relative shrink-0 w-full z-[6]" data-name="Detail Header" data-node-id="59:589416">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-center pb-[88px] relative size-full">
          <TopMobile />
          <ContainerMobile />
        </div>
      </div>
    </div>
  );
}

function HeaderMobile() {
  return (
    <div className="content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[312px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I59:589418;172:65869">
      <h2 className="block leading-[22px] relative shrink-0 text-[#ffb92e] text-[15px] w-full" data-node-id="I59:589418;50:48282">
        Identity
      </h2>
      <h3 className="block leading-[29px] relative shrink-0 text-[#ffffffe0] text-[25px] w-full" data-node-id="I59:589418;50:48283">
        Driven by safety and urgency at work
      </h3>
    </div>
  );
}

function ContainerMobile1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I80:63095;80:63008">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[25px] relative shrink-0 text-[#ffffffe0] text-[22px] w-full" data-node-id="I80:63095;80:63009">
        Bright
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] max-w-[105px] relative shrink-0 text-[#ffffffb8] text-[14px] w-full" data-node-id="I80:63095;80:63010">
        Sharp and clear
      </p>
    </div>
  );
}

function ItemMobile() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center max-w-[170px] min-w-px relative" data-name="Item" data-node-id="I80:63095;80:63006">
      <div className="relative shrink-0 size-[56px]" data-name="Img" data-node-id="I80:63095;80:63007">
        <div className="absolute inset-[3.42%_14.64%_5.65%_14.79%]" data-name="Icon" data-node-id="I80:63095;80:63007;82:83939">
          <div className="absolute inset-[-2.95%_-3.8%]">
            <svg className="block size-full" fill="none" height="53.9179" preserveAspectRatio="none" viewBox="0 0 42.5177 53.9179" width="42.5177">
              <path d="M26.5826 52.4179H15.8477M28.2151 45.6771H14.2152M26.5826 23.6401H15.8477M21.1942 38.3141V23.6401M21.2589 1.5C10.3471 1.5 1.5 10.3564 1.5 21.2795C1.5 28.5778 5.50823 34.883 11.3794 38.3141H31.1383C37.0256 34.883 41.0177 28.5778 41.0177 21.2795C41.0177 10.3564 32.1706 1.5 21.2589 1.5Z" id="Icon" stroke="#FFB92E" strokeWidth="3" />
            </svg>
          </div>
        </div>
      </div>
      <ContainerMobile1 />
    </div>
  );
}

function AddContainerMobile() {
  return (
    <div className="h-[28px] relative shrink-0 w-[10px]" data-name="Add Container" data-node-id="I80:63095;101:91023">
      <svg className="absolute block inset-0 size-full" fill="none" height="28" preserveAspectRatio="none" viewBox="0 0 10 28" width="10">
        <g id="Add Container">
          <path d="M3.96456 28V24.0398H0V21.9491H3.96456V18H6.05759V21.9491H10V24.0398H6.05759V28H3.96456Z" fill="white" fillOpacity="0.88" id="+" opacity="0.24" />
        </g>
      </svg>
    </div>
  );
}

function ContainerMobile2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I80:63095;80:63015">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[25px] relative shrink-0 text-[#ffffffe0] text-[22px] w-full" data-node-id="I80:63095;80:63016">
        Alert
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] max-w-[105px] relative shrink-0 text-[#ffffffb8] text-[14px] w-full" data-node-id="I80:63095;80:63017">
        Vigilant and critical
      </p>
    </div>
  );
}

function ItemMobile1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center max-w-[170px] min-w-px relative" data-name="Item" data-node-id="I80:63095;80:63013">
      <div className="relative shrink-0 size-[56px]" data-name="Img" data-node-id="I80:63095;80:63014">
        <div className="absolute inset-[7.03%_1.54%_9.8%_2.43%]" data-name="Icon" data-node-id="I80:63095;80:63014;82:83944">
          <div className="absolute inset-[-6.44%_-4.83%_-3.22%_-4.83%]">
            <svg className="block size-full" fill="none" height="51.0765" preserveAspectRatio="none" viewBox="0 0 58.9781 51.0765" width="58.9781">
              <path d="M29.2187 32.5108V19.976M29.2187 41.4245V37.6162M29.489 3L56.38 49.5765H2.59808L29.489 3Z" id="Icon" stroke="#FFB92E" strokeWidth="3" />
            </svg>
          </div>
        </div>
      </div>
      <ContainerMobile2 />
    </div>
  );
}

function AddContainerMobile1() {
  return (
    <div className="h-[28px] relative shrink-0 w-[10px]" data-name="Add Container" data-node-id="I80:63095;101:91117">
      <svg className="absolute block inset-0 size-full" fill="none" height="28" preserveAspectRatio="none" viewBox="0 0 10 28" width="10">
        <g id="Add Container">
          <path d="M3.96456 28V24.0398H0V21.9491H3.96456V18H6.05759V21.9491H10V24.0398H6.05759V28H3.96456Z" fill="white" fillOpacity="0.88" id="+" opacity="0.24" />
        </g>
      </svg>
    </div>
  );
}

function ContainerMobile3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I80:63095;80:63022">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[25px] relative shrink-0 text-[#ffffffe0] text-[22px] w-full" data-node-id="I80:63095;80:63023">
        Technical
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] max-w-[105px] relative shrink-0 text-[#ffffffb8] text-[14px] w-full" data-node-id="I80:63095;80:63024">
        Mechanical and industrial
      </p>
    </div>
  );
}

function ItemMobile2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center max-w-[170px] min-w-px relative" data-name="Item" data-node-id="I80:63095;80:63020">
      <div className="relative shrink-0 size-[56px]" data-name="Img" data-node-id="I80:63095;80:63021">
        <div className="absolute inset-[6.62%_28.65%_6.62%_28.53%]" data-name="Icon" data-node-id="I80:63095;80:63021;82:83949">
          <div className="absolute inset-[-4.56%_-6.25%_-3.85%_-6.25%]">
            <svg className="block size-full" fill="none" height="52.6739" preserveAspectRatio="none" viewBox="0 0 26.9819 52.6739" width="26.9819">
              <path d="M18.7335 24.1313V46.8864L13.4915 50.8016L8.24952 46.8864V24.1313M1.5 13.3541C1.5 8.3026 4.62369 3.98065 9.04485 2.21448V12.9516L13.4918 16.2173L17.9387 12.9516V2.21514C22.359 3.98172 25.4819 8.30323 25.4819 13.3541C25.4819 19.9765 20.1134 25.3451 13.4909 25.3451C6.86853 25.3451 1.5 19.9765 1.5 13.3541Z" id="Icon" stroke="#FFB92E" strokeWidth="3" />
            </svg>
          </div>
        </div>
      </div>
      <ContainerMobile3 />
    </div>
  );
}

function ContextMobile() {
  return (
    <div className="relative shrink-0 w-full" data-name="Context" data-node-id="79:20807">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[32px] px-[16px] relative size-full">
          <div className="relative shrink-0 w-full" data-name="Concept" data-node-id="80:63095">
            <div className="flex flex-row justify-center size-full">
              <div className="content-stretch flex items-start justify-center py-[24px] relative size-full">
                <ItemMobile />
                <AddContainerMobile />
                <ItemMobile1 />
                <AddContainerMobile1 />
                <ItemMobile2 />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function VerticalMobile() {
  return (
    <div className="absolute contents inset-[7.64%_39.98%_6.34%_40.41%]" data-name="Vertical" data-node-id="I109:204544;111:231383">
      <div aria-hidden className="absolute inset-[7.64%_39.98%_6.34%_59.43%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231671">
        <svg className="absolute block inset-0 size-full" fill="none" height="247.731" preserveAspectRatio="none" viewBox="0 0 3 247.731" width="3">
          <path d="M3 0V247.731H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[7.64%_59.01%_6.34%_40.41%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231672">
        <svg className="absolute block inset-0 size-full" fill="none" height="247.731" preserveAspectRatio="none" viewBox="0 0 3 247.731" width="3">
          <path d="M3 0V247.731H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[12.11%_55.43%_10.82%_43.98%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231673">
        <svg className="absolute block inset-0 size-full" fill="none" height="221.967" preserveAspectRatio="none" viewBox="0 0 3 221.967" width="3">
          <path d="M3 0V221.967H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[12.11%_52.25%_10.82%_47.16%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231674">
        <svg className="absolute block inset-0 size-full" fill="none" height="221.967" preserveAspectRatio="none" viewBox="0 0 3 221.967" width="3">
          <path d="M3 0V221.967H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[7.64%_52.63%_6.34%_46.79%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231675">
        <svg className="absolute block inset-0 size-full" fill="none" height="247.731" preserveAspectRatio="none" viewBox="0 0 3 247.731" width="3">
          <path d="M3 0V247.731H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div className="absolute flex inset-[52.84%_40.27%_33.09%_40.47%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204544;111:235054">
        <div className="flex-none h-[hypot(98.9019cqw,93.0941cqh)] rotate-[-68.85deg] w-[hypot(1.09809cqw,-6.90593cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="104.533" preserveAspectRatio="none" viewBox="0 0 3 104.533" width="3">
              <path d="M3 0V104.533H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[47.77%_40.27%_38.17%_40.47%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204544;111:235081">
        <div className="flex-none h-[hypot(98.9019cqw,93.0941cqh)] rotate-[-68.85deg] w-[hypot(1.09809cqw,-6.90593cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="104.533" preserveAspectRatio="none" viewBox="0 0 3 104.533" width="3">
              <path d="M3 0V104.533H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[41.1%_40.27%_44.83%_40.47%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204544;111:235165">
        <div className="flex-none h-[hypot(98.9019cqw,93.0941cqh)] rotate-[-68.85deg] w-[hypot(1.09809cqw,-6.90593cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="104.533" preserveAspectRatio="none" viewBox="0 0 3 104.533" width="3">
              <path d="M3 0V104.533H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[34.43%_40.27%_51.5%_40.47%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204544;111:235170">
        <div className="flex-none h-[hypot(98.9019cqw,93.0941cqh)] rotate-[-68.85deg] w-[hypot(1.09809cqw,-6.90593cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="104.533" preserveAspectRatio="none" viewBox="0 0 3 104.533" width="3">
              <path d="M3 0V104.533H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[57.75%_40.26%_28.18%_40.49%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204544;111:235060">
        <div className="flex-none h-[hypot(98.9019cqw,93.0941cqh)] rotate-[-68.85deg] w-[hypot(1.09809cqw,-6.90593cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="104.533" preserveAspectRatio="none" viewBox="0 0 3 104.533" width="3">
              <path d="M3 0V104.533H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[62.65%_40.26%_23.28%_40.49%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204544;111:235066">
        <div className="flex-none h-[hypot(98.9019cqw,93.0941cqh)] rotate-[-68.85deg] w-[hypot(1.09809cqw,-6.90593cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="104.533" preserveAspectRatio="none" viewBox="0 0 3 104.533" width="3">
              <path d="M3 0V104.533H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[69.21%_40.26%_16.72%_40.49%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204544;111:235071">
        <div className="flex-none h-[hypot(98.9019cqw,93.0941cqh)] rotate-[-68.85deg] w-[hypot(1.09809cqw,-6.90593cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="104.533" preserveAspectRatio="none" viewBox="0 0 3 104.533" width="3">
              <path d="M3 0V104.533H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[74.02%_40.26%_11.91%_40.49%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204544;111:235076">
        <div className="flex-none h-[hypot(98.9019cqw,93.0941cqh)] rotate-[-68.85deg] w-[hypot(1.09809cqw,-6.90593cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="104.533" preserveAspectRatio="none" viewBox="0 0 3 104.533" width="3">
              <path d="M3 0V104.533H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute inset-[7.64%_49.43%_6.34%_49.98%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231676">
        <svg className="absolute block inset-0 size-full" fill="none" height="247.731" preserveAspectRatio="none" viewBox="0 0 3 247.731" width="3">
          <path d="M3 0V247.731H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[12.11%_46.69%_10.82%_52.73%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231677">
        <svg className="absolute block inset-0 size-full" fill="none" height="221.967" preserveAspectRatio="none" viewBox="0 0 3 221.967" width="3">
          <path d="M3 0V221.967H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[7.64%_46.31%_6.34%_53.1%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231678">
        <svg className="absolute block inset-0 size-full" fill="none" height="247.731" preserveAspectRatio="none" viewBox="0 0 3 247.731" width="3">
          <path d="M3 0V247.731H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[12.11%_43.53%_10.82%_55.89%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231679">
        <svg className="absolute block inset-0 size-full" fill="none" height="221.967" preserveAspectRatio="none" viewBox="0 0 3 221.967" width="3">
          <path d="M3 0V221.967H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
    </div>
  );
}

function GridExpandedMobile() {
  return (
    <div className="absolute contents inset-[7.64%_0_6.34%_0]" data-name="Grid Expanded" data-node-id="I109:204544;111:231356">
      <div aria-hidden className="absolute inset-[77.4%_0_21.56%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231541">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 512 3" width="512">
          <path d="M512 0V3H0V0H512Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[76.32%_0_22.64%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231542">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 512 3" width="512">
          <path d="M512 0V3H0V0H512Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[20.81%_0_78.15%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231543">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 512 3" width="512">
          <path d="M512 0V3H0V0H512Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[27.28%_0_71.68%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231544">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 512 3" width="512">
          <path d="M512 0V3H0V0H512Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[30.23%_0_68.73%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231545">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 512 3" width="512">
          <path d="M512 0V3H0V0H512Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[41.63%_0_57.32%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231546">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 512 3" width="512">
          <path d="M512 0V3H0V0H512Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[26.08%_0_72.88%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231547">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 512 3" width="512">
          <path d="M512 0V3H0V0H512Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[19.6%_0_79.35%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231548">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 512 3" width="512">
          <path d="M512 0V3H0V0H512Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[81.5%_0_17.45%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231549">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 512 3" width="512">
          <path d="M512 0V3H0V0H512Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[55.9%_0_43.06%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231550">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 512 3" width="512">
          <path d="M512 0V3H0V0H512Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[57.02%_0_41.94%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231551">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 512 3" width="512">
          <path d="M512 0V3H0V0H512Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[59.15%_0_39.81%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231552">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 512 3" width="512">
          <path d="M512 0V3H0V0H512Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[48.72%_0_50.24%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231553">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 512 3" width="512">
          <path d="M512 0V3H0V0H512Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[46.58%_0_52.38%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231554">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 512 3" width="512">
          <path d="M512 0V3H0V0H512Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[53.28%_0_45.68%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204544;111:231555">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 512 3" width="512">
          <path d="M512 0V3H0V0H512Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <VerticalMobile />
    </div>
  );
}

function RightMobile() {
  return (
    <div className="absolute bottom-0 contents left-1/2 right-0 top-0" data-name="Right" data-node-id="I109:204544;111:289695">
      <div aria-hidden className="absolute inset-[19.72%_40.47%_18.33%_40.49%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[48.715px_-56.808px] mask-size-[256px_288px]" role="presentation" style={{ maskImage: `url("${imgFill}")` }} data-name="Fill" data-node-id="I109:204544;109:204362">
        <svg className="absolute block inset-0 size-full" fill="none" height="178.396" preserveAspectRatio="none" viewBox="0 0 97.5049 178.396" width="97.5049">
          <path d="M32.5273 138.391V157.335L48.8447 163.608L64.9922 157.273V150.783L79.2393 156.207V166.452L49.0146 178.396L18.2646 166.452V132.951L32.5273 138.391ZM79.2393 128.053V142.347L18.2646 119.137V104.519L79.2393 128.053ZM97.5049 18.5117V83.7354L79.2393 90.8896V113.93L63.0146 107.779V77.8018L79.2246 71.2969V30.7959L63.0146 24.4297V58.6875L48.8447 63.6943L34.5361 58.3633V24.1055L18.2949 30.7959V71.2969L34.5361 77.3076V96.8701L0 83.5498V18.5117L48.8447 0L97.5049 18.5117Z" fill="#FFB92E" id="Fill" />
        </svg>
      </div>
    </div>
  );
}

function ContainerMobile4() {
  return (
    <div className="bg-[#0e0d0b] content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container" data-node-id="83:86817">
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="59:589422">
        <img alt="Smartspanner branding with yellow logo, black cards, and tools on a dark background." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg1} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="59:589425">
        <img alt="Smartspanner logo in white and orange on black, with a wrench graphic and precision lines." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg2} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="83:86809">
        <img alt="Grid of icons representing tools, tasks, metrics, including gears and clocks." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg3} />
      </div>
    </div>
  );
}

function BrandMobile() {
  return (
    <section className="bg-[#171512] content-stretch flex flex-col items-center justify-center relative shrink-0 w-full z-[5]" data-name="Brand" data-node-id="59:589417">
      <div className="relative shrink-0 w-full" data-name="Section Header" data-node-id="59:589418">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[40px] items-center justify-center pb-[32px] pt-[88px] px-[16px] relative size-full">
            <HeaderMobile />
            <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[27px] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[15px] w-full" data-node-id="I59:589418;172:65781">
              Built around a screwdriver-shaped symbol inside a geometric light bulb, the identity communicates vision and vigilance. The yellow and black palette reinforces safety awareness and urgency, while sharp angles create a strong, masculine, and industrial look.
            </p>
          </div>
        </div>
      </div>
      <ContextMobile />
      <div aria-label="Smartspanner symbol against a backdrop of intersecting grid lines." className="aspect-[1680/945] bg-[#171512] min-h-[288px] min-w-[512px] overflow-clip relative shrink-0 w-full" role="img" data-name="Smartspanner/BrandGrid" data-node-id="109:204544">
        <GridExpandedMobile />
        <div aria-hidden className="absolute inset-[19.71%_40.48%_18.35%_40.48%]" role="presentation" data-name="Stroke" data-node-id="I109:204544;109:204361">
          <svg className="absolute block inset-0 size-full" fill="none" height="178.382" preserveAspectRatio="none" viewBox="0 0 97.5049 178.382" width="97.5049">
            <path d="M18.2646 132.968L32.5273 138.406V157.336L48.8447 163.609L65.0078 157.273V150.784L79.2402 156.208V166.438L49.0146 178.382L18.2646 166.438V132.968ZM19.7939 165.417L48.999 176.759L77.6787 165.417V157.289L66.5381 153.04V158.34L65.5645 158.727L49.4014 165.062L48.8447 165.278L48.2891 165.062L31.9707 158.788L30.9814 158.402V139.473L19.7939 135.224V165.417ZM79.2402 128.054V142.348L18.2646 119.138V104.535L79.2402 128.054ZM19.8096 118.071L77.6943 140.106V129.104L19.8096 106.775V118.071ZM97.5049 18.5127V83.7363L79.2402 90.8906V113.931L63.0146 107.78V77.8184L79.2402 71.2969V30.7969L63.0146 24.4307V58.7041L48.8447 63.71L34.5361 58.3789V24.1064L18.2959 30.7969V71.2969L34.5361 77.3086V96.8711L0 83.5508V18.5127L48.8447 0L97.5049 18.5127ZM1.51465 19.5938V82.5L32.96 94.6299V78.4053L17.7393 72.7656L16.7354 72.3945V29.792L17.6934 29.3906L33.9336 22.7002L36.0654 21.8193V57.3281L48.8447 62.0879L61.4541 57.6377V22.1895L63.5713 23.0244L79.7959 29.3906L80.7695 29.7773V72.3633L79.7959 72.75L64.5449 78.8848V106.745L77.6797 111.721V89.8555L78.668 89.4688L95.959 82.6855V19.5781L48.8145 1.66895L1.51465 19.5938Z" fill="#FFB92E" id="Stroke" />
          </svg>
        </div>
        <RightMobile />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="59:589421">
        <img alt="Business cards with yellow and black designs, featuring Patrick, Ed Chester, and Smart Spanner." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg} />
      </div>
      <ContainerMobile4 />
    </section>
  );
}

function HeaderMobile1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[312px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I59:589434;172:65869">
      <h2 className="block leading-[22px] relative shrink-0 text-[#ffb92e] text-[15px] w-full" data-node-id="I59:589434;50:48282">
        Website
      </h2>
      <h3 className="block leading-[29px] relative shrink-0 text-[#ffffffe0] text-[25px] w-full" data-node-id="I59:589434;50:48283">
        A gateway to product understanding
      </h3>
    </div>
  );
}

function ContainerMobile6() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container" data-node-id="I59:589434;172:66103;65:878196">
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[#ffffffe0] text-[15px] text-center whitespace-nowrap" data-node-id="I59:589434;172:66103;65:875331">
        Waterdog
      </p>
      <div aria-hidden className="relative shrink-0 size-[12px]" role="presentation" data-name="Icon" data-node-id="I59:589434;172:66103;65:875334">
        <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I59:589434;172:66103;65:875334;90:39911">
          <svg className="absolute block inset-0 size-full" fill="none" height="11.8355" preserveAspectRatio="none" viewBox="0 0 11.8348 11.8355" width="11.8348">
            <path d="M11.834 0L11.8348 10.2166H9.68756L9.6883 3.6646L1.51741 11.8355L0 10.3181L8.17237 2.14571L1.61743 2.14645L1.61817 0H11.834Z" fill="white" fillOpacity="0.88" id="Union" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ContainerMobile5() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0" data-name="Container" data-node-id="I59:589434;172:66103;65:972405">
      <ContainerMobile6 />
      <div className="bg-[#ffffffe0] h-[3px] opacity-0 relative shrink-0 w-px" data-name="Line" data-node-id="I59:589434;172:66103;65:968120" />
    </div>
  );
}

function LinksMobile() {
  return (
    <div className="content-start flex flex-wrap gap-[32px] items-start max-w-[640px] relative shrink-0 w-full" data-name="Links" data-node-id="I59:589434;172:66102">
      <a className="cursor-pointer min-h-[40px] min-w-[150px] relative shrink-0" href="https://waterdog.mobi" target="_blank" rel="noopener noreferrer" data-name="Button/Tertiary" data-node-id="I59:589434;172:66103">
        <div className="flex flex-col justify-center min-h-[inherit] min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[2px] items-start justify-center min-h-[inherit] min-w-[inherit] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-80 relative shrink-0 text-[#ffffffe0] text-[14px] text-center whitespace-nowrap" data-node-id="I59:589434;172:66103;65:875330">
              Website Engineering
            </p>
            <ContainerMobile5 />
          </div>
        </div>
      </a>
    </div>
  );
}

function WebsiteMobile() {
  return (
    <section className="bg-[#171512] content-stretch flex flex-col items-start relative shrink-0 w-full z-[4]" data-name="Website" data-node-id="60:706686">
      <div className="relative shrink-0 w-full" data-name="Section Header" data-node-id="59:589434">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[40px] items-center justify-center pb-[32px] pt-[88px] px-[16px] relative size-full">
            <HeaderMobile1 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[27px] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[15px] w-full" data-node-id="I59:589434;172:65781">
              The website is the central hub of the brand’s digital presence. Users can explore pricing, understand key features, follow the product workflow, and subscribe to a trial, empowering informed and meaningful decisions.
            </p>
            <LinksMobile />
          </div>
        </div>
      </div>
      <div className="relative shrink-0 w-full" data-name="Video" data-node-id="59:589419">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center px-[16px] py-[40px] relative size-full">
            <div className="h-[231px] opacity-88 relative rounded-[4px] shrink-0 w-[308px]" data-name="Video" data-node-id="I59:589419;52:165087" data-unavailable-video="df644304faebd220b61843f8952ab9331384bfbc"><span className="site-video-note">Video unavailable</span></div>
          </div>
        </div>
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="59:589426">
        <img alt="Smartspanner website screenshot highlighting preventative maintenance control and free trial." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg4} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709548">
        <img alt="Subscription plans comparison: Light, Medium, Large with pricing and limits." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg5} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709916">
        <img alt="Diagram illustrating how Smartspanner organizes work orders, tasks, and maintenance." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg6} />
      </div>
    </section>
  );
}

function HeaderMobile2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[312px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I60:709952;172:65869">
      <h2 className="block leading-[22px] relative shrink-0 text-[#ffb92e] text-[15px] w-full" data-node-id="I60:709952;50:48282">
        Product
      </h2>
      <h3 className="block leading-[29px] relative shrink-0 text-[#ffffffe0] text-[25px] w-full" data-node-id="I60:709952;50:48283">
        Turning operational data into action
      </h3>
    </div>
  );
}

function ContainerMobile8() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container" data-node-id="I60:709952;172:66103;65:878196">
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[#ffffffe0] text-[15px] text-center whitespace-nowrap" data-node-id="I60:709952;172:66103;65:875331">
        Waterdog
      </p>
      <div aria-hidden className="relative shrink-0 size-[12px]" role="presentation" data-name="Icon" data-node-id="I60:709952;172:66103;65:875334">
        <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I60:709952;172:66103;65:875334;90:39911">
          <svg className="absolute block inset-0 size-full" fill="none" height="11.8355" preserveAspectRatio="none" viewBox="0 0 11.8348 11.8355" width="11.8348">
            <path d="M11.834 0L11.8348 10.2166H9.68756L9.6883 3.6646L1.51741 11.8355L0 10.3181L8.17237 2.14571L1.61743 2.14645L1.61817 0H11.834Z" fill="white" fillOpacity="0.88" id="Union" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ContainerMobile7() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0" data-name="Container" data-node-id="I60:709952;172:66103;65:972405">
      <ContainerMobile8 />
      <div className="bg-[#ffffffe0] h-[3px] opacity-0 relative shrink-0 w-px" data-name="Line" data-node-id="I60:709952;172:66103;65:968120" />
    </div>
  );
}

function LinksMobile1() {
  return (
    <div className="content-start flex flex-wrap gap-[32px] items-start max-w-[640px] relative shrink-0 w-full" data-name="Links" data-node-id="I60:709952;172:66102">
      <a className="cursor-pointer min-h-[40px] min-w-[150px] relative shrink-0" href="https://waterdog.mobi" target="_blank" rel="noopener noreferrer" data-name="Button/Tertiary" data-node-id="I60:709952;172:66103">
        <div className="flex flex-col justify-center min-h-[inherit] min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[2px] items-start justify-center min-h-[inherit] min-w-[inherit] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-80 relative shrink-0 text-[#ffffffe0] text-[14px] text-center whitespace-nowrap" data-node-id="I60:709952;172:66103;65:875330">
              Product Engineering
            </p>
            <ContainerMobile7 />
          </div>
        </div>
      </a>
    </div>
  );
}

function ImgMobile() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start left-[calc(50%-0.5px)] opacity-88 top-[calc(50%-0.63px)]" data-name="Img" data-node-id="I60:709957;52:173446">
      <div className="blur-[1.25px] h-[231.5px] opacity-88 relative shrink-0 w-[411.56px]" data-name="Img" data-node-id="I60:709957;52:172372">
        <img alt="Mobile screen with apps on Benfica news, stock updates, and WhatsApp tech tips." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg10} />
      </div>
    </div>
  );
}

function VideoMobile() {
  return (
    <div className="bg-[#0e0d0b] content-stretch flex items-center relative rounded-[6px] shrink-0" data-name="Video" data-node-id="I60:709957;57:536647">
      <div className="absolute bg-[#0e0d0b] inset-0 rounded-[6px] shadow-[0px_0px_32px_4px_#00000052]" data-name="Shadow" data-node-id="I60:709957;69:33922" />
      <div className="h-[264.65px] opacity-88 relative rounded-[6px] shrink-0 w-[148.99px]" data-name="Video" data-node-id="I60:709957;52:172352" data-unavailable-video="ed66e1bbc4308ecb0e02935301d0d932e261f5cd"><span className="site-video-note">Video unavailable</span></div>
    </div>
  );
}

function ContainerMobile9() {
  return (
    <div className="bg-[#171512] content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container" data-node-id="98:88715">
      <div className="relative shrink-0 w-full" data-name="Video" data-node-id="60:709957">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center px-[16px] py-[48px] relative size-full">
            <ImgMobile />
            <VideoMobile />
          </div>
        </div>
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709958">
        <img alt="Screenshot of Smartspanner reporting interface showing user activity and task data." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg11} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:710064">
        <img alt="Close-up of workload management interface showing completed tasks and 11.5 hours in yellow." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg12} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709955">
        <img alt="Analytics dashboard displaying completed and created tasks over a timeline." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg13} />
      </div>
    </div>
  );
}

function ProductDesignMobile() {
  return (
    <section className="bg-[#171512] content-stretch flex flex-col items-start relative shrink-0 w-full z-[3]" data-name="Product Design" data-node-id="60:709951">
      <div className="relative shrink-0 w-full" data-name="Section Header" data-node-id="60:709952">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[40px] items-center justify-center pb-[32px] pt-[88px] px-[16px] relative size-full">
            <HeaderMobile2 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[27px] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[15px] w-full" data-node-id="I60:709952;172:65781">
              The web and mobile application give teams one clear place to plan, prioritise, and complete work. Manage spare parts, inventory, condition-based monitoring, and work orders with real-time updates, clear dashboards, and full control across field, floor, and desk.
            </p>
            <LinksMobile1 />
          </div>
        </div>
      </div>
      <div className="relative shrink-0 w-full" data-name="Video" data-node-id="60:709953">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center px-[16px] py-[40px] relative size-full">
            <div className="h-[231px] opacity-88 relative rounded-[4px] shrink-0 w-[308px]" data-name="Video" data-node-id="I60:709953;52:165087" data-unavailable-video="3263ed4fa357f4f5630e06ba5f095c3ca62b170b"><span className="site-video-note">Video unavailable</span></div>
          </div>
        </div>
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709963">
        <img alt="Task list with calendar view of daily tasks." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg7} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709956">
        <img alt="Close-up of software interface displaying task details, readings, and personnel in yellow." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg8} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709961">
        <img alt="Screenshot of task management interface displaying task details, dates, and creator information." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg9} />
      </div>
      <ContainerMobile9 />
    </section>
  );
}

function HeaderMobile3() {
  return (
    <div className="content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[312px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I83:87136;67:1270184;172:65869">
      <h2 className="block leading-[22px] relative shrink-0 text-[#ffb92e] text-[15px] w-full" data-node-id="I83:87136;67:1270184;50:48282">
        Results
      </h2>
      <h3 className="block leading-[29px] relative shrink-0 text-[#ffffffe0] text-[25px] w-full" data-node-id="I83:87136;67:1270184;50:48283">
        Trusted by teams that keep operations running
      </h3>
    </div>
  );
}

function TextContainerMobile() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I83:87136;67:1270101;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[25px] relative shrink-0 text-[#ffffffe0] text-[22px] whitespace-nowrap" data-node-id="I83:87136;67:1270101;17:9093">
        +15%
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] min-w-full relative shrink-0 text-[#ffffffb8] text-[14px] w-[min-content]" data-node-id="I83:87136;67:1270101;17:9101">
        on-time execution
      </p>
    </div>
  );
}

function TextContainerMobile1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I83:87136;67:1270102;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[25px] relative shrink-0 text-[#ffffffe0] text-[22px] whitespace-nowrap" data-node-id="I83:87136;67:1270102;17:9093">
        3x
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] min-w-full relative shrink-0 text-[#ffffffb8] text-[14px] w-[min-content]" data-node-id="I83:87136;67:1270102;17:9101">
        faster data access
      </p>
    </div>
  );
}

function TextContainerMobile2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I83:87136;67:1270103;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[25px] relative shrink-0 text-[#ffffffe0] text-[22px] whitespace-nowrap" data-node-id="I83:87136;67:1270103;17:9093">
        +30%
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] min-w-full relative shrink-0 text-[#ffffffb8] text-[14px] w-[min-content]" data-node-id="I83:87136;67:1270103;17:9101">
        workflow completion
      </p>
    </div>
  );
}

function MetricsMobile() {
  return (
    <div className="relative shrink-0 w-full z-[4]" data-name="Metrics" data-node-id="I83:87136;67:1270100">
      <div className="flex flex-row justify-center size-full">
        <div className="content-start flex flex-wrap gap-0 items-start justify-center px-[16px] relative size-full">
          <div className="flex-[1_0_0] max-w-[200px] min-w-px relative" data-name="Metric" data-node-id="I83:87136;67:1270101">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[7px] items-center justify-center max-w-[inherit] py-[24px] relative size-full">
                <div className="relative shrink-0 size-[28px]" data-name="Icon" data-node-id="I83:87136;67:1270101;17:9091">
                  <div className="absolute inset-[2.34%_10.45%_4.46%_10.44%]" data-name="Union" data-node-id="I83:87136;67:1270101;17:9091;137:3521">
                    <svg className="absolute block inset-0 size-full" fill="none" height="26.0947" preserveAspectRatio="none" viewBox="0 0 22.1504 26.0947" width="22.1504">
                      <path d="M7.23926 3.24902H14.9121V0H16.9121V3.24902H20.1504C21.255 3.24902 22.1504 4.14445 22.1504 5.24902V24.0947C22.15 25.199 21.2547 26.0947 20.1504 26.0947H2C0.895838 26.0945 0.000347188 25.1989 0 24.0947V5.24902C1.03069e-06 4.1446 0.89562 3.24925 2 3.24902H5.23926V0H7.23926V3.24902ZM2 24.0947H20.1504V10.9912H2V24.0947ZM15.5986 13.7686L10.9004 20.2217L10.3096 21.0322L9.5 20.4395L6.77051 18.4375L7.95215 16.8242L9.87305 18.2324L13.9814 12.5908L15.5986 13.7686ZM2 8.99121H20.1504V5.24902H2V8.99121Z" fill="#FFB92E" id="Union" />
                    </svg>
                  </div>
                </div>
                <TextContainerMobile />
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] max-w-[200px] min-w-px relative" data-name="Metric" data-node-id="I83:87136;67:1270102">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[7px] items-center justify-center max-w-[inherit] py-[24px] relative size-full">
                <div className="relative shrink-0 size-[28px]" data-name="Icon" data-node-id="I83:87136;67:1270102;17:9091">
                  <div className="absolute inset-[4.46%_12.25%]" data-name="Union" data-node-id="I83:87136;67:1270102;17:9091;137:3368">
                    <svg className="absolute block inset-0 size-full" fill="none" height="25.502" preserveAspectRatio="none" viewBox="0 0 21.1406 25.502" width="21.1406">
                      <path d="M19.1406 0C20.2452 0 21.1406 0.89543 21.1406 2V19.752C21.1406 20.3793 20.8464 20.9707 20.3457 21.3486L15.3779 25.0986C15.0309 25.3606 14.6077 25.5019 14.1729 25.502H2C0.895431 25.502 0 24.6065 0 23.502V2C1.9328e-07 0.895431 0.89543 0 2 0H19.1406ZM2 23.502H13.7812V17.7734H19.1406V2H2V23.502ZM15.7812 22.2871L19.1123 19.7734H15.7812V22.2871ZM10.293 5.87793C10.9587 5.02924 12.371 5.57591 12.2441 6.69141L11.7773 10.7969H14.8174C15.7368 10.7971 16.2502 11.859 15.6797 12.5801L10.2441 19.4473C9.54256 20.3337 8.12084 19.7127 8.29492 18.5957L8.87598 14.8643H6.43555C5.56097 14.8643 5.03541 13.8927 5.51465 13.1611L10.2314 5.96387L10.293 5.87793ZM8.10059 12.8643H9.92676C10.6017 12.8643 11.1175 13.4669 11.0137 14.1338L10.7959 15.5264L12.957 12.7969H10.7686C10.1118 12.7968 9.60149 12.2248 9.67578 11.5723L9.82812 10.2275L8.10059 12.8643Z" fill="#FFB92E" id="Union" />
                    </svg>
                  </div>
                </div>
                <TextContainerMobile1 />
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] max-w-[200px] min-w-px relative" data-name="Metric" data-node-id="I83:87136;67:1270103">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[7px] items-center justify-center max-w-[inherit] py-[24px] relative size-full">
                <div className="relative shrink-0 size-[28px]" data-name="Icon" data-node-id="I83:87136;67:1270103;17:9091">
                  <div className="absolute inset-[5.22%_12.25%_4.46%_12.25%]" data-name="Union" data-node-id="I83:87136;67:1270103;17:9091;137:3452">
                    <svg className="absolute block inset-0 size-full" fill="none" height="25.29" preserveAspectRatio="none" viewBox="0 0 21.1406 25.29" width="21.1406">
                      <path d="M14.2803 0C14.943 0 15.4805 0.537456 15.4805 1.2002V2.44434H19.1406C20.2452 2.44434 21.1406 3.33977 21.1406 4.44434V23.29C21.1403 24.3943 20.245 25.29 19.1406 25.29H2C0.895645 25.29 0.000347302 24.3943 0 23.29V4.44434C1.03082e-06 3.33977 0.895429 2.44434 2 2.44434H5.66016V1.2002C5.66016 0.537452 6.19761 0 6.86035 0H14.2803ZM2 4.44434V23.29H19.1406V4.44434H15.4805V5.6123C15.4805 6.27505 14.943 6.8125 14.2803 6.8125H6.86035C6.19761 6.8125 5.66016 6.27504 5.66016 5.6123V4.44434H2ZM15.4922 18.6797H5.53906V16.6797H15.4922V18.6797ZM15.4922 12.7734H5.53906V10.7734H15.4922V12.7734ZM7.66016 4.8125H13.4805V4.44434H13.4141V2.44434H13.4805V2H7.66016V4.8125Z" fill="#FFB92E" id="Union" />
                    </svg>
                  </div>
                </div>
                <TextContainerMobile2 />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TextMobile1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center max-w-[1030px] relative shrink-0 w-full" data-name="Text" data-node-id="I83:87136;67:1270106;48:42580">
      <div aria-hidden className="h-[11px] relative shrink-0 w-[16px]" data-name="Symbol" data-node-id="I83:87136;67:1270106;48:42582">
        <svg className="absolute block inset-0 size-full" fill="none" height="11" preserveAspectRatio="none" viewBox="0 0 16 11" width="16">
          <path d="M7.24933 0L3.86059 4.97895C4.7471 5.05614 5.47632 5.37778 6.04826 5.94386C6.6202 6.50994 6.90616 7.19181 6.90616 7.98947C6.90616 8.86433 6.5773 9.5848 5.91957 10.1509C5.26184 10.717 4.46113 11 3.51743 11C2.51653 11 1.67292 10.717 0.986596 10.1509C0.328866 9.5848 0 8.82573 0 7.87368C0 7.02456 0.343163 6.07252 1.02949 5.01754C1.71582 3.93684 2.8454 2.39298 4.41823 0.385964L4.76139 0H7.24933ZM16 0L12.6113 4.97895C13.4978 5.05614 14.227 5.37778 14.7989 5.94386C15.3995 6.50994 15.6997 7.19181 15.6997 7.98947C15.6997 8.86433 15.3709 9.5848 14.7131 10.1509C14.0554 10.717 13.2404 11 12.2681 11C11.2958 11 10.4665 10.717 9.78016 10.1509C9.09383 9.5848 8.75067 8.82573 8.75067 7.87368C8.75067 7.02456 9.09383 6.07252 9.78016 5.01754C10.4951 3.93684 11.639 2.39298 13.2118 0.385964L13.5121 0H16Z" fill="#FFB92E" id="Symbol" />
        </svg>
      </div>
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[33px] min-w-full relative shrink-0 text-[#ffffffe0] text-[28px] text-center w-[min-content]" data-node-id="I83:87136;67:1270106;48:42585">
        Built on clarity and function, our brand turns complex maintenance into confident action and control.
      </p>
    </div>
  );
}

function AuthorPictureMobile() {
  return (
    <div className="bg-[#ffb92e] overflow-clip relative rounded-[200px] shrink-0 size-[88px]" data-name="Author Picture" data-node-id="I83:87136;67:1270106;48:43384">
      <img alt="Micaela Monteiro profile picture." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAuthorPicture} />
    </div>
  );
}

function ProfileMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center justify-center relative shrink-0 w-full" data-name="Profile" data-node-id="I83:87136;67:1270106;48:42587">
      <AuthorPictureMobile />
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[25px] min-w-full relative shrink-0 text-[#ffb92e] text-[22px] text-center w-[min-content]" role="presentation" data-node-id="I83:87136;67:1270106;48:42589">
        Patrick Chester
      </p>
    </div>
  );
}

function AuthorMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[7px] items-center justify-center relative shrink-0 w-full" data-name="Author" data-node-id="I83:87136;67:1270106;48:42586">
      <ProfileMobile />
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] max-w-[300px] relative shrink-0 text-[#ffffffe0] text-[14px] text-center w-full" data-node-id="I83:87136;67:1270106;48:42590">
        Founder at Smartspanner
      </p>
    </div>
  );
}

function FinalMarkerMobile() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[640px] relative shrink-0 w-full" data-name="FinalMarker" data-node-id="I83:87136;201:22803">
      <div className="bg-[#ffb92e] h-[4px] relative rounded-[1px] shrink-0 w-[24px]" data-name="Divider" data-node-id="I83:87136;201:22774" />
    </div>
  );
}

function EndMobile() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="End" data-node-id="I83:87136;231:39188">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center px-[16px] relative size-full">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[27px] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[15px] w-full" data-node-id="I83:87136;70:83132">
            Smartspanner shows how thoughtful branding and digital design shape real outcomes. By reducing complexity and guiding critical workflows, it supports confident decisions, smoother operations, and long-term reliability where it matters most.
          </p>
          <FinalMarkerMobile />
        </div>
      </div>
    </div>
  );
}

function DetailOutcomesMobile() {
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="Detail Outcomes" data-node-id="83:87136">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[32px] isolate items-center pb-[88px] relative size-full">
          <div className="relative shrink-0 w-full z-[5]" data-name="Section Header" data-node-id="I83:87136;67:1270184">
            <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[40px] items-center justify-center pt-[88px] px-[16px] relative size-full">
                <HeaderMobile3 />
                <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[27px] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[15px] w-full" data-node-id="I83:87136;67:1270184;172:65781">
                  Across industries, Smartspanner helps teams move from reactive maintenance to structured, reliable operations. By centralising workflows and simplifying compliance, teams gain clearer oversight, faster coordination, and stronger day-to-day control.
                </p>
              </div>
            </div>
          </div>
          <MetricsMobile />
          <ProjectImageMarquee rows={galleryImages} />
          <div className="relative shrink-0 w-full z-[2]" data-name="Citation" data-node-id="I83:87136;67:1270106">
            <div className="flex flex-col items-center justify-center size-full">
              <div className="content-stretch flex flex-col gap-[24px] items-center justify-center px-[16px] py-[24px] relative size-full">
                <TextMobile1 />
                <AuthorMobile />
              </div>
            </div>
          </div>
          <EndMobile />
        </div>
      </div>
    </div>
  );
}

function TitleMobile() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Title" data-node-id="I195:315314;187:99040">
      <h3 className="block leading-[22px] relative shrink-0 text-[#ff4747] text-[15px] w-full" data-node-id="I195:315314;13:7656">
        Portuguese Resuscitation Council
      </h3>
      <h4 className="block leading-[33px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[28px] w-full" data-node-id="I195:315314;13:7657">
        A life-saving mission evolved into trusted public identity
      </h4>
    </div>
  );
}

function TagsMobile1() {
  return (
    <div className="content-start flex flex-wrap gap-[2px_12px] items-start justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I195:315314;187:99098">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I195:315314;187:99099">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I195:315314;187:99099;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I195:315314;187:99100">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I195:315314;187:99100;26:121536">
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
    <div className="max-w-[624px] relative shrink-0 w-full" data-name="Header" data-node-id="I195:315314;13:7655">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[inherit] pt-[16px] px-[16px] relative size-full">
          <TitleMobile />
          <TagsMobile1 />
        </div>
      </div>
    </div>
  );
}

function ButtonMaskMobile() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full z-[2]" data-name="ButtonMask" data-node-id="I195:315314;201:19996">
      <div className="h-[40px] relative shrink-0 w-full" data-name="Button/Primary" data-node-id="I195:315314;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#ff4747] inset-0 rounded-[24px]" data-name="Background" data-node-id="I195:315314;13:7671;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[#120d0d] text-[15px] text-center whitespace-nowrap" data-node-id="I195:315314;13:7671;52:155568">
              See the impact
            </p>
            <div aria-hidden className="relative shrink-0 size-[12px]" role="presentation" data-name="Icon" data-node-id="I195:315314;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I195:315314;13:7671;52:155569;90:39911">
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

function ImageContainerMobile() {
  return (
    <div className="h-[212px] relative shrink-0 w-full" data-name="Image Container" data-node-id="I195:315314;203:38102">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-end p-[16px] relative size-full">
          <ButtonMaskMobile />
          <div className="absolute bg-[#120d0d] inset-0 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I195:315314;60:726019">
            <img alt="CPR branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage1} />
            <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#120d0d] to-[90%]" data-name="gradient" data-node-id="I195:315314;60:726019;417:37375" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerMobile10() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip relative rounded-[24px] shrink-0 w-full z-[3]" data-name="Container" data-node-id="I195:315314;190:81801">
      <HeaderMobile4 />
      <ImageContainerMobile />
    </div>
  );
}

function CardMobile() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pt-[16px] relative shrink-0 w-full z-[1]" data-name="Card" data-node-id="I195:315314;231:27304">
      <ContainerMobile10 />
      <div className="absolute inset-0 opacity-8 rounded-[24px] z-[2]" data-name="Stroke" data-node-id="I195:315314;111:255027">
        <div aria-hidden className="absolute border-3 border-[#ff4747] border-solid inset-0 pointer-events-none rounded-[24px]" />
      </div>
      <div className="absolute bg-[#1d1616] inset-0 rounded-[24px] z-[1]" data-name="Background" data-node-id="I195:315314;111:255026" />
    </div>
  );
}

function CaseStudyCardMobile() {
  return (
    <a aria-label="Portuguese Resuscitation Council case study" className="cursor-pointer max-w-[800px] relative rounded-[24px] shrink-0 w-full z-[1]" href="/cpr-portuguese-resuscitation-council" target="_self" data-name="Case Study Card" data-node-id="195:315314">
      <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[16px] relative size-full">
          <CardMobile />
        </div>
      </div>
    </a>
  );
}

function MobileMobile() {
  return (
    <div className="bg-[#0e0d0b] content-stretch flex flex-col isolate items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-59_589414" data-height="8469.150390625" data-name="Mobile" data-node-id="59:589414" data-width="360">
      <NavigationMobile />
      <DetailHeaderMobile />
      <BrandMobile />
      <WebsiteMobile />
      <ProductDesignMobile />
      <DetailOutcomesMobile />
      <CaseStudyCardMobile />
    </div>
  );
}

function NavigationTablet() {
  return (
    <nav className="fixed left-0 top-0 z-[7]" data-name="Navigation" data-node-id="454:48850">
      <div className="content-stretch flex items-start p-[32px] relative size-full">
        <a className="backdrop-blur-[12px] bg-[#242424cc] cursor-pointer h-[40px] min-w-[48px] relative rounded-[24px] shrink-0" href="/" target="_self" data-name="Button/Secondary" data-node-id="I454:48850;51:175550">
          <div aria-hidden className="absolute border-3 border-[#242424cc] border-solid inset-0 pointer-events-none rounded-[24px]" />
          <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
            <div className="content-stretch flex gap-[12px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
              <div className="relative shrink-0 size-[14px]" data-name="Icon" data-node-id="I454:48850;51:175550;29:284185">
                <div className="absolute flex inset-[11.72%_3.46%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I454:48850;51:175550;29:284185;2039:17497">
                  <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="relative size-full" data-name="Union">
                      <svg className="absolute block inset-0 size-full" fill="none" height="10.7188" preserveAspectRatio="none" viewBox="0 0 13.0303 10.7188" width="13.0303">
                        <path d="M2.9375 6.38281C3.48968 6.38281 3.93734 6.83067 3.9375 7.38281V9.71875C3.9375 10.271 3.48978 10.7188 2.9375 10.7188H1C0.447748 10.7187 -4.3846e-08 10.271 0 9.71875V7.38281C0.000164462 6.83069 0.44785 6.38285 1 6.38281H2.9375ZM12.0303 6.38281C12.5822 6.38307 13.0301 6.83083 13.0303 7.38281V9.71875C13.0303 10.2709 12.5823 10.7185 12.0303 10.7188H6.41699C5.86485 10.7186 5.41699 10.2709 5.41699 9.71875V7.38281C5.41716 6.83077 5.86495 6.38298 6.41699 6.38281H12.0303ZM6.6123 0C7.16459 0 7.6123 0.447718 7.6123 1V3.33594C7.61218 3.88812 7.16451 4.33594 6.6123 4.33594H1C0.447793 4.33594 0.00012597 3.88812 0 3.33594V1C3.64613e-06 0.447718 0.447718 0 1 0H6.6123ZM12.0293 0C12.5816 0 13.0293 0.447718 13.0293 1V3.33594C13.0292 3.88811 12.5815 4.33594 12.0293 4.33594H10.0918C9.53978 4.33571 9.09192 3.88798 9.0918 3.33594V1C9.0918 0.447858 9.53971 0.000226738 10.0918 0H12.0293Z" fill="white" fillOpacity="0.88" id="Union" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] min-w-px relative text-[#ffffffe0] text-[17px] text-center" data-node-id="I454:48850;51:175550;4:255">
                Home
              </p>
            </div>
          </div>
        </a>
      </div>
    </nav>
  );
}

function BackgroundImageTablet() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-center" data-name="Background Image" data-node-id="I59:589393;429:19880">
      <div className="bg-[#0e0d0b] h-[389px] opacity-28 overflow-clip relative shrink-0 w-full" data-name="Hero Image" data-node-id="I59:589393;59:592321">
        <img alt="Smartspanner branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage} />
        <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#0e0d0b] to-[90%]" data-name="gradient" data-node-id="I59:589393;59:592321;417:37361" />
      </div>
    </div>
  );
}

function TextTablet() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-center relative shrink-0 text-center w-full" data-name="Text" data-node-id="I59:589393;49:15034">
      <h2 className="block leading-[28px] relative shrink-0 text-[#ffb92e] text-[19px] w-full" data-node-id="I59:589393;24:82920">
        Smartspanner
      </h2>
      <h1 className="block leading-[60px] max-w-[792px] relative shrink-0 text-[#ffffffe0] text-[57px] w-full" data-node-id="I59:589393;24:82919">
        Proactive maintenance tools designed for global operations
      </h1>
    </div>
  );
}

function TagsTablet() {
  return (
    <div className="content-center flex flex-wrap gap-[4px_12px] items-center justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I59:589393;26:121583">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:589393;65:865417">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I59:589393;65:865417;26:121536">
              Design System
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:589393;65:865469">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I59:589393;65:865469;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:589393;65:865520">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I59:589393;65:865520;26:121536">
              SaaS
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadlinesTablet() {
  return (
    <main className="relative shrink-0 w-full" tabIndex={-1} data-name="Headlines" data-node-id="I59:589393;24:82739">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-center px-[32px] relative size-full">
          <TextTablet />
          <TagsTablet />
        </div>
      </div>
    </main>
  );
}

function TopTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[64px] items-center pb-[88px] pt-[216px] relative shrink-0 w-full z-[2]" data-name="Top" data-node-id="I59:589393;58:565118">
      <BackgroundImageTablet />
      <HeadlinesTablet />
    </div>
  );
}

function NumberTablet() {
  return (
    <div className="bg-[#ffb92e] content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[29px]" data-name="Number" data-node-id="I59:589393;67:1284753;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#0e0d0b] text-[14px] whitespace-nowrap" data-node-id="I59:589393;67:1284753;68:6578">
        1
      </p>
    </div>
  );
}

function ContentTablet() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I59:589393;67:1284753;79:45637">
      <NumberTablet />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] min-w-px relative text-[#ffffffe0] text-[17px]" data-node-id="I59:589393;67:1284753;67:1284633">
        Establish Smartspanner as a trusted authority in maintenance
      </p>
    </div>
  );
}

function NumberTablet1() {
  return (
    <div className="bg-[#ffb92e] content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[29px]" data-name="Number" data-node-id="I59:589393;67:1284822;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#0e0d0b] text-[14px] whitespace-nowrap" data-node-id="I59:589393;67:1284822;68:6578">
        2
      </p>
    </div>
  );
}

function ContentTablet1() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I59:589393;67:1284822;79:45637">
      <NumberTablet1 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] min-w-px relative text-[#ffffffe0] text-[17px]" data-node-id="I59:589393;67:1284822;67:1284633">
        Make asset maintenance intuitive and available on the move
      </p>
    </div>
  );
}

function NumberTablet2() {
  return (
    <div className="bg-[#ffb92e] content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[29px]" data-name="Number" data-node-id="I59:589393;67:1284870;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#0e0d0b] text-[14px] whitespace-nowrap" data-node-id="I59:589393;67:1284870;68:6578">
        3
      </p>
    </div>
  );
}

function ContentTablet2() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I59:589393;67:1284870;79:45637">
      <NumberTablet2 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] min-w-px relative text-[#ffffffe0] text-[17px]" data-node-id="I59:589393;67:1284870;67:1284633">
        Create clarity and control across teams and workflows
      </p>
    </div>
  );
}

function ListTablet() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[640px] relative shrink-0 w-full" data-name="List" data-node-id="I59:589393;68:43725">
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I59:589393;67:1284753">
        <div className="flex flex-col justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[16px] items-start justify-center max-w-[inherit] pt-[16px] relative size-full">
            <ContentTablet />
            <div className="bg-[#ffffffe0] h-[3px] opacity-8 relative shrink-0 w-full" data-name="Border" data-node-id="I59:589393;67:1284753;79:45843" />
          </div>
        </div>
      </div>
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I59:589393;67:1284822">
        <div className="flex flex-col justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[16px] items-start justify-center max-w-[inherit] pt-[16px] relative size-full">
            <ContentTablet1 />
            <div className="bg-[#ffffffe0] h-[3px] opacity-8 relative shrink-0 w-full" data-name="Border" data-node-id="I59:589393;67:1284822;79:45843" />
          </div>
        </div>
      </div>
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I59:589393;67:1284870">
        <div className="flex flex-col justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[16px] items-start justify-center max-w-[inherit] pt-[16px] relative size-full">
            <ContentTablet2 />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerTablet() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Container" data-node-id="I59:589393;68:6790">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-center px-[32px] relative size-full">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[32px] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I59:589393;51:86342">{`Most industrial operations run on reactive maintenance, and Smartspanner is built to end that. This SaaS platform helps businesses stay ahead by bringing control and confidence to asset management across manufacturing, facilities, energy, and distribution. Designing for that scale without losing usability wasn't simple.`}</p>
          <ListTablet />
        </div>
      </div>
    </div>
  );
}

function DetailHeaderTablet() {
  return (
    <div className="relative shrink-0 w-full z-[6]" data-name="Detail Header" data-node-id="59:589393">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-center pb-[104px] relative size-full">
          <TopTablet />
          <ContainerTablet />
        </div>
      </div>
    </div>
  );
}

function HeaderTablet() {
  return (
    <div className="content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[496px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I59:589395;172:65869">
      <h2 className="block leading-[27px] relative shrink-0 text-[#ffb92e] text-[17px] w-full" data-node-id="I59:589395;50:48282">
        Identity
      </h2>
      <h3 className="block leading-[40px] relative shrink-0 text-[#ffffffe0] text-[36px] w-full" data-node-id="I59:589395;50:48283">
        Driven by safety and urgency at work
      </h3>
    </div>
  );
}

function ContainerTablet1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I80:63094;80:63008">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[#ffffffe0] text-[25px] w-full" data-node-id="I80:63094;80:63009">
        Bright
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] max-w-[112px] relative shrink-0 text-[#ffffffb8] text-[14px] w-full" data-node-id="I80:63094;80:63010">
        Sharp and clear
      </p>
    </div>
  );
}

function ItemTablet() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-center max-w-[164px] min-w-px relative" data-name="Item" data-node-id="I80:63094;80:63006">
      <div className="relative shrink-0 size-[104px]" data-name="Img" data-node-id="I80:63094;80:63007">
        <div className="absolute inset-[3.42%_14.64%_5.65%_14.79%]" data-name="Icon" data-node-id="I80:63094;80:63007;82:83939">
          <div className="absolute inset-[-2.64%_-3.41%]">
            <svg className="block size-full" fill="none" height="99.5617" preserveAspectRatio="none" viewBox="0 0 78.3901 99.5617" width="78.3901">
              <path d="M49.0819 97.0617H29.1457M52.1138 84.5432H26.1139M49.0819 43.6173H29.1457M39.075 70.8691V43.6173M39.1951 2.5C18.9304 2.5 2.5 18.9476 2.5 39.2334C2.5 52.7873 9.94385 64.497 20.8475 70.8691H57.5426C68.4762 64.497 75.8901 52.7873 75.8901 39.2334C75.8901 18.9476 59.4597 2.5 39.1951 2.5Z" id="Icon" stroke="#FFB92E" strokeWidth="5" />
            </svg>
          </div>
        </div>
      </div>
      <ContainerTablet1 />
    </div>
  );
}

function AddContainerTablet() {
  return (
    <div className="h-[62px] relative shrink-0 w-[24px]" data-name="Add Container" data-node-id="I80:63094;101:91023">
      <svg className="absolute block inset-0 size-full" fill="none" height="62" preserveAspectRatio="none" viewBox="0 0 24 62" width="24">
        <g id="Add Container">
          <path d="M9.51495 62V52.4956H0V47.4779H9.51495V38H14.5382V47.4779H24V52.4956H14.5382V62H9.51495Z" fill="white" fillOpacity="0.88" id="+" opacity="0.24" />
        </g>
      </svg>
    </div>
  );
}

function ContainerTablet2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I80:63094;80:63015">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[#ffffffe0] text-[25px] w-full" data-node-id="I80:63094;80:63016">
        Alert
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] max-w-[112px] relative shrink-0 text-[#ffffffb8] text-[14px] w-full" data-node-id="I80:63094;80:63017">
        Vigilant and critical
      </p>
    </div>
  );
}

function ItemTablet1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-center max-w-[164px] min-w-px relative" data-name="Item" data-node-id="I80:63094;80:63013">
      <div className="relative shrink-0 size-[104px]" data-name="Img" data-node-id="I80:63094;80:63014">
        <div className="absolute inset-[7.03%_1.54%_9.8%_2.43%]" data-name="Icon" data-node-id="I80:63094;80:63014;82:83944">
          <div className="absolute inset-[-5.78%_-4.34%_-2.89%_-4.34%]">
            <svg className="block size-full" fill="none" height="93.9992" preserveAspectRatio="none" viewBox="0 0 108.541 93.9992" width="108.541">
              <path d="M53.7685 59.8057V36.5268M53.7685 76.3597V69.2871M54.2705 5L104.211 91.4992H4.33013L54.2705 5Z" id="Icon" stroke="#FFB92E" strokeWidth="5" />
            </svg>
          </div>
        </div>
      </div>
      <ContainerTablet2 />
    </div>
  );
}

function AddContainerTablet1() {
  return (
    <div className="h-[62px] relative shrink-0 w-[24px]" data-name="Add Container" data-node-id="I80:63094;101:91117">
      <svg className="absolute block inset-0 size-full" fill="none" height="62" preserveAspectRatio="none" viewBox="0 0 24 62" width="24">
        <g id="Add Container">
          <path d="M9.51495 62V52.4956H0V47.4779H9.51495V38H14.5382V47.4779H24V52.4956H14.5382V62H9.51495Z" fill="white" fillOpacity="0.88" id="+" opacity="0.24" />
        </g>
      </svg>
    </div>
  );
}

function ContainerTablet3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I80:63094;80:63022">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[#ffffffe0] text-[25px] w-full" data-node-id="I80:63094;80:63023">
        Technical
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] max-w-[112px] relative shrink-0 text-[#ffffffb8] text-[14px] w-full" data-node-id="I80:63094;80:63024">
        Mechanical and industrial
      </p>
    </div>
  );
}

function ItemTablet2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-center max-w-[164px] min-w-px relative" data-name="Item" data-node-id="I80:63094;80:63020">
      <div className="relative shrink-0 size-[104px]" data-name="Img" data-node-id="I80:63094;80:63021">
        <div className="absolute inset-[6.62%_28.65%_6.62%_28.53%]" data-name="Icon" data-node-id="I80:63094;80:63021;82:83949">
          <div className="absolute inset-[-4.09%_-5.61%_-3.46%_-5.61%]">
            <svg className="block size-full" fill="none" height="97.0445" preserveAspectRatio="none" viewBox="0 0 49.5378 97.0445" width="49.5378">
              <path d="M34.5051 44.3934V86.653L24.7699 93.9241L15.0348 86.653V44.3934M2.5 24.3787C2.5 14.9973 8.30113 6.97082 16.5119 3.6908V23.6311L24.7704 29.696L33.029 23.6311V3.69203C41.2381 6.97282 47.0378 14.9985 47.0378 24.3787C47.0378 36.6775 37.0677 46.6476 24.7689 46.6476C12.4701 46.6476 2.5 36.6775 2.5 24.3787Z" id="Icon" stroke="#FFB92E" strokeWidth="5" />
            </svg>
          </div>
        </div>
      </div>
      <ContainerTablet3 />
    </div>
  );
}

function ContextTablet() {
  return (
    <div className="relative shrink-0 w-full" data-name="Context" data-node-id="79:20805">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[32px] px-[32px] relative size-full">
          <div className="relative shrink-0 w-full" data-name="Concept" data-node-id="80:63094">
            <div className="flex flex-row justify-center size-full">
              <div className="content-stretch flex items-start justify-center py-[36px] relative size-full">
                <ItemTablet />
                <AddContainerTablet />
                <ItemTablet1 />
                <AddContainerTablet1 />
                <ItemTablet2 />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function VerticalTablet() {
  return (
    <div className="absolute contents inset-[7.64%_40.2%_6.34%_40.41%]" data-name="Vertical" data-node-id="I109:204543;111:231383">
      <div aria-hidden className="absolute inset-[7.64%_40.2%_6.34%_59.43%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231671">
        <svg className="absolute block inset-0 size-full" fill="none" height="392.886" preserveAspectRatio="none" viewBox="0 0 3 392.886" width="3">
          <path d="M3 0V392.886H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[7.64%_59.22%_6.34%_40.41%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231672">
        <svg className="absolute block inset-0 size-full" fill="none" height="392.886" preserveAspectRatio="none" viewBox="0 0 3 392.886" width="3">
          <path d="M3 0V392.886H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[12.11%_55.65%_10.82%_43.98%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231673">
        <svg className="absolute block inset-0 size-full" fill="none" height="352.026" preserveAspectRatio="none" viewBox="0 0 3 352.026" width="3">
          <path d="M3 0V352.026H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[12.11%_52.47%_10.82%_47.16%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231674">
        <svg className="absolute block inset-0 size-full" fill="none" height="352.026" preserveAspectRatio="none" viewBox="0 0 3 352.026" width="3">
          <path d="M3 0V352.026H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[7.64%_52.84%_6.34%_46.79%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231675">
        <svg className="absolute block inset-0 size-full" fill="none" height="392.886" preserveAspectRatio="none" viewBox="0 0 3 392.886" width="3">
          <path d="M3 0V392.886H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div className="absolute flex inset-[53.2%_40.35%_33.09%_40.47%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204543;111:235054">
        <div className="flex-none h-[hypot(99.3048cqw,95.5315cqh)] rotate-[-68.85deg] w-[hypot(0.695211cqw,-4.46849cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="165.783" preserveAspectRatio="none" viewBox="0 0 3 165.783" width="3">
              <path d="M3 0V165.783H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[48.12%_40.35%_38.17%_40.47%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204543;111:235081">
        <div className="flex-none h-[hypot(99.3048cqw,95.5315cqh)] rotate-[-68.85deg] w-[hypot(0.695211cqw,-4.46849cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="165.783" preserveAspectRatio="none" viewBox="0 0 3 165.783" width="3">
              <path d="M3 0V165.783H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[41.46%_40.35%_44.83%_40.47%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204543;111:235165">
        <div className="flex-none h-[hypot(99.3048cqw,95.5315cqh)] rotate-[-68.85deg] w-[hypot(0.695211cqw,-4.46849cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="165.783" preserveAspectRatio="none" viewBox="0 0 3 165.783" width="3">
              <path d="M3 0V165.783H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[34.79%_40.35%_51.5%_40.47%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204543;111:235170">
        <div className="flex-none h-[hypot(99.3048cqw,95.5315cqh)] rotate-[-68.85deg] w-[hypot(0.695211cqw,-4.46849cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="165.783" preserveAspectRatio="none" viewBox="0 0 3 165.783" width="3">
              <path d="M3 0V165.783H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[58.11%_40.34%_28.18%_40.49%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204543;111:235060">
        <div className="flex-none h-[hypot(99.3048cqw,95.5315cqh)] rotate-[-68.85deg] w-[hypot(0.695211cqw,-4.46849cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="165.783" preserveAspectRatio="none" viewBox="0 0 3 165.783" width="3">
              <path d="M3 0V165.783H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[63.01%_40.34%_23.28%_40.49%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204543;111:235066">
        <div className="flex-none h-[hypot(99.3048cqw,95.5315cqh)] rotate-[-68.85deg] w-[hypot(0.695211cqw,-4.46849cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="165.783" preserveAspectRatio="none" viewBox="0 0 3 165.783" width="3">
              <path d="M3 0V165.783H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[69.57%_40.34%_16.72%_40.49%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204543;111:235071">
        <div className="flex-none h-[hypot(99.3048cqw,95.5315cqh)] rotate-[-68.85deg] w-[hypot(0.695211cqw,-4.46849cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="165.783" preserveAspectRatio="none" viewBox="0 0 3 165.783" width="3">
              <path d="M3 0V165.783H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[74.38%_40.34%_11.91%_40.49%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204543;111:235076">
        <div className="flex-none h-[hypot(99.3048cqw,95.5315cqh)] rotate-[-68.85deg] w-[hypot(0.695211cqw,-4.46849cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="165.783" preserveAspectRatio="none" viewBox="0 0 3 165.783" width="3">
              <path d="M3 0V165.783H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute inset-[7.64%_49.65%_6.34%_49.98%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231676">
        <svg className="absolute block inset-0 size-full" fill="none" height="392.886" preserveAspectRatio="none" viewBox="0 0 3 392.886" width="3">
          <path d="M3 0V392.886H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[12.11%_46.9%_10.82%_52.73%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231677">
        <svg className="absolute block inset-0 size-full" fill="none" height="352.026" preserveAspectRatio="none" viewBox="0 0 3 352.026" width="3">
          <path d="M3 0V352.026H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[7.64%_46.53%_6.34%_53.1%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231678">
        <svg className="absolute block inset-0 size-full" fill="none" height="392.886" preserveAspectRatio="none" viewBox="0 0 3 392.886" width="3">
          <path d="M3 0V392.886H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[12.11%_43.74%_10.82%_55.89%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231679">
        <svg className="absolute block inset-0 size-full" fill="none" height="352.026" preserveAspectRatio="none" viewBox="0 0 3 352.026" width="3">
          <path d="M3 0V352.026H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
    </div>
  );
}

function GridExpandedTablet() {
  return (
    <div className="absolute contents inset-[7.64%_0_6.34%_0]" data-name="Grid Expanded" data-node-id="I109:204543;111:231356">
      <div aria-hidden className="absolute inset-[77.4%_0_21.95%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231541">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 812 3" width="812">
          <path d="M812 0V3H0V0H812Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[76.32%_0_23.02%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231542">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 812 3" width="812">
          <path d="M812 0V3H0V0H812Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[20.81%_0_78.54%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231543">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 812 3" width="812">
          <path d="M812 0V3H0V0H812Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[27.28%_0_72.06%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231544">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 812 3" width="812">
          <path d="M812 0V3H0V0H812Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[30.23%_0_69.11%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231545">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 812 3" width="812">
          <path d="M812 0V3H0V0H812Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[41.63%_0_57.71%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231546">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 812 3" width="812">
          <path d="M812 0V3H0V0H812Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[26.08%_0_73.27%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231547">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 812 3" width="812">
          <path d="M812 0V3H0V0H812Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[19.6%_0_79.74%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231548">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 812 3" width="812">
          <path d="M812 0V3H0V0H812Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[81.5%_0_17.84%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231549">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 812 3" width="812">
          <path d="M812 0V3H0V0H812Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[55.9%_0_43.45%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231550">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 812 3" width="812">
          <path d="M812 0V3H0V0H812Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[57.02%_0_42.33%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231551">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 812 3" width="812">
          <path d="M812 0V3H0V0H812Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[59.15%_0_40.19%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231552">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 812 3" width="812">
          <path d="M812 0V3H0V0H812Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[48.72%_0_50.62%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231553">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 812 3" width="812">
          <path d="M812 0V3H0V0H812Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[46.58%_0_52.77%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231554">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 812 3" width="812">
          <path d="M812 0V3H0V0H812Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[53.28%_0_46.06%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204543;111:231555">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 812 3" width="812">
          <path d="M812 0V3H0V0H812Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <VerticalTablet />
    </div>
  );
}

function RightTablet() {
  return (
    <div className="absolute bottom-0 contents left-1/2 right-0 top-0" data-name="Right" data-node-id="I109:204543;111:289695">
      <div aria-hidden className="absolute inset-[19.72%_40.47%_18.33%_40.49%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[77.258px_-90.093px] mask-size-[406px_456.75px]" role="presentation" style={{ maskImage: `url("${imgFill1}")` }} data-name="Fill" data-node-id="I109:204543;109:204362">
        <svg className="absolute block inset-0 size-full" fill="none" height="282.926" preserveAspectRatio="none" viewBox="0 0 154.636 282.926" width="154.636">
          <path d="M51.5859 219.479V249.524L77.4648 259.474L103.074 249.426V239.133L125.669 247.735V263.982L77.7344 282.926L28.9658 263.982V210.853L51.5859 219.479ZM125.669 203.085V225.753L28.9658 188.944V165.761L125.669 203.085ZM154.636 29.3584V132.8L125.669 144.146V180.686L99.9375 170.932V123.39L125.645 113.072V48.8408L99.9375 38.7441V93.0752L77.4648 101.016L54.7715 92.5605V38.2295L29.0156 48.8408V113.072L54.7715 122.605V153.631L0 132.506V29.3584L77.4648 0L154.636 29.3584Z" fill="#FFB92E" id="Fill" />
        </svg>
      </div>
    </div>
  );
}

function ContainerTablet4() {
  return (
    <div className="bg-[#0e0d0b] content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container" data-node-id="83:86816">
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="59:589399">
        <img alt="Smartspanner branding with yellow logo, black cards, and tools on a dark background." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg1} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="59:589402">
        <img alt="Smartspanner logo in white and orange on black, with a wrench graphic and precision lines." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg2} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="83:86808">
        <img alt="Grid of icons representing tools, tasks, metrics, including gears and clocks." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg3} />
      </div>
    </div>
  );
}

function BrandTablet() {
  return (
    <section className="bg-[#171512] content-stretch flex flex-col items-center justify-center relative shrink-0 w-full z-[5]" data-name="Brand" data-node-id="59:589394">
      <div className="relative shrink-0 w-full" data-name="Section Header" data-node-id="59:589395">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[48px] items-center justify-center pb-[32px] pt-[104px] px-[32px] relative size-full">
            <HeaderTablet />
            <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[32px] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I59:589395;172:65781">
              Built around a screwdriver-shaped symbol inside a geometric light bulb, the identity communicates vision and vigilance. The yellow and black palette reinforces safety awareness and urgency, while sharp angles create a strong, masculine, and industrial look.
            </p>
          </div>
        </div>
      </div>
      <ContextTablet />
      <div aria-label="Smartspanner symbol against a backdrop of intersecting grid lines." className="aspect-[1680/945] bg-[#171512] min-h-[456.75px] min-w-[812px] overflow-clip relative shrink-0 w-full" role="img" data-name="Smartspanner/BrandGrid" data-node-id="109:204543">
        <GridExpandedTablet />
        <div aria-hidden className="absolute inset-[19.71%_40.48%_18.35%_40.48%]" role="presentation" data-name="Stroke" data-node-id="I109:204543;109:204361">
          <svg className="absolute block inset-0 size-full" fill="none" height="282.901" preserveAspectRatio="none" viewBox="0 0 154.636 282.901" width="154.636">
            <path d="M28.9658 210.877L51.5859 219.504V249.523L77.4648 259.474L103.099 249.426V239.133L125.669 247.734V263.958L77.7344 282.901L28.9658 263.958V210.877ZM31.3926 262.341L77.71 280.328L123.193 262.341V249.45L105.524 242.711V251.116L103.98 251.729L78.3467 261.777L77.4648 262.12L76.582 261.777L50.7031 251.827L49.1348 251.215V221.194L31.3926 214.455V262.341ZM125.669 203.084V225.753L28.9658 188.944V165.785L125.669 203.084ZM31.417 187.253L123.219 222.199V204.751L31.417 169.339V187.253ZM154.636 29.3584V132.8L125.669 144.146V180.686L99.9375 170.932V123.414L125.669 113.072V48.8408L99.9375 38.7441V93.0996L77.4648 101.04L54.7715 92.585V38.2295L29.0156 48.8408V113.072L54.7715 122.605V153.63L0 132.506V29.3584L77.4648 0L154.636 29.3584ZM2.40137 31.0742V130.84L52.2725 150.077V124.345L28.1328 115.4L26.54 114.812V47.248L28.0596 46.6113L53.8164 36L57.1982 34.6025V90.9189L77.4648 98.4668L97.4619 91.4082V35.1914L100.819 36.5146L126.552 46.6113L128.096 47.2236V114.763L126.552 115.376L102.363 125.104V169.29L123.194 177.181V142.505L124.763 141.892L152.186 131.134V31.0498L77.416 2.64648L2.40137 31.0742Z" fill="#FFB92E" id="Stroke" />
          </svg>
        </div>
        <RightTablet />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="59:589398">
        <img alt="Business cards with yellow and black designs, featuring Patrick, Ed Chester, and Smart Spanner." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg} />
      </div>
      <ContainerTablet4 />
    </section>
  );
}

function HeaderTablet1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[496px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I59:589411;172:65869">
      <h2 className="block leading-[27px] relative shrink-0 text-[#ffb92e] text-[17px] w-full" data-node-id="I59:589411;50:48282">
        Website
      </h2>
      <h3 className="block leading-[40px] relative shrink-0 text-[#ffffffe0] text-[36px] w-full" data-node-id="I59:589411;50:48283">
        A gateway to product understanding
      </h3>
    </div>
  );
}

function ContainerTablet6() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container" data-node-id="I59:589411;172:66103;65:878196">
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[#ffffffe0] text-[17px] text-center whitespace-nowrap" data-node-id="I59:589411;172:66103;65:875331">
        Waterdog
      </p>
      <div aria-hidden className="relative shrink-0 size-[14px]" role="presentation" data-name="Icon" data-node-id="I59:589411;172:66103;65:875334">
        <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I59:589411;172:66103;65:875334;90:39911">
          <svg className="absolute block inset-0 size-full" fill="none" height="13.8081" preserveAspectRatio="none" viewBox="0 0 13.8072 13.8081" width="13.8072">
            <path d="M13.8063 0L13.8072 11.9193H11.3022L11.303 4.27537L1.77031 13.8081L0 12.0378L9.53444 2.50333L1.88701 2.50419L1.88787 0H13.8063Z" fill="white" fillOpacity="0.88" id="Union" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ContainerTablet5() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0" data-name="Container" data-node-id="I59:589411;172:66103;65:972405">
      <ContainerTablet6 />
      <div className="bg-[#ffffffe0] h-[3px] opacity-0 relative shrink-0 w-px" data-name="Line" data-node-id="I59:589411;172:66103;65:968120" />
    </div>
  );
}

function LinksTablet() {
  return (
    <div className="content-start flex flex-wrap gap-[32px] items-start max-w-[640px] relative shrink-0 w-full" data-name="Links" data-node-id="I59:589411;172:66102">
      <a className="cursor-pointer min-h-[40px] min-w-[150px] relative shrink-0" href="https://waterdog.mobi" target="_blank" rel="noopener noreferrer" data-name="Button/Tertiary" data-node-id="I59:589411;172:66103">
        <div className="flex flex-col justify-center min-h-[inherit] min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[2px] items-start justify-center min-h-[inherit] min-w-[inherit] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-80 relative shrink-0 text-[#ffffffe0] text-[14px] text-center whitespace-nowrap" data-node-id="I59:589411;172:66103;65:875330">
              Website Engineering
            </p>
            <ContainerTablet5 />
          </div>
        </div>
      </a>
    </div>
  );
}

function WebsiteTablet() {
  return (
    <section className="bg-[#171512] content-stretch flex flex-col items-start relative shrink-0 w-full z-[4]" data-name="Website" data-node-id="60:706687">
      <div className="relative shrink-0 w-full" data-name="Section Header" data-node-id="59:589411">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[48px] items-center justify-center pb-[32px] pt-[104px] px-[32px] relative size-full">
            <HeaderTablet1 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[32px] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I59:589411;172:65781">
              The website is the central hub of the brand’s digital presence. Users can explore pricing, understand key features, follow the product workflow, and subscribe to a trial, empowering informed and meaningful decisions.
            </p>
            <LinksTablet />
          </div>
        </div>
      </div>
      <div className="relative shrink-0 w-full" data-name="Video" data-node-id="59:589396">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center px-[32px] py-[72px] relative size-full">
            <div className="h-[427.5px] opacity-88 relative rounded-[6px] shrink-0 w-[570px]" data-name="Video" data-node-id="I59:589396;52:165087" data-unavailable-video="df644304faebd220b61843f8952ab9331384bfbc"><span className="site-video-note">Video unavailable</span></div>
          </div>
        </div>
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="59:589403">
        <img alt="Smartspanner website screenshot highlighting preventative maintenance control and free trial." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg4} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709547">
        <img alt="Subscription plans comparison: Light, Medium, Large with pricing and limits." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg5} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709917">
        <img alt="Diagram illustrating how Smartspanner organizes work orders, tasks, and maintenance." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg6} />
      </div>
    </section>
  );
}

function HeaderTablet2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[496px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I60:709937;172:65869">
      <h2 className="block leading-[27px] relative shrink-0 text-[#ffb92e] text-[17px] w-full" data-node-id="I60:709937;50:48282">
        Product
      </h2>
      <h3 className="block leading-[40px] relative shrink-0 text-[#ffffffe0] text-[36px] w-full" data-node-id="I60:709937;50:48283">
        Turning operational data into action
      </h3>
    </div>
  );
}

function ContainerTablet8() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container" data-node-id="I60:709937;172:66103;65:878196">
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[#ffffffe0] text-[17px] text-center whitespace-nowrap" data-node-id="I60:709937;172:66103;65:875331">
        Waterdog
      </p>
      <div aria-hidden className="relative shrink-0 size-[14px]" role="presentation" data-name="Icon" data-node-id="I60:709937;172:66103;65:875334">
        <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I60:709937;172:66103;65:875334;90:39911">
          <svg className="absolute block inset-0 size-full" fill="none" height="13.8081" preserveAspectRatio="none" viewBox="0 0 13.8072 13.8081" width="13.8072">
            <path d="M13.8063 0L13.8072 11.9193H11.3022L11.303 4.27537L1.77031 13.8081L0 12.0378L9.53444 2.50333L1.88701 2.50419L1.88787 0H13.8063Z" fill="white" fillOpacity="0.88" id="Union" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ContainerTablet7() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0" data-name="Container" data-node-id="I60:709937;172:66103;65:972405">
      <ContainerTablet8 />
      <div className="bg-[#ffffffe0] h-[3px] opacity-0 relative shrink-0 w-px" data-name="Line" data-node-id="I60:709937;172:66103;65:968120" />
    </div>
  );
}

function LinksTablet1() {
  return (
    <div className="content-start flex flex-wrap gap-[32px] items-start max-w-[640px] relative shrink-0 w-full" data-name="Links" data-node-id="I60:709937;172:66102">
      <a className="cursor-pointer min-h-[40px] min-w-[150px] relative shrink-0" href="https://waterdog.mobi" target="_blank" rel="noopener noreferrer" data-name="Button/Tertiary" data-node-id="I60:709937;172:66103">
        <div className="flex flex-col justify-center min-h-[inherit] min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[2px] items-start justify-center min-h-[inherit] min-w-[inherit] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-80 relative shrink-0 text-[#ffffffe0] text-[14px] text-center whitespace-nowrap" data-node-id="I60:709937;172:66103;65:875330">
              Product Engineering
            </p>
            <ContainerTablet7 />
          </div>
        </div>
      </a>
    </div>
  );
}

function ContainerTablet9() {
  return (
    <div className="bg-[#171512] content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container" data-node-id="98:88713">
      <div className="relative shrink-0 w-full" data-name="Video" data-node-id="60:709942">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center px-[32px] py-[72px] relative size-full">
            <div className="h-[427.5px] opacity-88 relative rounded-[6px] shrink-0 w-[570px]" data-name="Video" data-node-id="I60:709942;52:165087" data-unavailable-video="4f301885c66cbe12e6c5f52435cce171488fa24b"><span className="site-video-note">Video unavailable</span></div>
          </div>
        </div>
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709943">
        <img alt="Screenshot of Smartspanner reporting interface showing user activity and task data." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg11} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:710065">
        <img alt="Close-up of workload management interface showing completed tasks and 11.5 hours in yellow." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg12} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709940">
        <img alt="Analytics dashboard displaying completed and created tasks over a timeline." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg13} />
      </div>
    </div>
  );
}

function ProductDesignTablet() {
  return (
    <section className="bg-[#171512] content-stretch flex flex-col items-start relative shrink-0 w-full z-[3]" data-name="Product Design" data-node-id="60:709936">
      <div className="relative shrink-0 w-full" data-name="Section Header" data-node-id="60:709937">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[48px] items-center justify-center pb-[32px] pt-[104px] px-[32px] relative size-full">
            <HeaderTablet2 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[32px] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I60:709937;172:65781">
              The web and mobile application give teams one clear place to plan, prioritise, and complete work. Manage spare parts, inventory, condition-based monitoring, and work orders with real-time updates, clear dashboards, and full control across field, floor, and desk.
            </p>
            <LinksTablet1 />
          </div>
        </div>
      </div>
      <div className="relative shrink-0 w-full" data-name="Video" data-node-id="60:709938">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center px-[32px] py-[72px] relative size-full">
            <div className="h-[427.5px] opacity-88 relative rounded-[6px] shrink-0 w-[570px]" data-name="Video" data-node-id="I60:709938;52:165087" data-unavailable-video="3263ed4fa357f4f5630e06ba5f095c3ca62b170b"><span className="site-video-note">Video unavailable</span></div>
          </div>
        </div>
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709948">
        <img alt="Task list with calendar view of daily tasks." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg7} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709941">
        <img alt="Close-up of software interface displaying task details, readings, and personnel in yellow." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg8} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709946">
        <img alt="Screenshot of task management interface displaying task details, dates, and creator information." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg9} />
      </div>
      <ContainerTablet9 />
    </section>
  );
}

function HeaderTablet3() {
  return (
    <div className="content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[496px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I83:87135;67:1270184;172:65869">
      <h2 className="block leading-[27px] relative shrink-0 text-[#ffb92e] text-[17px] w-full" data-node-id="I83:87135;67:1270184;50:48282">
        Results
      </h2>
      <h3 className="block leading-[40px] relative shrink-0 text-[#ffffffe0] text-[36px] w-full" data-node-id="I83:87135;67:1270184;50:48283">
        Trusted by teams that keep operations running
      </h3>
    </div>
  );
}

function TextContainerTablet() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I83:87135;67:1270101;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[#ffffffe0] text-[25px] whitespace-nowrap" data-node-id="I83:87135;67:1270101;17:9093">
        +15%
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] min-w-full relative shrink-0 text-[#ffffffb8] text-[14px] w-[min-content]" data-node-id="I83:87135;67:1270101;17:9101">
        on-time execution
      </p>
    </div>
  );
}

function TextContainerTablet1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I83:87135;67:1270102;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[#ffffffe0] text-[25px] whitespace-nowrap" data-node-id="I83:87135;67:1270102;17:9093">
        3x
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] min-w-full relative shrink-0 text-[#ffffffb8] text-[14px] w-[min-content]" data-node-id="I83:87135;67:1270102;17:9101">
        faster data access
      </p>
    </div>
  );
}

function TextContainerTablet2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I83:87135;67:1270103;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[#ffffffe0] text-[25px] whitespace-nowrap" data-node-id="I83:87135;67:1270103;17:9093">
        +30%
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] min-w-full relative shrink-0 text-[#ffffffb8] text-[14px] w-[min-content]" data-node-id="I83:87135;67:1270103;17:9101">
        workflow completion
      </p>
    </div>
  );
}

function MetricsTablet() {
  return (
    <div className="relative shrink-0 w-full z-[4]" data-name="Metrics" data-node-id="I83:87135;67:1270100">
      <div className="flex flex-row justify-center size-full">
        <div className="content-start flex flex-wrap gap-[32px] items-start justify-center px-[32px] relative size-full">
          <div className="flex-[1_0_0] max-w-[168px] min-w-px relative" data-name="Metric" data-node-id="I83:87135;67:1270101">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[6px] items-center justify-center max-w-[inherit] py-[24px] relative size-full">
                <div className="relative shrink-0 size-[32px]" data-name="Icon" data-node-id="I83:87135;67:1270101;17:9091">
                  <div className="absolute inset-[2.34%_10.89%_4.91%_10.89%]" data-name="Union" data-node-id="I83:87135;67:1270101;17:9091;137:3521">
                    <svg className="absolute block inset-0 size-full" fill="none" height="29.6787" preserveAspectRatio="none" viewBox="0 0 25.0293 29.6787" width="25.0293">
                      <path d="M7.9873 3.85547H17.041V0H19.041V3.85547H23.0293C24.1336 3.85576 25.0293 4.75108 25.0293 5.85547V27.6787C25.0293 28.7831 24.1336 29.6784 23.0293 29.6787H2C0.895431 29.6787 0 28.7833 0 27.6787V5.85547C0 4.7509 0.895431 3.85547 2 3.85547H5.9873V0H7.9873V3.85547ZM2 27.6787H23.0293V12.418H2V27.6787ZM17.5684 15.6514L12.1982 23.0264L11.6074 23.8369L10.7988 23.2441L7.67871 20.9561L8.26953 20.1494L8.86035 19.3438L11.1709 21.0371L15.9512 14.4736L17.5684 15.6514ZM2 10.418H23.0293V5.85547H2V10.418Z" fill="#FFB92E" id="Union" />
                    </svg>
                  </div>
                </div>
                <TextContainerTablet />
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] max-w-[168px] min-w-px relative" data-name="Metric" data-node-id="I83:87135;67:1270102">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[6px] items-center justify-center max-w-[inherit] py-[24px] relative size-full">
                <div className="relative shrink-0 size-[32px]" data-name="Icon" data-node-id="I83:87135;67:1270102;17:9091">
                  <div className="absolute inset-[4.91%_12.7%]" data-name="Union" data-node-id="I83:87135;67:1270102;17:9091;137:3368">
                    <svg className="absolute block inset-0 size-full" fill="none" height="28.8594" preserveAspectRatio="none" viewBox="0 0 23.875 28.8594" width="23.875">
                      <path d="M21.875 0C22.9796 0 23.875 0.895431 23.875 2V22.502C23.875 23.1293 23.5808 23.7207 23.0801 24.0986L17.3076 28.4561C16.9606 28.718 16.5373 28.8594 16.1025 28.8594H2C0.89543 28.8594 0 27.9639 0 26.8594V2C3.22133e-07 0.895431 0.89543 0 2 0H21.875ZM2 26.8594H15.75V20.3125H21.875V2H2V26.8594ZM17.75 25.6152L21.875 22.502V22.3125H17.75V25.6152ZM11.7646 6.61523C12.4304 5.76678 13.8427 6.31317 13.7158 7.42871L13.1562 12.3398H16.8203C17.74 12.3398 18.2533 13.4009 17.6826 14.1221L11.4189 22.0371C10.7175 22.9234 9.29606 22.3023 9.46973 21.1855L10.168 16.7021H7.18555C6.31097 16.7021 5.78543 15.7306 6.26465 14.999L11.7021 6.70117L11.7646 6.61523ZM8.85059 14.7021H11.2188C11.8938 14.7021 12.4095 15.3047 12.3057 15.9717L11.9707 18.1152L14.96 14.3398H12.1484C11.4917 14.3398 10.9814 13.7678 11.0557 13.1152L11.2998 10.9629L8.85059 14.7021Z" fill="#FFB92E" id="Union" />
                    </svg>
                  </div>
                </div>
                <TextContainerTablet1 />
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] max-w-[168px] min-w-px relative" data-name="Metric" data-node-id="I83:87135;67:1270103">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[6px] items-center justify-center max-w-[inherit] py-[24px] relative size-full">
                <div className="relative shrink-0 size-[32px]" data-name="Icon" data-node-id="I83:87135;67:1270103;17:9091">
                  <div className="absolute inset-[5.66%_12.7%_4.91%_12.7%]" data-name="Union" data-node-id="I83:87135;67:1270103;17:9091;137:3452">
                    <svg className="absolute block inset-0 size-full" fill="none" height="28.6162" preserveAspectRatio="none" viewBox="0 0 23.875 28.6162" width="23.875">
                      <path d="M16.2061 0C16.8688 0 17.4062 0.537454 17.4062 1.2002V2.79297H21.875C22.9796 2.79297 23.875 3.6884 23.875 4.79297V26.6162C23.875 27.7208 22.9796 28.6162 21.875 28.6162H2C0.89543 28.6162 0 27.7208 0 26.6162V4.79297C0 3.6884 0.895431 2.79297 2 2.79297H6.46875V1.2002C6.46875 0.537452 7.00621 0 7.66895 0H16.2061ZM2 4.79297V26.6162H21.875V4.79297H17.4062V6.2998C17.4062 6.96255 16.8688 7.5 16.2061 7.5H7.66895C7.0062 7.5 6.46875 6.96255 6.46875 6.2998V4.79297H2ZM17.5625 21.0625H6.1875V19.0625H17.5625V21.0625ZM17.5625 14.3125H6.1875V12.3125H17.5625V14.3125ZM8.46875 5.5H15.4062V4.79297H15.1875V2.79297H15.4062V2H8.46875V5.5Z" fill="#FFB92E" id="Union" />
                    </svg>
                  </div>
                </div>
                <TextContainerTablet2 />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TextTablet1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center max-w-[1030px] relative shrink-0 w-full" data-name="Text" data-node-id="I83:87135;67:1270106;48:42580">
      <div aria-hidden className="h-[19px] relative shrink-0 w-[24px]" data-name="Symbol" data-node-id="I83:87135;67:1270106;48:42582">
        <svg className="absolute block inset-0 size-full" fill="none" height="19" preserveAspectRatio="none" viewBox="0 0 24 19" width="24">
          <path d="M10.874 0L5.79088 8.6C7.12064 8.73333 8.21448 9.28889 9.07239 10.2667C9.93029 11.2444 10.3592 12.4222 10.3592 13.8C10.3592 15.3111 9.86595 16.5556 8.87935 17.5333C7.89276 18.5111 6.69169 19 5.27614 19C3.7748 19 2.50938 18.5111 1.47989 17.5333C0.493298 16.5556 0 15.2444 0 13.6C0 12.1333 0.514745 10.4889 1.54424 8.66667C2.57373 6.8 4.2681 4.13333 6.62735 0.666666L7.14209 0H10.874ZM24 0L18.9169 8.6C20.2466 8.73333 21.3405 9.28889 22.1984 10.2667C23.0992 11.2444 23.5496 12.4222 23.5496 13.8C23.5496 15.3111 23.0563 16.5556 22.0697 17.5333C21.0831 18.5111 19.8606 19 18.4021 19C16.9437 19 15.6997 18.5111 14.6702 17.5333C13.6407 16.5556 13.126 15.2444 13.126 13.6C13.126 12.1333 13.6407 10.4889 14.6702 8.66667C15.7426 6.8 17.4584 4.13333 19.8177 0.666666L20.2681 0H24Z" fill="#FFB92E" id="Symbol" />
        </svg>
      </div>
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[52px] min-w-full relative shrink-0 text-[#ffffffe0] text-[48px] text-center w-[min-content]" data-node-id="I83:87135;67:1270106;48:42585">
        Built on clarity and function, our brand turns complex maintenance into confident action and control.
      </p>
    </div>
  );
}

function AuthorPictureTablet() {
  return (
    <div className="bg-[#ffb92e] overflow-clip relative rounded-[200px] shrink-0 size-[96px]" data-name="Author Picture" data-node-id="I83:87135;67:1270106;48:43384">
      <img alt="Micaela Monteiro profile picture." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAuthorPicture} />
    </div>
  );
}

function ProfileTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center justify-center relative shrink-0 w-full" data-name="Profile" data-node-id="I83:87135;67:1270106;48:42587">
      <AuthorPictureTablet />
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[32px] min-w-full relative shrink-0 text-[#ffb92e] text-[25px] text-center w-[min-content]" role="presentation" data-node-id="I83:87135;67:1270106;48:42589">
        Patrick Chester
      </p>
    </div>
  );
}

function AuthorTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-center justify-center relative shrink-0 w-full" data-name="Author" data-node-id="I83:87135;67:1270106;48:42586">
      <ProfileTablet />
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] max-w-[300px] relative shrink-0 text-[#ffffffe0] text-[14px] text-center w-full" data-node-id="I83:87135;67:1270106;48:42590">
        Founder at Smartspanner
      </p>
    </div>
  );
}

function FinalMarkerTablet() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[640px] relative shrink-0 w-full" data-name="FinalMarker" data-node-id="I83:87135;201:22803">
      <div className="bg-[#ffb92e] h-[4px] relative rounded-[1px] shrink-0 w-[24px]" data-name="Divider" data-node-id="I83:87135;201:22774" />
    </div>
  );
}

function EndTablet() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="End" data-node-id="I83:87135;231:39188">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center px-[32px] relative size-full">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[32px] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I83:87135;70:83132">
            Smartspanner shows how thoughtful branding and digital design shape real outcomes. By reducing complexity and guiding critical workflows, it supports confident decisions, smoother operations, and long-term reliability where it matters most.
          </p>
          <FinalMarkerTablet />
        </div>
      </div>
    </div>
  );
}

function DetailOutcomesTablet() {
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="Detail Outcomes" data-node-id="83:87135">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[32px] isolate items-center pb-[104px] relative size-full">
          <div className="relative shrink-0 w-full z-[5]" data-name="Section Header" data-node-id="I83:87135;67:1270184">
            <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[48px] items-center justify-center pt-[104px] px-[32px] relative size-full">
                <HeaderTablet3 />
                <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[32px] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I83:87135;67:1270184;172:65781">
                  Across industries, Smartspanner helps teams move from reactive maintenance to structured, reliable operations. By centralising workflows and simplifying compliance, teams gain clearer oversight, faster coordination, and stronger day-to-day control.
                </p>
              </div>
            </div>
          </div>
          <MetricsTablet />
          <ProjectImageMarquee rows={galleryImages} />
          <div className="relative shrink-0 w-full z-[2]" data-name="Citation" data-node-id="I83:87135;67:1270106">
            <div className="flex flex-col items-center justify-center size-full">
              <div className="content-stretch flex flex-col gap-[24px] items-center justify-center px-[32px] py-[16px] relative size-full">
                <TextTablet1 />
                <AuthorTablet />
              </div>
            </div>
          </div>
          <EndTablet />
        </div>
      </div>
    </div>
  );
}

function TitleTablet() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Title" data-node-id="I195:315313;187:99040">
      <h3 className="block leading-[27px] relative shrink-0 text-[#ff4747] text-[17px] w-full" data-node-id="I195:315313;13:7656">
        Portuguese Resuscitation Council
      </h3>
      <h4 className="block leading-[52px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[48px] w-full" data-node-id="I195:315313;13:7657">
        A life-saving mission evolved into trusted public identity
      </h4>
    </div>
  );
}

function TagsTablet1() {
  return (
    <div className="content-start flex flex-wrap gap-[4px_12px] items-start justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I195:315313;187:99098">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I195:315313;187:99099">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I195:315313;187:99099;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I195:315313;187:99100">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I195:315313;187:99100;26:121536">
              Web UX
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I195:315313;187:99101">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I195:315313;187:99101;26:121536">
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
    <div className="max-w-[624px] relative shrink-0 w-full" data-name="Header" data-node-id="I195:315313;13:7655">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[inherit] pt-[16px] px-[16px] relative size-full">
          <TitleTablet />
          <TagsTablet1 />
        </div>
      </div>
    </div>
  );
}

function ButtonMaskTablet() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full z-[2]" data-name="ButtonMask" data-node-id="I195:315313;201:19996">
      <div className="h-[40px] relative shrink-0 w-full" data-name="Button/Primary" data-node-id="I195:315313;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#ff4747] inset-0 rounded-[24px]" data-name="Background" data-node-id="I195:315313;13:7671;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[#120d0d] text-[17px] text-center whitespace-nowrap" data-node-id="I195:315313;13:7671;52:155568">
              See the impact
            </p>
            <div aria-hidden className="relative shrink-0 size-[14px]" role="presentation" data-name="Icon" data-node-id="I195:315313;13:7671;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I195:315313;13:7671;52:155569;90:39911">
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

function ImageContainerTablet() {
  return (
    <div className="h-[300px] relative shrink-0 w-full" data-name="Image Container" data-node-id="I195:315313;203:38102">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-end p-[16px] relative size-full">
          <ButtonMaskTablet />
          <div className="absolute bg-[#120d0d] inset-0 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I195:315313;60:726019">
            <img alt="CPR branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage1} />
            <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#120d0d] to-[90%]" data-name="gradient" data-node-id="I195:315313;60:726019;417:37375" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerTablet10() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip relative rounded-[32px] shrink-0 w-full z-[3]" data-name="Container" data-node-id="I195:315313;190:81801">
      <HeaderTablet4 />
      <ImageContainerTablet />
    </div>
  );
}

function CardTablet() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pt-[16px] relative shrink-0 w-full z-[1]" data-name="Card" data-node-id="I195:315313;231:27304">
      <ContainerTablet10 />
      <div className="absolute inset-0 opacity-8 rounded-[32px] z-[2]" data-name="Stroke" data-node-id="I195:315313;111:255027">
        <div aria-hidden className="absolute border-3 border-[#ff4747] border-solid inset-0 pointer-events-none rounded-[32px]" />
      </div>
      <div className="absolute bg-[#1d1616] inset-0 rounded-[32px] z-[1]" data-name="Background" data-node-id="I195:315313;111:255026" />
    </div>
  );
}

function CaseStudyCardTablet() {
  return (
    <a aria-label="Portuguese Resuscitation Council case study" className="cursor-pointer max-w-[1000px] relative rounded-[32px] shrink-0 w-full z-[1]" href="/cpr-portuguese-resuscitation-council" target="_self" data-name="Case Study Card" data-node-id="195:315313">
      <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[32px] relative size-full">
          <CardTablet />
        </div>
      </div>
    </a>
  );
}

function TabletTablet() {
  return (
    <div className="bg-[#0e0d0b] content-stretch flex flex-col isolate items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-59_589391" data-height="12161.25" data-name="Tablet" data-node-id="59:589391" data-width="720">
      <NavigationTablet />
      <DetailHeaderTablet />
      <BrandTablet />
      <WebsiteTablet />
      <ProductDesignTablet />
      <DetailOutcomesTablet />
      <CaseStudyCardTablet />
    </div>
  );
}

function NavigationLaptop() {
  return (
    <nav className="fixed left-0 top-0 z-[7]" data-name="Navigation" data-node-id="454:48849">
      <div className="content-stretch flex items-start p-[40px] relative size-full">
        <a className="backdrop-blur-[12px] bg-[#242424cc] cursor-pointer h-[48px] min-w-[48px] relative rounded-[32px] shrink-0" href="/" target="_self" data-name="Button/Secondary" data-node-id="I454:48849;51:175550">
          <div aria-hidden className="absolute border-3 border-[#242424cc] border-solid inset-0 pointer-events-none rounded-[32px]" />
          <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
            <div className="content-stretch flex gap-[12px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
              <div className="relative shrink-0 size-[16px]" data-name="Icon" data-node-id="I454:48849;51:175550;29:284185">
                <div className="absolute flex inset-[11.72%_3.46%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I454:48849;51:175550;29:284185;2039:17497">
                  <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="relative size-full" data-name="Union">
                      <svg className="absolute block inset-0 size-full" fill="none" height="12.25" preserveAspectRatio="none" viewBox="0 0 14.8916 12.25" width="14.8916">
                        <path d="M3.5 7.29492C4.05226 7.29492 4.49996 7.74267 4.5 8.29492V11.25C4.5 11.8023 4.05228 12.25 3.5 12.25H1C0.447715 12.25 -4.38479e-08 11.8023 0 11.25V8.29492C3.67058e-05 7.74267 0.447738 7.29492 1 7.29492H3.5ZM13.8916 7.29492C14.4436 7.29519 14.8916 7.74283 14.8916 8.29492V11.25C14.8916 11.8023 14.4429 12.25 13.8906 12.25H7.19141C6.63912 12.25 6.19141 11.8023 6.19141 11.25V8.29492C6.19144 7.74267 6.63914 7.29492 7.19141 7.29492H13.8916ZM7.7002 0C8.25235 0.000155085 8.70019 0.447813 8.7002 1V3.95508C8.7002 4.50727 8.25235 4.95492 7.7002 4.95508H1C0.447715 4.95508 0 4.50736 0 3.95508V1C3.46142e-06 0.447718 0.447717 0 1 0H7.7002ZM13.8906 0C14.4429 0 14.8906 0.447718 14.8906 1V3.95508C14.8906 4.50736 14.4429 4.95508 13.8906 4.95508H11.3906C10.8385 4.95486 10.3906 4.50723 10.3906 3.95508V1C10.3906 0.44785 10.8385 0.000214349 11.3906 0H13.8906Z" fill="white" fillOpacity="0.88" id="Union" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px] text-center" data-node-id="I454:48849;51:175550;4:255">
                Home
              </p>
            </div>
          </div>
        </a>
      </div>
    </nav>
  );
}

function BackgroundImageLaptop() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-center" data-name="Background Image" data-node-id="I59:589370;429:19880">
      <div className="bg-[#0e0d0b] h-[389px] opacity-28 overflow-clip relative shrink-0 w-full" data-name="Hero Image" data-node-id="I59:589370;59:592321">
        <img alt="Smartspanner branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage} />
        <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#0e0d0b] to-[90%]" data-name="gradient" data-node-id="I59:589370;59:592321;417:37361" />
      </div>
    </div>
  );
}

function TextLaptop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-center relative shrink-0 text-center w-full" data-name="Text" data-node-id="I59:589370;49:15034">
      <h2 className="block leading-[31px] relative shrink-0 text-[#ffb92e] text-[23px] w-full" data-node-id="I59:589370;24:82920">
        Smartspanner
      </h2>
      <h1 className="block leading-[72px] max-w-[860px] relative shrink-0 text-[#ffffffe0] text-[68px] w-full" data-node-id="I59:589370;24:82919">
        Proactive maintenance tools designed for global operations
      </h1>
    </div>
  );
}

function TagsLaptop() {
  return (
    <div className="content-center flex flex-wrap gap-[4px_16px] items-center justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I59:589370;26:121583">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:589370;65:865417">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I59:589370;65:865417;26:121536">
              Design System
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:589370;65:865469">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I59:589370;65:865469;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:589370;65:865520">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I59:589370;65:865520;26:121536">
              SaaS
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadlinesLaptop() {
  return (
    <main className="relative shrink-0 w-full" tabIndex={-1} data-name="Headlines" data-node-id="I59:589370;24:82739">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-center px-[40px] relative size-full">
          <TextLaptop />
          <TagsLaptop />
        </div>
      </div>
    </main>
  );
}

function TopLaptop() {
  return (
    <div className="content-stretch flex flex-col gap-[104px] items-center pb-[112px] pt-[224px] relative shrink-0 w-full z-[2]" data-name="Top" data-node-id="I59:589370;58:565118">
      <BackgroundImageLaptop />
      <HeadlinesLaptop />
    </div>
  );
}

function NumberLaptop() {
  return (
    <div className="bg-[#ffb92e] content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[32px]" data-name="Number" data-node-id="I59:589370;67:1284753;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#0e0d0b] text-[16px] whitespace-nowrap" data-node-id="I59:589370;67:1284753;68:6578">
        1
      </p>
    </div>
  );
}

function ContentLaptop() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I59:589370;67:1284753;79:45637">
      <NumberLaptop />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px]" data-node-id="I59:589370;67:1284753;67:1284633">
        Establish Smartspanner as a trusted authority in maintenance
      </p>
    </div>
  );
}

function NumberLaptop1() {
  return (
    <div className="bg-[#ffb92e] content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[32px]" data-name="Number" data-node-id="I59:589370;67:1284822;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#0e0d0b] text-[16px] whitespace-nowrap" data-node-id="I59:589370;67:1284822;68:6578">
        2
      </p>
    </div>
  );
}

function ContentLaptop1() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I59:589370;67:1284822;79:45637">
      <NumberLaptop1 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px]" data-node-id="I59:589370;67:1284822;67:1284633">
        Make asset maintenance intuitive and available on the move
      </p>
    </div>
  );
}

function NumberLaptop2() {
  return (
    <div className="bg-[#ffb92e] content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[32px]" data-name="Number" data-node-id="I59:589370;67:1284870;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#0e0d0b] text-[16px] whitespace-nowrap" data-node-id="I59:589370;67:1284870;68:6578">
        3
      </p>
    </div>
  );
}

function ContentLaptop2() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I59:589370;67:1284870;79:45637">
      <NumberLaptop2 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px]" data-node-id="I59:589370;67:1284870;67:1284633">
        Create clarity and control across teams and workflows
      </p>
    </div>
  );
}

function ListLaptop() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[720px] relative shrink-0 w-full" data-name="List" data-node-id="I59:589370;68:43725">
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I59:589370;67:1284753">
        <div className="flex flex-col justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[24px] items-start justify-center max-w-[inherit] pt-[24px] relative size-full">
            <ContentLaptop />
            <div className="bg-[#ffffffe0] h-[3px] opacity-8 relative shrink-0 w-full" data-name="Border" data-node-id="I59:589370;67:1284753;79:45843" />
          </div>
        </div>
      </div>
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I59:589370;67:1284822">
        <div className="flex flex-col justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[24px] items-start justify-center max-w-[inherit] pt-[24px] relative size-full">
            <ContentLaptop1 />
            <div className="bg-[#ffffffe0] h-[3px] opacity-8 relative shrink-0 w-full" data-name="Border" data-node-id="I59:589370;67:1284822;79:45843" />
          </div>
        </div>
      </div>
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I59:589370;67:1284870">
        <div className="flex flex-col justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[24px] items-start justify-center max-w-[inherit] pt-[24px] relative size-full">
            <ContentLaptop2 />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerLaptop() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center px-[40px] relative shrink-0 w-[1568px] z-[1]" data-name="Container" data-node-id="I59:589370;68:6790">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[33px] max-w-[720px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I59:589370;51:86342">{`Most industrial operations run on reactive maintenance, and Smartspanner is built to end that. This SaaS platform helps businesses stay ahead by bringing control and confidence to asset management across manufacturing, facilities, energy, and distribution. Designing for that scale without losing usability wasn't simple.`}</p>
      <ListLaptop />
    </div>
  );
}

function DetailHeaderLaptop() {
  return (
    <div className="relative shrink-0 w-full z-[6]" data-name="Detail Header" data-node-id="59:589370">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-center pb-[144px] relative size-full">
          <TopLaptop />
          <ContainerLaptop />
        </div>
      </div>
    </div>
  );
}

function HeaderLaptop() {
  return (
    <div className="content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[608px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I59:589372;172:65869">
      <h2 className="block leading-[26px] relative shrink-0 text-[#ffb92e] text-[18px] w-full" data-node-id="I59:589372;50:48282">
        Identity
      </h2>
      <h3 className="block leading-[50px] relative shrink-0 text-[#ffffffe0] text-[45px] w-full" data-node-id="I59:589372;50:48283">
        Driven by safety and urgency at work
      </h3>
    </div>
  );
}

function ContainerLaptop1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I80:63093;80:63008">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[51px] relative shrink-0 text-[#ffffffe0] text-[33px] w-full" data-node-id="I80:63093;80:63009">
        Bright
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] max-w-[220px] relative shrink-0 text-[#ffffffb8] text-[16px] w-full" data-node-id="I80:63093;80:63010">
        Sharp and clear
      </p>
    </div>
  );
}

function ItemLaptop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-center max-w-[292px] min-w-px relative" data-name="Item" data-node-id="I80:63093;80:63006">
      <div className="relative shrink-0 size-[184px]" data-name="Img" data-node-id="I80:63093;80:63007">
        <div className="absolute inset-[3.42%_14.64%_5.65%_14.79%]" data-name="Icon" data-node-id="I80:63093;80:63007;82:83939">
          <div className="absolute inset-[-2.09%_-2.7%]">
            <svg className="block size-full" fill="none" height="174.302" preserveAspectRatio="none" viewBox="0 0 136.844 174.302" width="136.844">
              <path d="M85.9142 170.802H50.6425M91.2782 148.653H45.2784M85.9142 76.246H50.6425M68.2097 124.461V76.246M68.422 3.5C32.5692 3.5 3.5 32.5995 3.5 68.4899C3.5 92.4698 16.6699 113.187 35.961 124.461H100.883C120.227 113.187 133.344 92.4698 133.344 68.4899C133.344 32.5995 104.275 3.5 68.422 3.5Z" id="Icon" stroke="#FFB92E" strokeWidth="7" />
            </svg>
          </div>
        </div>
      </div>
      <ContainerLaptop1 />
    </div>
  );
}

function AddContainerLaptop() {
  return (
    <div className="h-[104px] relative shrink-0 w-[32px]" data-name="Add Container" data-node-id="I80:63093;101:91023">
      <svg className="absolute block inset-0 size-full" fill="none" height="104" preserveAspectRatio="none" viewBox="0 0 32 104" width="32">
        <g id="Add Container">
          <path d="M12.6866 104V91.3274H0V84.6372H12.6866V72H19.3843V84.6372H32V91.3274H19.3843V104H12.6866Z" fill="white" fillOpacity="0.88" id="+" opacity="0.24" />
        </g>
      </svg>
    </div>
  );
}

function ContainerLaptop2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I80:63093;80:63015">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[51px] relative shrink-0 text-[#ffffffe0] text-[33px] w-full" data-node-id="I80:63093;80:63016">
        Alert
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] max-w-[220px] relative shrink-0 text-[#ffffffb8] text-[16px] w-full" data-node-id="I80:63093;80:63017">
        Vigilant and critical
      </p>
    </div>
  );
}

function ItemLaptop1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-center max-w-[292px] min-w-px relative" data-name="Item" data-node-id="I80:63093;80:63013">
      <div className="relative shrink-0 size-[184px]" data-name="Img" data-node-id="I80:63093;80:63014">
        <div className="absolute inset-[7.03%_1.54%_9.8%_2.43%]" data-name="Icon" data-node-id="I80:63093;80:63014;82:83944">
          <div className="absolute inset-[-4.57%_-3.43%_-2.29%_-3.43%]">
            <svg className="block size-full" fill="none" height="163.537" preserveAspectRatio="none" viewBox="0 0 188.836 163.537" width="188.836">
              <path d="M93.5301 103.964V62.7783M93.5301 133.252V120.739M94.4182 7L182.774 160.037H6.06218L94.4182 7Z" id="Icon" stroke="#FFB92E" strokeWidth="7" />
            </svg>
          </div>
        </div>
      </div>
      <ContainerLaptop2 />
    </div>
  );
}

function AddContainerLaptop1() {
  return (
    <div className="h-[104px] relative shrink-0 w-[32px]" data-name="Add Container" data-node-id="I80:63093;101:91117">
      <svg className="absolute block inset-0 size-full" fill="none" height="104" preserveAspectRatio="none" viewBox="0 0 32 104" width="32">
        <g id="Add Container">
          <path d="M12.6866 104V91.3274H0V84.6372H12.6866V72H19.3843V84.6372H32V91.3274H19.3843V104H12.6866Z" fill="white" fillOpacity="0.88" id="+" opacity="0.24" />
        </g>
      </svg>
    </div>
  );
}

function ContainerLaptop3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I80:63093;80:63022">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[51px] relative shrink-0 text-[#ffffffe0] text-[33px] w-full" data-node-id="I80:63093;80:63023">
        Technical
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] max-w-[220px] relative shrink-0 text-[#ffffffb8] text-[16px] w-full" data-node-id="I80:63093;80:63024">
        Mechanical and industrial
      </p>
    </div>
  );
}

function ItemLaptop2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-center max-w-[292px] min-w-px relative" data-name="Item" data-node-id="I80:63093;80:63020">
      <div className="relative shrink-0 size-[184px]" data-name="Img" data-node-id="I80:63093;80:63021">
        <div className="absolute inset-[6.62%_28.65%_6.62%_28.53%]" data-name="Icon" data-node-id="I80:63093;80:63021;82:83949">
          <div className="absolute inset-[-3.24%_-4.44%_-2.74%_-4.44%]">
            <svg className="block size-full" fill="none" height="169.179" preserveAspectRatio="none" viewBox="0 0 85.7977 169.179" width="85.7977">
              <path d="M60.1244 77.1794V151.946L42.9007 164.811L25.677 151.946V77.1794M3.5 41.7688C3.5 25.1709 13.7635 10.9702 28.2902 5.16712V40.4462L42.9015 51.1763L57.5129 40.4462V5.16929C72.0367 10.9738 82.2977 25.173 82.2977 41.7688C82.2977 63.5282 64.6582 81.1676 42.8988 81.1676C21.1395 81.1676 3.5 63.5282 3.5 41.7688Z" id="Icon" stroke="#FFB92E" strokeWidth="7" />
            </svg>
          </div>
        </div>
      </div>
      <ContainerLaptop3 />
    </div>
  );
}

function ContextLaptop() {
  return (
    <div className="relative shrink-0 w-full" data-name="Context" data-node-id="79:20803">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[48px] px-[40px] relative size-full">
          <div className="relative shrink-0 w-full" data-name="Concept" data-node-id="80:63093">
            <div className="flex flex-row justify-center size-full">
              <div className="content-stretch flex items-start justify-center py-[84px] relative size-full">
                <ItemLaptop />
                <AddContainerLaptop />
                <ItemLaptop1 />
                <AddContainerLaptop1 />
                <ItemLaptop2 />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function VerticalLaptop() {
  return (
    <div className="absolute contents inset-[7.64%_40.33%_6.34%_40.41%]" data-name="Vertical" data-node-id="I109:204542;111:231383">
      <div aria-hidden className="absolute inset-[7.64%_40.33%_6.34%_59.43%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231671">
        <svg className="absolute block inset-0 size-full" fill="none" height="615.457" preserveAspectRatio="none" viewBox="0 0 3 615.457" width="3">
          <path d="M3 0V615.457H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[7.64%_59.36%_6.34%_40.41%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231672">
        <svg className="absolute block inset-0 size-full" fill="none" height="615.457" preserveAspectRatio="none" viewBox="0 0 3 615.457" width="3">
          <path d="M3 0V615.457H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[12.11%_55.78%_10.82%_43.98%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231673">
        <svg className="absolute block inset-0 size-full" fill="none" height="551.45" preserveAspectRatio="none" viewBox="0 0 3 551.45" width="3">
          <path d="M3 0V551.45H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[12.11%_52.6%_10.82%_47.16%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231674">
        <svg className="absolute block inset-0 size-full" fill="none" height="551.45" preserveAspectRatio="none" viewBox="0 0 3 551.45" width="3">
          <path d="M3 0V551.45H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[7.64%_52.98%_6.34%_46.79%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231675">
        <svg className="absolute block inset-0 size-full" fill="none" height="615.457" preserveAspectRatio="none" viewBox="0 0 3 615.457" width="3">
          <path d="M3 0V615.457H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div className="absolute flex inset-[53.42%_40.4%_33.09%_40.47%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204542;111:235054">
        <div className="flex-none h-[hypot(99.5551cqw,97.1006cqh)] rotate-[-68.85deg] w-[hypot(0.444917cqw,-2.89938cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="259.7" preserveAspectRatio="none" viewBox="0 0 3 259.7" width="3">
              <path d="M3 0V259.7H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[48.35%_40.4%_38.17%_40.47%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204542;111:235081">
        <div className="flex-none h-[hypot(99.5551cqw,97.1006cqh)] rotate-[-68.85deg] w-[hypot(0.444917cqw,-2.89938cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="259.7" preserveAspectRatio="none" viewBox="0 0 3 259.7" width="3">
              <path d="M3 0V259.7H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[41.68%_40.4%_44.83%_40.47%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204542;111:235165">
        <div className="flex-none h-[hypot(99.5551cqw,97.1006cqh)] rotate-[-68.85deg] w-[hypot(0.444917cqw,-2.89938cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="259.7" preserveAspectRatio="none" viewBox="0 0 3 259.7" width="3">
              <path d="M3 0V259.7H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[35.01%_40.4%_51.5%_40.47%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204542;111:235170">
        <div className="flex-none h-[hypot(99.5551cqw,97.1006cqh)] rotate-[-68.85deg] w-[hypot(0.444917cqw,-2.89938cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="259.7" preserveAspectRatio="none" viewBox="0 0 3 259.7" width="3">
              <path d="M3 0V259.7H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[58.33%_40.39%_28.18%_40.49%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204542;111:235060">
        <div className="flex-none h-[hypot(99.5551cqw,97.1006cqh)] rotate-[-68.85deg] w-[hypot(0.444917cqw,-2.89938cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="259.7" preserveAspectRatio="none" viewBox="0 0 3 259.7" width="3">
              <path d="M3 0V259.7H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[63.23%_40.39%_23.28%_40.49%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204542;111:235066">
        <div className="flex-none h-[hypot(99.5551cqw,97.1006cqh)] rotate-[-68.85deg] w-[hypot(0.444917cqw,-2.89938cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="259.7" preserveAspectRatio="none" viewBox="0 0 3 259.7" width="3">
              <path d="M3 0V259.7H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[69.79%_40.39%_16.72%_40.49%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204542;111:235071">
        <div className="flex-none h-[hypot(99.5551cqw,97.1006cqh)] rotate-[-68.85deg] w-[hypot(0.444917cqw,-2.89938cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="259.7" preserveAspectRatio="none" viewBox="0 0 3 259.7" width="3">
              <path d="M3 0V259.7H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[74.6%_40.39%_11.91%_40.49%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204542;111:235076">
        <div className="flex-none h-[hypot(99.5551cqw,97.1006cqh)] rotate-[-68.85deg] w-[hypot(0.444917cqw,-2.89938cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="259.7" preserveAspectRatio="none" viewBox="0 0 3 259.7" width="3">
              <path d="M3 0V259.7H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute inset-[7.64%_49.78%_6.34%_49.98%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231676">
        <svg className="absolute block inset-0 size-full" fill="none" height="615.457" preserveAspectRatio="none" viewBox="0 0 3 615.457" width="3">
          <path d="M3 0V615.457H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[12.11%_47.04%_10.82%_52.73%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231677">
        <svg className="absolute block inset-0 size-full" fill="none" height="551.45" preserveAspectRatio="none" viewBox="0 0 3 551.45" width="3">
          <path d="M3 0V551.45H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[7.64%_46.66%_6.34%_53.1%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231678">
        <svg className="absolute block inset-0 size-full" fill="none" height="615.457" preserveAspectRatio="none" viewBox="0 0 3 615.457" width="3">
          <path d="M3 0V615.457H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[12.11%_43.88%_10.82%_55.89%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231679">
        <svg className="absolute block inset-0 size-full" fill="none" height="551.45" preserveAspectRatio="none" viewBox="0 0 3 551.45" width="3">
          <path d="M3 0V551.45H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
    </div>
  );
}

function GridExpandedLaptop() {
  return (
    <div className="absolute contents inset-[7.64%_0_6.34%_0]" data-name="Grid Expanded" data-node-id="I109:204542;111:231356">
      <div aria-hidden className="absolute inset-[77.4%_0_22.19%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231541">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1272 3" width="1272">
          <path d="M1272 0V3H0V0H1272Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[76.32%_0_23.26%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231542">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1272 3" width="1272">
          <path d="M1272 0V3H0V0H1272Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[20.81%_0_78.77%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231543">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1272 3" width="1272">
          <path d="M1272 0V3H0V0H1272Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[27.28%_0_72.3%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231544">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1272 3" width="1272">
          <path d="M1272 0V3H0V0H1272Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[30.23%_0_69.35%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231545">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1272 3" width="1272">
          <path d="M1272 0V3H0V0H1272Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[41.63%_0_57.95%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231546">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1272 3" width="1272">
          <path d="M1272 0V3H0V0H1272Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[26.08%_0_73.51%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231547">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1272 3" width="1272">
          <path d="M1272 0V3H0V0H1272Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[19.6%_0_79.98%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231548">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1272 3" width="1272">
          <path d="M1272 0V3H0V0H1272Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[81.5%_0_18.08%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231549">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1272 3" width="1272">
          <path d="M1272 0V3H0V0H1272Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[55.9%_0_43.68%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231550">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1272 3" width="1272">
          <path d="M1272 0V3H0V0H1272Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[57.02%_0_42.56%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231551">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1272 3" width="1272">
          <path d="M1272 0V3H0V0H1272Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[59.15%_0_40.43%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231552">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1272 3" width="1272">
          <path d="M1272 0V3H0V0H1272Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[48.72%_0_50.86%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231553">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1272 3" width="1272">
          <path d="M1272 0V3H0V0H1272Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[46.58%_0_53%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231554">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1272 3" width="1272">
          <path d="M1272 0V3H0V0H1272Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[53.28%_0_46.3%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204542;111:231555">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1272 3" width="1272">
          <path d="M1272 0V3H0V0H1272Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <VerticalLaptop />
    </div>
  );
}

function RightLaptop() {
  return (
    <div className="absolute bottom-0 contents left-1/2 right-0 top-0" data-name="Right" data-node-id="I109:204542;111:289695">
      <div aria-hidden className="absolute inset-[19.72%_40.47%_18.33%_40.49%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[121.027px_-141.131px] mask-size-[636px_715.5px]" role="presentation" style={{ maskImage: `url("${imgFill2}")` }} data-name="Fill" data-node-id="I109:204542;109:204362">
        <svg className="absolute block inset-0 size-full" fill="none" height="443.204" preserveAspectRatio="none" viewBox="0 0 242.238 443.204" width="242.238">
          <path d="M80.8096 343.814V390.88L121.349 406.466L161.466 390.727V374.603L196.861 388.077V413.529L121.771 443.204L45.376 413.529V330.302L80.8096 343.814ZM196.861 318.133V353.643L45.376 295.981V259.665L196.861 318.133ZM242.238 45.9902V208.031L196.861 225.806V283.044L156.553 267.766V193.29L196.823 177.128V76.5098L156.553 60.6934V145.803L121.35 158.24L85.8008 144.996V59.8867L45.4531 76.5098V177.128L85.8008 192.062V240.662L0 207.571V45.9902L121.35 0L242.238 45.9902Z" fill="#FFB92E" id="Fill" />
        </svg>
      </div>
    </div>
  );
}

function ContainerLaptop4() {
  return (
    <div className="bg-[#0e0d0b] content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container" data-node-id="83:86818">
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="59:589376">
        <img alt="Smartspanner branding with yellow logo, black cards, and tools on a dark background." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg1} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="59:589379">
        <img alt="Smartspanner logo in white and orange on black, with a wrench graphic and precision lines." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg2} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="83:86807">
        <img alt="Grid of icons representing tools, tasks, metrics, including gears and clocks." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg3} />
      </div>
    </div>
  );
}

function BrandLaptop() {
  return (
    <section className="bg-[#171512] content-stretch flex flex-col items-center justify-center relative shrink-0 w-full z-[5]" data-name="Brand" data-node-id="59:589371">
      <div className="relative shrink-0 w-full" data-name="Section Header" data-node-id="59:589372">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[56px] items-center justify-center pb-[48px] pt-[144px] px-[40px] relative size-full">
            <HeaderLaptop />
            <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[33px] max-w-[720px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I59:589372;172:65781">
              Built around a screwdriver-shaped symbol inside a geometric light bulb, the identity communicates vision and vigilance. The yellow and black palette reinforces safety awareness and urgency, while sharp angles create a strong, masculine, and industrial look.
            </p>
          </div>
        </div>
      </div>
      <ContextLaptop />
      <div aria-label="Smartspanner symbol against a backdrop of intersecting grid lines." className="aspect-[1680/945] bg-[#171512] min-h-[715.5px] min-w-[1272px] overflow-clip relative shrink-0 w-full" role="img" data-name="Smartspanner/BrandGrid" data-node-id="109:204542">
        <GridExpandedLaptop />
        <div aria-hidden className="absolute inset-[19.71%_40.48%_18.35%_40.48%]" role="presentation" data-name="Stroke" data-node-id="I109:204542;109:204361">
          <svg className="absolute block inset-0 size-full" fill="none" height="443.166" preserveAspectRatio="none" viewBox="0 0 242.238 443.166" width="242.238">
            <path d="M45.376 330.34L80.8096 343.854V390.88L121.35 406.466L161.505 390.727V374.604L196.861 388.078V413.491L121.771 443.166L45.376 413.491V330.34ZM49.1768 410.958L121.733 439.136L192.984 410.958V390.765L165.306 380.208V393.376L162.887 394.335L122.731 410.075L121.35 410.612L119.968 410.075L79.4277 394.488L76.9707 393.529V346.502L49.1768 335.945V410.958ZM196.861 318.133V353.644L45.376 295.982V259.704L196.861 318.133ZM49.2148 293.333L193.022 348.076V320.743L49.2148 265.271V293.333ZM242.238 45.9902V208.032L196.862 225.807V283.045L156.553 267.766V193.329L196.862 177.129V76.5098L156.553 60.6934V145.841L121.35 158.279L85.8008 145.035V59.8877L45.4531 76.5098V177.129L85.8008 192.062V240.663L0 207.571V45.9902L121.35 0L242.238 45.9902ZM3.7627 48.6777V204.961L81.8848 235.097V194.788L44.0713 180.775L41.5762 179.854V74.0146L43.9561 73.0166L84.3037 56.3945L89.6016 54.2061V142.425L121.35 154.248L152.676 143.192V55.127L157.935 57.2002L198.244 73.0166L200.662 73.9766V179.777L198.244 180.737L160.354 195.978V265.193L192.984 277.555V223.234L195.441 222.274L238.399 205.422V48.6396L121.272 4.14648L3.7627 48.6777Z" fill="#FFB92E" id="Stroke" />
          </svg>
        </div>
        <RightLaptop />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="59:589375">
        <img alt="Business cards with yellow and black designs, featuring Patrick, Ed Chester, and Smart Spanner." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg} />
      </div>
      <ContainerLaptop4 />
    </section>
  );
}

function HeaderLaptop1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[608px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I59:589388;172:65869">
      <h2 className="block leading-[26px] relative shrink-0 text-[#ffb92e] text-[18px] w-full" data-node-id="I59:589388;50:48282">
        Website
      </h2>
      <h3 className="block leading-[50px] relative shrink-0 text-[#ffffffe0] text-[45px] w-full" data-node-id="I59:589388;50:48283">
        A gateway to product understanding
      </h3>
    </div>
  );
}

function ContainerLaptop6() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container" data-node-id="I59:589388;172:66103;65:878196">
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#ffffffe0] text-[18px] text-center whitespace-nowrap" data-node-id="I59:589388;172:66103;65:875331">
        Waterdog
      </p>
      <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I59:589388;172:66103;65:875334">
        <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I59:589388;172:66103;65:875334;90:39911">
          <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
            <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="white" fillOpacity="0.88" id="Union" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ContainerLaptop5() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0" data-name="Container" data-node-id="I59:589388;172:66103;65:972405">
      <ContainerLaptop6 />
      <div className="bg-[#ffffffe0] h-[3px] opacity-0 relative shrink-0 w-px" data-name="Line" data-node-id="I59:589388;172:66103;65:968120" />
    </div>
  );
}

function LinksLaptop() {
  return (
    <div className="content-start flex flex-wrap gap-[48px] items-start max-w-[720px] relative shrink-0 w-full" data-name="Links" data-node-id="I59:589388;172:66102">
      <a className="cursor-pointer min-h-[48px] min-w-[150px] relative shrink-0" href="https://waterdog.mobi" target="_blank" rel="noopener noreferrer" data-name="Button/Tertiary" data-node-id="I59:589388;172:66103">
        <div className="flex flex-col justify-center min-h-[inherit] min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[2px] items-start justify-center min-h-[inherit] min-w-[inherit] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-80 relative shrink-0 text-[#ffffffe0] text-[16px] text-center whitespace-nowrap" data-node-id="I59:589388;172:66103;65:875330">
              Website Engineering
            </p>
            <ContainerLaptop5 />
          </div>
        </div>
      </a>
    </div>
  );
}

function WebsiteLaptop() {
  return (
    <section className="bg-[#171512] content-stretch flex flex-col items-start relative shrink-0 w-full z-[4]" data-name="Website" data-node-id="60:706688">
      <div className="relative shrink-0 w-full" data-name="Section Header" data-node-id="59:589388">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[56px] items-center justify-center pb-[48px] pt-[144px] px-[40px] relative size-full">
            <HeaderLaptop1 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[33px] max-w-[720px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I59:589388;172:65781">
              The website is the central hub of the brand’s digital presence. Users can explore pricing, understand key features, follow the product workflow, and subscribe to a trial, empowering informed and meaningful decisions.
            </p>
            <LinksLaptop />
          </div>
        </div>
      </div>
      <div className="relative shrink-0 w-full" data-name="Video" data-node-id="59:589373">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center px-[40px] py-[96px] relative size-full">
            <div className="h-[540px] opacity-88 relative rounded-[12px] shrink-0 w-[720px]" data-name="Video" data-node-id="I59:589373;52:165087" data-unavailable-video="df644304faebd220b61843f8952ab9331384bfbc"><span className="site-video-note">Video unavailable</span></div>
          </div>
        </div>
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="59:589380">
        <img alt="Smartspanner website screenshot highlighting preventative maintenance control and free trial." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg4} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709546">
        <img alt="Subscription plans comparison: Light, Medium, Large with pricing and limits." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg5} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709918">
        <img alt="Diagram illustrating how Smartspanner organizes work orders, tasks, and maintenance." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg6} />
      </div>
    </section>
  );
}

function HeaderLaptop2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[608px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I60:709922;172:65869">
      <h2 className="block leading-[26px] relative shrink-0 text-[#ffb92e] text-[18px] w-full" data-node-id="I60:709922;50:48282">
        Product
      </h2>
      <h3 className="block leading-[50px] relative shrink-0 text-[#ffffffe0] text-[45px] w-full" data-node-id="I60:709922;50:48283">
        Turning operational data into action
      </h3>
    </div>
  );
}

function ContainerLaptop8() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container" data-node-id="I60:709922;172:66103;65:878196">
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#ffffffe0] text-[18px] text-center whitespace-nowrap" data-node-id="I60:709922;172:66103;65:875331">
        Waterdog
      </p>
      <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I60:709922;172:66103;65:875334">
        <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I60:709922;172:66103;65:875334;90:39911">
          <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
            <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="white" fillOpacity="0.88" id="Union" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ContainerLaptop7() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0" data-name="Container" data-node-id="I60:709922;172:66103;65:972405">
      <ContainerLaptop8 />
      <div className="bg-[#ffffffe0] h-[3px] opacity-0 relative shrink-0 w-px" data-name="Line" data-node-id="I60:709922;172:66103;65:968120" />
    </div>
  );
}

function LinksLaptop1() {
  return (
    <div className="content-start flex flex-wrap gap-[48px] items-start max-w-[720px] relative shrink-0 w-full" data-name="Links" data-node-id="I60:709922;172:66102">
      <a className="cursor-pointer min-h-[48px] min-w-[150px] relative shrink-0" href="https://waterdog.mobi" target="_blank" rel="noopener noreferrer" data-name="Button/Tertiary" data-node-id="I60:709922;172:66103">
        <div className="flex flex-col justify-center min-h-[inherit] min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[2px] items-start justify-center min-h-[inherit] min-w-[inherit] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-80 relative shrink-0 text-[#ffffffe0] text-[16px] text-center whitespace-nowrap" data-node-id="I60:709922;172:66103;65:875330">
              Product Engineering
            </p>
            <ContainerLaptop7 />
          </div>
        </div>
      </a>
    </div>
  );
}

function ImgLaptop() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start left-[calc(50%-0.5px)] opacity-88 top-[calc(50%-0.71px)]" data-name="Img" data-node-id="I60:709927;52:173446">
      <div className="blur-[0px] h-[558.42px] opacity-92 relative shrink-0 w-[992.75px]" data-name="Img" data-node-id="I60:709927;52:172372">
        <img alt="Mobile screen with apps on Benfica news, stock updates, and WhatsApp tech tips." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg10} />
      </div>
    </div>
  );
}

function VideoLaptop() {
  return (
    <div className="bg-[#0e0d0b] content-stretch flex items-center relative rounded-[8px] shrink-0" data-name="Video" data-node-id="I60:709927;57:536647">
      <div className="h-[448.81px] opacity-88 relative rounded-[6px] shrink-0 w-[252.66px]" data-name="Video" data-node-id="I60:709927;52:172352" data-unavailable-video="ed66e1bbc4308ecb0e02935301d0d932e261f5cd"><span className="site-video-note">Video unavailable</span></div>
    </div>
  );
}

function ContainerLaptop9() {
  return (
    <div className="bg-[#171512] content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container" data-node-id="98:88714">
      <div className="relative shrink-0 w-full" data-name="Video" data-node-id="60:709927">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center px-[40px] py-[96px] relative size-full">
            <ImgLaptop />
            <VideoLaptop />
          </div>
        </div>
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709928">
        <img alt="Screenshot of Smartspanner reporting interface showing user activity and task data." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg11} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:710066">
        <img alt="Close-up of workload management interface showing completed tasks and 11.5 hours in yellow." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg12} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709925">
        <img alt="Analytics dashboard displaying completed and created tasks over a timeline." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg13} />
      </div>
    </div>
  );
}

function ProductDesignLaptop() {
  return (
    <section className="bg-[#171512] content-stretch flex flex-col items-start relative shrink-0 w-full z-[3]" data-name="Product Design" data-node-id="60:709921">
      <div className="relative shrink-0 w-full" data-name="Section Header" data-node-id="60:709922">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[56px] items-center justify-center pb-[48px] pt-[144px] px-[40px] relative size-full">
            <HeaderLaptop2 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[33px] max-w-[720px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I60:709922;172:65781">
              The web and mobile application give teams one clear place to plan, prioritise, and complete work. Manage spare parts, inventory, condition-based monitoring, and work orders with real-time updates, clear dashboards, and full control across field, floor, and desk.
            </p>
            <LinksLaptop1 />
          </div>
        </div>
      </div>
      <div className="relative shrink-0 w-full" data-name="Video" data-node-id="60:709923">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center px-[40px] py-[96px] relative size-full">
            <div className="h-[540px] opacity-88 relative rounded-[12px] shrink-0 w-[720px]" data-name="Video" data-node-id="I60:709923;52:165087" data-unavailable-video="3263ed4fa357f4f5630e06ba5f095c3ca62b170b"><span className="site-video-note">Video unavailable</span></div>
          </div>
        </div>
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709933">
        <img alt="Task list with calendar view of daily tasks." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg7} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709926">
        <img alt="Close-up of software interface displaying task details, readings, and personnel in yellow." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg8} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709931">
        <img alt="Screenshot of task management interface displaying task details, dates, and creator information." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg9} />
      </div>
      <ContainerLaptop9 />
    </section>
  );
}

function HeaderLaptop3() {
  return (
    <div className="content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[608px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I83:87134;67:1270184;172:65869">
      <h2 className="block leading-[26px] relative shrink-0 text-[#ffb92e] text-[18px] w-full" data-node-id="I83:87134;67:1270184;50:48282">
        Results
      </h2>
      <h3 className="block leading-[50px] relative shrink-0 text-[#ffffffe0] text-[45px] w-full" data-node-id="I83:87134;67:1270184;50:48283">
        Trusted by teams that keep operations running
      </h3>
    </div>
  );
}

function TextContainerLaptop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I83:87134;67:1270101;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[51px] mb-[-6px] relative shrink-0 text-[#ffffffe0] text-[33px] whitespace-nowrap" data-node-id="I83:87134;67:1270101;17:9093">
        +15%
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] min-w-full relative shrink-0 text-[#ffffffb8] text-[16px] w-[min-content]" data-node-id="I83:87134;67:1270101;17:9101">
        on-time execution
      </p>
    </div>
  );
}

function TextContainerLaptop1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I83:87134;67:1270102;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[51px] mb-[-6px] relative shrink-0 text-[#ffffffe0] text-[33px] whitespace-nowrap" data-node-id="I83:87134;67:1270102;17:9093">
        3x
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] min-w-full relative shrink-0 text-[#ffffffb8] text-[16px] w-[min-content]" data-node-id="I83:87134;67:1270102;17:9101">
        faster data access
      </p>
    </div>
  );
}

function TextContainerLaptop2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I83:87134;67:1270103;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[51px] mb-[-6px] relative shrink-0 text-[#ffffffe0] text-[33px] whitespace-nowrap" data-node-id="I83:87134;67:1270103;17:9093">
        +30%
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] min-w-full relative shrink-0 text-[#ffffffb8] text-[16px] w-[min-content]" data-node-id="I83:87134;67:1270103;17:9101">
        workflow completion
      </p>
    </div>
  );
}

function MetricsLaptop() {
  return (
    <div className="relative shrink-0 w-full z-[4]" data-name="Metrics" data-node-id="I83:87134;67:1270100">
      <div className="flex flex-row justify-center size-full">
        <div className="content-start flex flex-wrap gap-[32px] items-start justify-center px-[40px] relative size-full">
          <div className="flex-[1_0_0] max-w-[200px] min-w-px relative" data-name="Metric" data-node-id="I83:87134;67:1270101">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[4px] items-center justify-center max-w-[inherit] py-[8px] relative size-full">
                <div className="relative shrink-0 size-[32px]" data-name="Icon" data-node-id="I83:87134;67:1270101;17:9091">
                  <div className="absolute inset-[2.34%_10.11%_4.13%_10.11%]" data-name="Union" data-node-id="I83:87134;67:1270101;17:9091;137:3521">
                    <svg className="absolute block inset-0 size-full" fill="none" height="29.9287" preserveAspectRatio="none" viewBox="0 0 25.5293 29.9287" width="25.5293">
                      <path d="M8.4873 3.60547H17.041V0H19.541V3.60547H23.2793C24.5217 3.60576 25.5293 4.61301 25.5293 5.85547V27.6787C25.5293 28.9212 24.5217 29.9284 23.2793 29.9287H2.25C1.00736 29.9287 0 28.9214 0 27.6787V5.85547C0 4.61283 1.00736 3.60547 2.25 3.60547H5.9873V0H8.4873V3.60547ZM2.5 27.4287H23.0293V12.668H2.5V27.4287ZM17.0098 15.0625L18.0195 15.7979L12.6504 23.1729L11.9121 24.1875L10.9014 23.4453L7.78027 21.1582L8.51953 20.1494L9.25879 19.1416L11.3672 20.6875L15.999 14.3271L17.0098 15.0625ZM2.5 10.168H23.0293V6.10547H2.5V10.168Z" fill="#FFB92E" id="Union" />
                    </svg>
                  </div>
                </div>
                <TextContainerLaptop />
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] max-w-[200px] min-w-px relative" data-name="Metric" data-node-id="I83:87134;67:1270102">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[4px] items-center justify-center max-w-[inherit] py-[8px] relative size-full">
                <div className="relative shrink-0 size-[32px]" data-name="Icon" data-node-id="I83:87134;67:1270102;17:9091">
                  <div className="absolute inset-[4.13%_11.91%]" data-name="Union" data-node-id="I83:87134;67:1270102;17:9091;137:3368">
                    <svg className="absolute block inset-0 size-full" fill="none" height="29.3594" preserveAspectRatio="none" viewBox="0 0 24.375 29.3594" width="24.375">
                      <path d="M22.125 0C23.3676 0 24.375 1.00736 24.375 2.25V22.752C24.375 23.4577 24.0438 24.1227 23.4805 24.5479L17.708 28.9053C17.3176 29.2 16.8417 29.3594 16.3525 29.3594H2.25C1.00736 29.3594 0 28.352 0 27.1094V2.25C3.22133e-07 1.00736 1.00736 0 2.25 0H22.125ZM2.5 26.8594H15.75V20.3125H21.875V2.5H2.5V26.8594ZM18.25 25.3633L21.6289 22.8125H18.25V25.3633ZM11.7432 6.81445C12.5227 5.62496 14.3747 6.29392 14.2139 7.70703L13.6865 12.3398H17.0703C18.199 12.3398 18.8293 13.6423 18.1289 14.5273L11.8652 22.4424C11.0042 23.5303 9.25901 22.7674 9.47266 21.3965L10.126 17.2021H7.43555C6.36226 17.2021 5.71767 16.0101 6.30566 15.1123L11.7432 6.81445ZM9.56348 14.7021H11.4688C12.2972 14.7021 12.9302 15.4412 12.8027 16.2598L12.6143 17.4658L14.6934 14.8398H12.3984C11.5924 14.8398 10.9655 14.1378 11.0566 13.3369L11.1816 12.2305L9.56348 14.7021Z" fill="#FFB92E" id="Union" />
                    </svg>
                  </div>
                </div>
                <TextContainerLaptop1 />
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] max-w-[200px] min-w-px relative" data-name="Metric" data-node-id="I83:87134;67:1270103">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[4px] items-center justify-center max-w-[inherit] py-[8px] relative size-full">
                <div className="relative shrink-0 size-[32px]" data-name="Icon" data-node-id="I83:87134;67:1270103;17:9091">
                  <div className="absolute inset-[4.88%_11.91%_4.13%_11.91%]" data-name="Union" data-node-id="I83:87134;67:1270103;17:9091;137:3452">
                    <svg className="absolute block inset-0 size-full" fill="none" height="29.1162" preserveAspectRatio="none" viewBox="0 0 24.375 29.1162" width="24.375">
                      <path d="M16.4561 0C17.2569 0 17.9062 0.649383 17.9062 1.4502V2.79297H22.125C23.3676 2.79297 24.375 3.80033 24.375 5.04297V26.8662C24.375 28.1089 23.3676 29.1162 22.125 29.1162H2.25C1.00736 29.1162 0 28.1089 0 26.8662V5.04297C0 3.80033 1.00736 2.79297 2.25 2.79297H6.46875V1.4502C6.46875 0.649381 7.11813 0 7.91895 0H16.4561ZM2.5 5.29297V26.6162H21.875V5.29297H17.9062V6.5498C17.9062 7.35062 17.2569 8 16.4561 8H7.91895C7.11813 8 6.46875 7.35062 6.46875 6.5498V5.29297H2.5ZM17.8125 21.5625H6.4375V19.0625H17.8125V21.5625ZM17.8125 14.8125H6.4375V12.3125H17.8125V14.8125ZM8.96875 5.5H15.4062V2.5H8.96875V5.5Z" fill="#FFB92E" id="Union" />
                    </svg>
                  </div>
                </div>
                <TextContainerLaptop2 />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TextLaptop1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center max-w-[894px] relative shrink-0 w-full" data-name="Text" data-node-id="I83:87134;67:1270106;48:42580">
      <div aria-hidden className="h-[30px] relative shrink-0 w-[40px]" data-name="Symbol" data-node-id="I83:87134;67:1270106;48:42582">
        <svg className="absolute block inset-0 size-full" fill="none" height="30" preserveAspectRatio="none" viewBox="0 0 40 30" width="40">
          <path d="M18.1233 0L9.65147 13.5789C11.8677 13.7895 13.6908 14.6667 15.1206 16.2105C16.5505 17.7544 17.2654 19.614 17.2654 21.7895C17.2654 24.1754 16.4433 26.1404 14.7989 27.6842C13.1546 29.2281 11.1528 30 8.79357 30C6.29133 30 4.18231 29.2281 2.46649 27.6842C0.822164 26.1404 0 24.0702 0 21.4737C0 19.1579 0.857908 16.5614 2.57373 13.6842C4.28954 10.7368 7.11349 6.52632 11.0456 1.05263L11.9035 0H18.1233ZM40 0L31.5281 13.5789C33.7444 13.7895 35.5675 14.6667 36.9973 16.2105C38.4987 17.7544 39.2493 19.614 39.2493 21.7895C39.2493 24.1754 38.4272 26.1404 36.7828 27.6842C35.1385 29.2281 33.101 30 30.6702 30C28.2395 30 26.1662 29.2281 24.4504 27.6842C22.7346 26.1404 21.8767 24.0702 21.8767 21.4737C21.8767 19.1579 22.7346 16.5614 24.4504 13.6842C26.2377 10.7368 29.0974 6.52632 33.0295 1.05263L33.7802 0H40Z" fill="#FFB92E" id="Symbol" />
        </svg>
      </div>
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[64px] min-w-full relative shrink-0 text-[#ffffffe0] text-[55px] text-center w-[min-content]" data-node-id="I83:87134;67:1270106;48:42585">
        Built on clarity and function, our brand turns complex maintenance into confident action and control.
      </p>
    </div>
  );
}

function AuthorPictureLaptop() {
  return (
    <div className="bg-[#ffb92e] overflow-clip relative rounded-[200px] shrink-0 size-[120px]" data-name="Author Picture" data-node-id="I83:87134;67:1270106;48:43384">
      <img alt="Micaela Monteiro profile picture." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAuthorPicture} />
    </div>
  );
}

function ProfileLaptop() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center justify-center mb-[-3px] relative shrink-0 w-full" data-name="Profile" data-node-id="I83:87134;67:1270106;48:42587">
      <AuthorPictureLaptop />
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[51px] min-w-full relative shrink-0 text-[#ffb92e] text-[33px] text-center w-[min-content]" role="presentation" data-node-id="I83:87134;67:1270106;48:42589">
        Patrick Chester
      </p>
    </div>
  );
}

function AuthorLaptop() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="Author" data-node-id="I83:87134;67:1270106;48:42586">
      <ProfileLaptop />
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] max-w-[300px] relative shrink-0 text-[#ffffffe0] text-[16px] text-center w-full" data-node-id="I83:87134;67:1270106;48:42590">
        Founder at Smartspanner
      </p>
    </div>
  );
}

function FinalMarkerLaptop() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[720px] relative shrink-0 w-full" data-name="FinalMarker" data-node-id="I83:87134;201:22803">
      <div className="bg-[#ffb92e] h-[4px] relative rounded-[1px] shrink-0 w-[24px]" data-name="Divider" data-node-id="I83:87134;201:22774" />
    </div>
  );
}

function EndLaptop() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="End" data-node-id="I83:87134;231:39188">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center px-[40px] relative size-full">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[33px] max-w-[720px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I83:87134;70:83132">
            Smartspanner shows how thoughtful branding and digital design shape real outcomes. By reducing complexity and guiding critical workflows, it supports confident decisions, smoother operations, and long-term reliability where it matters most.
          </p>
          <FinalMarkerLaptop />
        </div>
      </div>
    </div>
  );
}

function DetailOutcomesLaptop() {
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="Detail Outcomes" data-node-id="83:87134">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[48px] isolate items-center pb-[144px] relative size-full">
          <div className="relative shrink-0 w-full z-[5]" data-name="Section Header" data-node-id="I83:87134;67:1270184">
            <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[56px] items-center justify-center pt-[144px] px-[40px] relative size-full">
                <HeaderLaptop3 />
                <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[33px] max-w-[720px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I83:87134;67:1270184;172:65781">
                  Across industries, Smartspanner helps teams move from reactive maintenance to structured, reliable operations. By centralising workflows and simplifying compliance, teams gain clearer oversight, faster coordination, and stronger day-to-day control.
                </p>
              </div>
            </div>
          </div>
          <MetricsLaptop />
          <ProjectImageMarquee rows={galleryImages} />
          <div className="relative shrink-0 w-full z-[2]" data-name="Citation" data-node-id="I83:87134;67:1270106">
            <div className="flex flex-col items-center justify-center size-full">
              <div className="content-stretch flex flex-col gap-[32px] items-center justify-center px-[40px] py-[24px] relative size-full">
                <TextLaptop1 />
                <AuthorLaptop />
              </div>
            </div>
          </div>
          <EndLaptop />
        </div>
      </div>
    </div>
  );
}

function ImageContainerLaptop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[408px] items-start min-w-px overflow-clip pb-[72px] relative rounded-[16px]" data-name="Image Container" data-node-id="I195:315312;161:24720">
      <div className="absolute bg-[#120d0d] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I195:315312;161:26522">
        <img alt="CPR branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage1} />
      </div>
    </div>
  );
}

function TitleLaptop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I195:315312;187:98994">
      <h3 className="block leading-[26px] relative shrink-0 text-[#ff4747] text-[18px] whitespace-nowrap" data-node-id="I195:315312;23:3011">
        Portuguese Resuscitation Council
      </h3>
      <h4 className="block leading-[64px] max-w-[820px] min-w-full relative shrink-0 text-[#ffffffe0] text-[55px] w-[min-content]" data-node-id="I195:315312;1:61">
        A life-saving mission evolved into trusted public identity
      </h4>
    </div>
  );
}

function TagsLaptop1() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Tags" data-node-id="I195:315312;187:87440">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I195:315312;187:87305">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I195:315312;187:87305;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I195:315312;187:87350">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I195:315312;187:87350;26:121536">
              Web UX
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I195:315312;187:87395">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I195:315312;187:87395;26:121536">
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
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[820px] relative shrink-0 w-full" data-name="Header" data-node-id="I195:315312;4:215">
      <TitleLaptop />
      <TagsLaptop1 />
    </div>
  );
}

function ButtonMaskLaptop() {
  return (
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-clip relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I195:315312;163:51263">
      <div className="bg-[#ff4747] h-[48px] relative shrink-0" data-name="Button/Primary" data-node-id="I195:315312;6:661">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#ff4747] inset-0 rounded-[32px]" data-name="Background" data-node-id="I195:315312;6:661;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#1d1616] text-[18px] text-center whitespace-nowrap" data-node-id="I195:315312;6:661;52:155568">
              See the impact
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I195:315312;6:661;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I195:315312;6:661;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#1D1616" id="Union" />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[440px] min-w-[640px] relative" data-name="Content" data-node-id="I195:315312;1:59">
      <HeaderLaptop4 />
      <ButtonMaskLaptop />
    </div>
  );
}

function ContainerLaptop10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[72px] items-center justify-center max-w-[1200px] min-w-px relative z-[2]" data-name="Container" data-node-id="I195:315312;190:81417">
      <ImageContainerLaptop />
      <ContentLaptop3 />
    </div>
  );
}

function CaseStudyCardLaptop() {
  return (
    <a aria-label="Portuguese Resuscitation Council case study" className="cursor-pointer relative rounded-[32px] shrink-0 w-full z-[1]" href="/cpr-portuguese-resuscitation-council" target="_self" data-name="Case Study Card" data-node-id="195:315312">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex isolate items-start justify-center p-[72px] relative size-full">
          <ContainerLaptop10 />
          <div className="absolute bg-[#1d1616] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I195:315312;111:252952" />
        </div>
      </div>
    </a>
  );
}

function LaptopLaptop() {
  return (
    <div className="bg-[#0e0d0b] content-stretch flex flex-col isolate items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-59_589368" data-height="16722.560546875" data-name="Laptop" data-node-id="59:589368" data-width="1140">
      <NavigationLaptop />
      <DetailHeaderLaptop />
      <BrandLaptop />
      <WebsiteLaptop />
      <ProductDesignLaptop />
      <DetailOutcomesLaptop />
      <CaseStudyCardLaptop />
    </div>
  );
}

function NavigationDesktop() {
  return (
    <nav className="fixed left-0 top-0 z-[7]" data-name="Navigation" data-node-id="454:48848">
      <div className="content-stretch flex items-start p-[48px] relative size-full">
        <a className="backdrop-blur-[12px] bg-[#242424cc] cursor-pointer h-[48px] min-w-[48px] relative rounded-[32px] shrink-0" href="/" target="_self" data-name="Button/Secondary" data-node-id="I454:48848;51:175550">
          <div aria-hidden className="absolute border-3 border-[#242424cc] border-solid inset-0 pointer-events-none rounded-[32px]" />
          <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
            <div className="content-stretch flex gap-[12px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
              <div className="relative shrink-0 size-[16px]" data-name="Icon" data-node-id="I454:48848;51:175550;29:284185">
                <div className="absolute flex inset-[11.72%_3.46%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I454:48848;51:175550;29:284185;2039:17497">
                  <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="relative size-full" data-name="Union">
                      <svg className="absolute block inset-0 size-full" fill="none" height="12.25" preserveAspectRatio="none" viewBox="0 0 14.8916 12.25" width="14.8916">
                        <path d="M3.5 7.29492C4.05226 7.29492 4.49996 7.74267 4.5 8.29492V11.25C4.5 11.8023 4.05228 12.25 3.5 12.25H1C0.447715 12.25 -4.38479e-08 11.8023 0 11.25V8.29492C3.67058e-05 7.74267 0.447738 7.29492 1 7.29492H3.5ZM13.8916 7.29492C14.4436 7.29519 14.8916 7.74283 14.8916 8.29492V11.25C14.8916 11.8023 14.4429 12.25 13.8906 12.25H7.19141C6.63912 12.25 6.19141 11.8023 6.19141 11.25V8.29492C6.19144 7.74267 6.63914 7.29492 7.19141 7.29492H13.8916ZM7.7002 0C8.25235 0.000155085 8.70019 0.447813 8.7002 1V3.95508C8.7002 4.50727 8.25235 4.95492 7.7002 4.95508H1C0.447715 4.95508 0 4.50736 0 3.95508V1C3.46142e-06 0.447718 0.447717 0 1 0H7.7002ZM13.8906 0C14.4429 0 14.8906 0.447718 14.8906 1V3.95508C14.8906 4.50736 14.4429 4.95508 13.8906 4.95508H11.3906C10.8385 4.95486 10.3906 4.50723 10.3906 3.95508V1C10.3906 0.44785 10.8385 0.000214349 11.3906 0H13.8906Z" fill="white" fillOpacity="0.88" id="Union" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px] text-center" data-node-id="I454:48848;51:175550;4:255">
                Home
              </p>
            </div>
          </div>
        </a>
      </div>
    </nav>
  );
}

function BackgroundImageDesktop() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-center" data-name="Background Image" data-node-id="I59:589347;429:19880">
      <div className="bg-[#0e0d0b] h-[389px] opacity-28 overflow-clip relative shrink-0 w-full" data-name="Hero Image" data-node-id="I59:589347;59:592321">
        <img alt="Smartspanner branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage} />
        <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#0e0d0b] to-[90%]" data-name="gradient" data-node-id="I59:589347;59:592321;417:37361" />
      </div>
    </div>
  );
}

function TextDesktop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-center relative shrink-0 text-center w-full" data-name="Text" data-node-id="I59:589347;49:15034">
      <h2 className="block leading-[34px] relative shrink-0 text-[#ffb92e] text-[23px] w-full" data-node-id="I59:589347;24:82920">
        Smartspanner
      </h2>
      <h1 className="block leading-[89px] max-w-[1080px] relative shrink-0 text-[#ffffffe0] text-[84px] w-full" data-node-id="I59:589347;24:82919">
        Proactive maintenance tools designed for global operations
      </h1>
    </div>
  );
}

function TagsDesktop() {
  return (
    <div className="content-center flex flex-wrap gap-[4px_16px] items-center justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I59:589347;26:121583">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:589347;65:865417">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I59:589347;65:865417;26:121536">
              Design System
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:589347;65:865469">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I59:589347;65:865469;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I59:589347;65:865520">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I59:589347;65:865520;26:121536">
              SaaS
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadlinesDesktop() {
  return (
    <main className="relative shrink-0 w-full" tabIndex={-1} data-name="Headlines" data-node-id="I59:589347;24:82739">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center px-[48px] relative size-full">
          <TextDesktop />
          <TagsDesktop />
        </div>
      </div>
    </main>
  );
}

function TopDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[112px] items-center pb-[136px] pt-[264px] relative shrink-0 w-full z-[2]" data-name="Top" data-node-id="I59:589347;58:565118">
      <BackgroundImageDesktop />
      <HeadlinesDesktop />
    </div>
  );
}

function NumberDesktop() {
  return (
    <div className="bg-[#ffb92e] content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[32px]" data-name="Number" data-node-id="I59:589347;67:1284753;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#0e0d0b] text-[16px] whitespace-nowrap" data-node-id="I59:589347;67:1284753;68:6578">
        1
      </p>
    </div>
  );
}

function ContentDesktop() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I59:589347;67:1284753;79:45637">
      <NumberDesktop />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px]" data-node-id="I59:589347;67:1284753;67:1284633">
        Establish Smartspanner as a trusted authority in maintenance
      </p>
    </div>
  );
}

function NumberDesktop1() {
  return (
    <div className="bg-[#ffb92e] content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[32px]" data-name="Number" data-node-id="I59:589347;67:1284822;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#0e0d0b] text-[16px] whitespace-nowrap" data-node-id="I59:589347;67:1284822;68:6578">
        2
      </p>
    </div>
  );
}

function ContentDesktop1() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I59:589347;67:1284822;79:45637">
      <NumberDesktop1 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px]" data-node-id="I59:589347;67:1284822;67:1284633">
        Make asset maintenance intuitive and available on the move
      </p>
    </div>
  );
}

function NumberDesktop2() {
  return (
    <div className="bg-[#ffb92e] content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[32px]" data-name="Number" data-node-id="I59:589347;67:1284870;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#0e0d0b] text-[16px] whitespace-nowrap" data-node-id="I59:589347;67:1284870;68:6578">
        3
      </p>
    </div>
  );
}

function ContentDesktop2() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I59:589347;67:1284870;79:45637">
      <NumberDesktop2 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px]" data-node-id="I59:589347;67:1284870;67:1284633">
        Create clarity and control across teams and workflows
      </p>
    </div>
  );
}

function ListDesktop() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[764px] relative shrink-0 w-full" data-name="List" data-node-id="I59:589347;68:43725">
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I59:589347;67:1284753">
        <div className="flex flex-col justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[24px] items-start justify-center max-w-[inherit] pt-[24px] relative size-full">
            <ContentDesktop />
            <div className="bg-[#ffffffe0] h-[3px] opacity-8 relative shrink-0 w-full" data-name="Border" data-node-id="I59:589347;67:1284753;79:45843" />
          </div>
        </div>
      </div>
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I59:589347;67:1284822">
        <div className="flex flex-col justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[24px] items-start justify-center max-w-[inherit] pt-[24px] relative size-full">
            <ContentDesktop1 />
            <div className="bg-[#ffffffe0] h-[3px] opacity-8 relative shrink-0 w-full" data-name="Border" data-node-id="I59:589347;67:1284822;79:45843" />
          </div>
        </div>
      </div>
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I59:589347;67:1284870">
        <div className="flex flex-col justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[24px] items-start justify-center max-w-[inherit] pt-[24px] relative size-full">
            <ContentDesktop2 />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerDesktop() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Container" data-node-id="I59:589347;68:6790">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center px-[48px] relative size-full">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[35px] max-w-[764px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I59:589347;51:86342">{`Most industrial operations run on reactive maintenance, and Smartspanner is built to end that. This SaaS platform helps businesses stay ahead by bringing control and confidence to asset management across manufacturing, facilities, energy, and distribution. Designing for that scale without losing usability wasn't simple.`}</p>
          <ListDesktop />
        </div>
      </div>
    </div>
  );
}

function DetailHeaderDesktop() {
  return (
    <div className="relative shrink-0 w-full z-[6]" data-name="Detail Header" data-node-id="59:589347">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-center pb-[160px] relative size-full">
          <TopDesktop />
          <ContainerDesktop />
        </div>
      </div>
    </div>
  );
}

function HeaderDesktop() {
  return (
    <div className="content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[640px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I59:589349;172:65869">
      <h2 className="block leading-[26px] relative shrink-0 text-[#ffb92e] text-[18px] w-full" data-node-id="I59:589349;50:48282">
        Identity
      </h2>
      <h3 className="block leading-[53px] relative shrink-0 text-[#ffffffe0] text-[47px] w-full" data-node-id="I59:589349;50:48283">
        Driven by safety and urgency at work
      </h3>
    </div>
  );
}

function ContainerDesktop1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I80:63092;80:63008">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[1.35] relative shrink-0 text-[#ffffffe0] text-[35px] w-full" data-node-id="I80:63092;80:63009">
        Bright
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] max-w-[220px] relative shrink-0 text-[#ffffffb8] text-[16px] w-full" data-node-id="I80:63092;80:63010">
        Sharp and clear
      </p>
    </div>
  );
}

function ItemDesktop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-center max-w-[356px] min-w-px relative" data-name="Item" data-node-id="I80:63092;80:63006">
      <div className="relative shrink-0 size-[208px]" data-name="Img" data-node-id="I80:63092;80:63007">
        <div className="absolute inset-[3.42%_14.64%_5.65%_14.79%]" data-name="Icon" data-node-id="I80:63092;80:63007;82:83939">
          <div className="absolute inset-[-2.12%_-2.73%]">
            <svg className="block size-full" fill="none" height="197.123" preserveAspectRatio="none" viewBox="0 0 154.78 197.123" width="154.78">
              <path d="M97.1639 193.123H57.2915M103.228 168.086H51.2278M97.1639 86.2346H57.2915M77.1501 140.738V86.2346M77.3901 4C36.8608 4 4 36.8951 4 77.4668C4 104.575 18.8877 127.994 40.6951 140.738H114.085C135.952 127.994 150.78 104.575 150.78 77.4668C150.78 36.8951 117.919 4 77.3901 4Z" id="Icon" stroke="#FFB92E" strokeWidth="8" />
            </svg>
          </div>
        </div>
      </div>
      <ContainerDesktop1 />
    </div>
  );
}

function AddContainerDesktop() {
  return (
    <div className="h-[112px] relative shrink-0 w-[40px]" data-name="Add Container" data-node-id="I80:63092;101:91023">
      <svg className="absolute block inset-0 size-full" fill="none" height="112" preserveAspectRatio="none" viewBox="0 0 40 112" width="40">
        <g id="Add Container">
          <path d="M15.8583 112V96.1593H0V87.7965H15.8583V72H24.2303V87.7965H40V96.1593H24.2303V112H15.8583Z" fill="white" fillOpacity="0.88" id="+" opacity="0.24" />
        </g>
      </svg>
    </div>
  );
}

function ContainerDesktop2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I80:63092;80:63015">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[1.35] relative shrink-0 text-[#ffffffe0] text-[35px] w-full" data-node-id="I80:63092;80:63016">
        Alert
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] max-w-[220px] relative shrink-0 text-[#ffffffb8] text-[16px] w-full" data-node-id="I80:63092;80:63017">
        Vigilant and critical
      </p>
    </div>
  );
}

function ItemDesktop1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-center max-w-[356px] min-w-px relative" data-name="Item" data-node-id="I80:63092;80:63013">
      <div className="relative shrink-0 size-[208px]" data-name="Img" data-node-id="I80:63092;80:63014">
        <div className="absolute inset-[7.03%_1.54%_9.8%_2.43%]" data-name="Icon" data-node-id="I80:63092;80:63014;82:83944">
          <div className="absolute inset-[-4.62%_-3.47%_-2.31%_-3.47%]">
            <svg className="block size-full" fill="none" height="184.998" preserveAspectRatio="none" viewBox="0 0 213.618 184.998" width="213.618">
              <path d="M105.805 117.611V71.0537M105.805 150.719V136.574M106.809 8L206.69 180.998H6.9282L106.809 8Z" id="Icon" stroke="#FFB92E" strokeWidth="8" />
            </svg>
          </div>
        </div>
      </div>
      <ContainerDesktop2 />
    </div>
  );
}

function AddContainerDesktop1() {
  return (
    <div className="h-[112px] relative shrink-0 w-[40px]" data-name="Add Container" data-node-id="I80:63092;101:91117">
      <svg className="absolute block inset-0 size-full" fill="none" height="112" preserveAspectRatio="none" viewBox="0 0 40 112" width="40">
        <g id="Add Container">
          <path d="M15.8583 112V96.1593H0V87.7965H15.8583V72H24.2303V87.7965H40V96.1593H24.2303V112H15.8583Z" fill="white" fillOpacity="0.88" id="+" opacity="0.24" />
        </g>
      </svg>
    </div>
  );
}

function ContainerDesktop3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I80:63092;80:63022">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[1.35] relative shrink-0 text-[#ffffffe0] text-[35px] w-full" data-node-id="I80:63092;80:63023">
        Technical
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] max-w-[220px] relative shrink-0 text-[#ffffffb8] text-[16px] w-full" data-node-id="I80:63092;80:63024">
        Mechanical and industrial
      </p>
    </div>
  );
}

function ItemDesktop2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-center max-w-[356px] min-w-px relative" data-name="Item" data-node-id="I80:63092;80:63020">
      <div className="relative shrink-0 size-[208px]" data-name="Img" data-node-id="I80:63092;80:63021">
        <div className="absolute inset-[6.62%_28.65%_6.62%_28.53%]" data-name="Icon" data-node-id="I80:63092;80:63021;82:83949">
          <div className="absolute inset-[-3.27%_-4.49%_-2.77%_-4.49%]">
            <svg className="block size-full" fill="none" height="191.364" preserveAspectRatio="none" viewBox="0 0 97.0756 191.364" width="97.0756">
              <path d="M68.0102 87.3104V171.83L48.5399 186.372L29.0696 171.83V87.3104M4 47.2811C4 28.5183 15.6023 12.4653 32.0237 5.90528V45.786L48.5409 57.9156L65.058 45.786V5.90773C81.4762 12.4693 93.0756 28.5206 93.0756 47.2811C93.0756 71.8786 73.1354 91.8189 48.5378 91.8189C23.9403 91.8189 4 71.8786 4 47.2811Z" id="Icon" stroke="#FFB92E" strokeWidth="8" />
            </svg>
          </div>
        </div>
      </div>
      <ContainerDesktop3 />
    </div>
  );
}

function ContextDesktop() {
  return (
    <div className="relative shrink-0 w-full" data-name="Context" data-node-id="79:20801">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[48px] px-[48px] relative size-full">
          <div className="relative shrink-0 w-full" data-name="Concept" data-node-id="80:63092">
            <div className="flex flex-row justify-center size-full">
              <div className="content-stretch flex items-start justify-center py-[84px] relative size-full">
                <ItemDesktop />
                <AddContainerDesktop />
                <ItemDesktop1 />
                <AddContainerDesktop1 />
                <ItemDesktop2 />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function VerticalDesktop() {
  return (
    <div className="absolute contents inset-[7.64%_40.39%_6.34%_40.41%]" data-name="Vertical" data-node-id="I109:204545;111:231383">
      <div aria-hidden className="absolute inset-[7.64%_40.39%_6.34%_59.43%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231671">
        <svg className="absolute block inset-0 size-full" fill="none" height="812.868" preserveAspectRatio="none" viewBox="0 0 3 812.868" width="3">
          <path d="M3 0V812.868H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[7.64%_59.41%_6.34%_40.41%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231672">
        <svg className="absolute block inset-0 size-full" fill="none" height="812.868" preserveAspectRatio="none" viewBox="0 0 3 812.868" width="3">
          <path d="M3 0V812.868H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[12.11%_55.84%_10.82%_43.98%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231673">
        <svg className="absolute block inset-0 size-full" fill="none" height="728.33" preserveAspectRatio="none" viewBox="0 0 3 728.33" width="3">
          <path d="M3 0V728.33H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[12.11%_52.66%_10.82%_47.16%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231674">
        <svg className="absolute block inset-0 size-full" fill="none" height="728.33" preserveAspectRatio="none" viewBox="0 0 3 728.33" width="3">
          <path d="M3 0V728.33H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[7.64%_53.04%_6.34%_46.79%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231675">
        <svg className="absolute block inset-0 size-full" fill="none" height="812.868" preserveAspectRatio="none" viewBox="0 0 3 812.868" width="3">
          <path d="M3 0V812.868H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div className="absolute flex inset-[53.52%_40.42%_33.09%_40.47%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204545;111:235054">
        <div className="flex-none h-[hypot(99.6628cqw,97.7892cqh)] rotate-[-68.85deg] w-[hypot(0.33723cqw,-2.21081cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="343" preserveAspectRatio="none" viewBox="0 0 3 343" width="3">
              <path d="M3 0V343H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[48.44%_40.42%_38.17%_40.47%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204545;111:235081">
        <div className="flex-none h-[hypot(99.6628cqw,97.7892cqh)] rotate-[-68.85deg] w-[hypot(0.33723cqw,-2.21081cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="343" preserveAspectRatio="none" viewBox="0 0 3 343" width="3">
              <path d="M3 0V343H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[41.77%_40.42%_44.83%_40.47%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204545;111:235165">
        <div className="flex-none h-[hypot(99.6628cqw,97.7892cqh)] rotate-[-68.85deg] w-[hypot(0.33723cqw,-2.21081cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="343" preserveAspectRatio="none" viewBox="0 0 3 343" width="3">
              <path d="M3 0V343H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[35.11%_40.42%_51.5%_40.47%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204545;111:235170">
        <div className="flex-none h-[hypot(99.6628cqw,97.7892cqh)] rotate-[-68.85deg] w-[hypot(0.33723cqw,-2.21081cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="343" preserveAspectRatio="none" viewBox="0 0 3 343" width="3">
              <path d="M3 0V343H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[58.42%_40.41%_28.18%_40.49%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204545;111:235060">
        <div className="flex-none h-[hypot(99.6628cqw,97.7892cqh)] rotate-[-68.85deg] w-[hypot(0.33723cqw,-2.21081cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="343" preserveAspectRatio="none" viewBox="0 0 3 343" width="3">
              <path d="M3 0V343H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[63.33%_40.41%_23.28%_40.49%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204545;111:235066">
        <div className="flex-none h-[hypot(99.6628cqw,97.7892cqh)] rotate-[-68.85deg] w-[hypot(0.33723cqw,-2.21081cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="343" preserveAspectRatio="none" viewBox="0 0 3 343" width="3">
              <path d="M3 0V343H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[69.89%_40.41%_16.72%_40.49%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204545;111:235071">
        <div className="flex-none h-[hypot(99.6628cqw,97.7892cqh)] rotate-[-68.85deg] w-[hypot(0.33723cqw,-2.21081cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="343" preserveAspectRatio="none" viewBox="0 0 3 343" width="3">
              <path d="M3 0V343H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[74.7%_40.41%_11.91%_40.49%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I109:204545;111:235076">
        <div className="flex-none h-[hypot(99.6628cqw,97.7892cqh)] rotate-[-68.85deg] w-[hypot(0.33723cqw,-2.21081cqh)]">
          <div aria-hidden className="opacity-8 relative size-full" role="presentation" data-name="Vector (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="343" preserveAspectRatio="none" viewBox="0 0 3 343" width="3">
              <path d="M3 0V343H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute inset-[7.64%_49.84%_6.34%_49.98%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231676">
        <svg className="absolute block inset-0 size-full" fill="none" height="812.868" preserveAspectRatio="none" viewBox="0 0 3 812.868" width="3">
          <path d="M3 0V812.868H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[12.11%_47.1%_10.82%_52.73%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231677">
        <svg className="absolute block inset-0 size-full" fill="none" height="728.33" preserveAspectRatio="none" viewBox="0 0 3 728.33" width="3">
          <path d="M3 0V728.33H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[7.64%_46.72%_6.34%_53.1%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231678">
        <svg className="absolute block inset-0 size-full" fill="none" height="812.868" preserveAspectRatio="none" viewBox="0 0 3 812.868" width="3">
          <path d="M3 0V812.868H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[12.11%_43.93%_10.82%_55.89%] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231679">
        <svg className="absolute block inset-0 size-full" fill="none" height="728.33" preserveAspectRatio="none" viewBox="0 0 3 728.33" width="3">
          <path d="M3 0V728.33H0V0H3Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
    </div>
  );
}

function GridExpandedDesktop() {
  return (
    <div className="absolute contents inset-[7.64%_0_6.34%_0]" data-name="Grid Expanded" data-node-id="I109:204545;111:231356">
      <div aria-hidden className="absolute inset-[77.4%_0_22.29%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231541">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1680 3" width="1680">
          <path d="M1680 0V3H0V0H1680Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[76.32%_0_23.36%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231542">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1680 3" width="1680">
          <path d="M1680 0V3H0V0H1680Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[20.81%_0_78.88%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231543">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1680 3" width="1680">
          <path d="M1680 0V3H0V0H1680Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[27.28%_0_72.4%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231544">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1680 3" width="1680">
          <path d="M1680 0V3H0V0H1680Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[30.23%_0_69.45%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231545">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1680 3" width="1680">
          <path d="M1680 0V3H0V0H1680Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[41.63%_0_58.05%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231546">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1680 3" width="1680">
          <path d="M1680 0V3H0V0H1680Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[26.08%_0_73.61%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231547">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1680 3" width="1680">
          <path d="M1680 0V3H0V0H1680Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[19.6%_0_80.08%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231548">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1680 3" width="1680">
          <path d="M1680 0V3H0V0H1680Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[81.5%_0_18.18%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231549">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1680 3" width="1680">
          <path d="M1680 0V3H0V0H1680Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[55.9%_0_43.79%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231550">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1680 3" width="1680">
          <path d="M1680 0V3H0V0H1680Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[57.02%_0_42.67%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231551">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1680 3" width="1680">
          <path d="M1680 0V3H0V0H1680Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[59.15%_0_40.53%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231552">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1680 3" width="1680">
          <path d="M1680 0V3H0V0H1680Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[48.72%_0_50.96%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231553">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1680 3" width="1680">
          <path d="M1680 0V3H0V0H1680Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[46.58%_0_53.11%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231554">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1680 3" width="1680">
          <path d="M1680 0V3H0V0H1680Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <div aria-hidden className="absolute inset-[53.28%_0_46.4%_0] opacity-8" role="presentation" data-name="Vector (Stroke)" data-node-id="I109:204545;111:231555">
        <svg className="absolute block inset-0 size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 1680 3" width="1680">
          <path d="M1680 0V3H0V0H1680Z" fill="white" fillOpacity="0.88" id="Vector (Stroke)" />
        </svg>
      </div>
      <VerticalDesktop />
    </div>
  );
}

function RightDesktop() {
  return (
    <div className="absolute bottom-0 contents left-1/2 right-0 top-0" data-name="Right" data-node-id="I109:204545;111:289695">
      <div aria-hidden className="absolute inset-[19.72%_40.47%_18.33%_40.49%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[159.847px_-186.4px] mask-size-[840px_945px]" role="presentation" style={{ maskImage: `url("${imgFill3}")` }} data-name="Fill" data-node-id="I109:204545;109:204362">
        <svg className="absolute block inset-0 size-full" fill="none" height="585.364" preserveAspectRatio="none" viewBox="0 0 319.938 585.364" width="319.938">
          <path d="M106.729 454.095V516.256L160.272 536.842L213.258 516.054V494.758L260.006 512.555V546.171L160.83 585.364L59.9307 546.171V436.247L106.729 454.095ZM260.006 420.175V467.075L59.9307 390.919V342.954L260.006 420.175ZM319.938 60.7422V274.759L260.006 298.234V373.832L206.768 353.652V255.289L259.955 233.942V101.051L206.768 80.1611V192.569L160.273 208.997L113.322 191.505V79.0967L60.0332 101.051V233.942L113.322 253.666V317.856L0 274.15V60.7422L160.273 0L319.938 60.7422Z" fill="#FFB92E" id="Fill" />
        </svg>
      </div>
    </div>
  );
}

function ContainerDesktop4() {
  return (
    <div className="bg-[#0e0d0b] content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container" data-node-id="83:86819">
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="59:589353">
        <img alt="Smartspanner branding with yellow logo, black cards, and tools on a dark background." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg1} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="59:589356">
        <img alt="Smartspanner logo in white and orange on black, with a wrench graphic and precision lines." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg2} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="83:86806">
        <img alt="Grid of icons representing tools, tasks, metrics, including gears and clocks." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg3} />
      </div>
    </div>
  );
}

function BrandDesktop() {
  return (
    <section className="bg-[#171512] content-stretch flex flex-col items-center justify-center relative shrink-0 w-full z-[5]" data-name="Brand" data-node-id="59:589348">
      <div className="relative shrink-0 w-full" data-name="Section Header" data-node-id="59:589349">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[64px] items-center justify-center pb-[48px] pt-[160px] px-[48px] relative size-full">
            <HeaderDesktop />
            <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[35px] max-w-[764px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I59:589349;172:65781">
              Built around a screwdriver-shaped symbol inside a geometric light bulb, the identity communicates vision and vigilance. The yellow and black palette reinforces safety awareness and urgency, while sharp angles create a strong, masculine, and industrial look.
            </p>
          </div>
        </div>
      </div>
      <ContextDesktop />
      <div aria-label="Smartspanner symbol against a backdrop of intersecting grid lines." className="aspect-[1680/945] bg-[#171512] min-h-[945px] min-w-[1680px] overflow-clip relative shrink-0 w-full" role="img" data-name="Smartspanner/BrandGrid" data-node-id="109:204545">
        <GridExpandedDesktop />
        <div aria-hidden className="absolute inset-[19.71%_40.48%_18.35%_40.48%]" role="presentation" data-name="Stroke" data-node-id="I109:204545;109:204361">
          <svg className="absolute block inset-0 size-full" fill="none" height="585.313" preserveAspectRatio="none" viewBox="0 0 319.938 585.313" width="319.938">
            <path d="M59.9316 436.298L106.73 454.146V516.256L160.272 536.842L213.309 516.054V494.758L260.006 512.555V546.12L160.831 585.313L59.9316 546.12V436.298ZM64.9512 542.773L160.78 579.989L254.885 542.773V516.104L218.328 502.161V519.552L215.134 520.819L162.099 541.607L160.272 542.317L158.447 541.607L104.905 521.022L101.66 519.755V457.644L64.9512 443.7V542.773ZM260.006 420.175V467.075L59.9316 390.919V343.005L260.006 420.175ZM65.002 387.421L254.936 459.724V423.622L65.002 350.356V387.421ZM319.938 60.7422V274.759L260.007 298.234V373.832L206.769 353.652V255.339L260.007 233.942V101.051L206.769 80.1611V192.62L160.273 209.048L113.322 191.555V79.0957L60.0332 101.051V233.942L113.322 253.666V317.855L0.000976562 274.15V60.7422L160.273 0L319.938 60.7422ZM4.96973 64.291V270.702L108.15 310.504V257.266L58.208 238.76L54.9121 237.543V97.7549L58.0557 96.4365L111.345 74.4824L118.342 71.5918V188.107L160.273 203.724L201.647 189.121V72.8086L208.594 75.5469L261.832 96.4365L265.026 97.7041V237.441L261.832 238.709L211.788 258.838V350.255L254.886 366.581V294.837L258.131 293.569L314.867 271.311V64.2402L160.172 5.47559L4.96973 64.291Z" fill="#FFB92E" id="Stroke" />
          </svg>
        </div>
        <RightDesktop />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="59:589352">
        <img alt="Business cards with yellow and black designs, featuring Patrick, Ed Chester, and Smart Spanner." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg} />
      </div>
      <ContainerDesktop4 />
    </section>
  );
}

function HeaderDesktop1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[640px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I59:589365;172:65869">
      <h2 className="block leading-[26px] relative shrink-0 text-[#ffb92e] text-[18px] w-full" data-node-id="I59:589365;50:48282">
        Website
      </h2>
      <h3 className="block leading-[53px] relative shrink-0 text-[#ffffffe0] text-[47px] w-full" data-node-id="I59:589365;50:48283">
        A gateway to product understanding
      </h3>
    </div>
  );
}

function ContainerDesktop6() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container" data-node-id="I59:589365;172:66103;65:878196">
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#ffffffe0] text-[18px] text-center whitespace-nowrap" data-node-id="I59:589365;172:66103;65:875331">
        Waterdog
      </p>
      <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I59:589365;172:66103;65:875334">
        <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I59:589365;172:66103;65:875334;90:39911">
          <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
            <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="white" fillOpacity="0.88" id="Union" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ContainerDesktop5() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0" data-name="Container" data-node-id="I59:589365;172:66103;65:972405">
      <ContainerDesktop6 />
      <div className="bg-[#ffffffe0] h-[3px] opacity-0 relative shrink-0 w-px" data-name="Line" data-node-id="I59:589365;172:66103;65:968120" />
    </div>
  );
}

function LinksDesktop() {
  return (
    <div className="content-start flex flex-wrap gap-[48px] items-start max-w-[764px] relative shrink-0 w-full" data-name="Links" data-node-id="I59:589365;172:66102">
      <a className="cursor-pointer min-h-[48px] min-w-[150px] relative shrink-0" href="https://waterdog.mobi" target="_blank" rel="noopener noreferrer" data-name="Button/Tertiary" data-node-id="I59:589365;172:66103">
        <div className="flex flex-col justify-center min-h-[inherit] min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[2px] items-start justify-center min-h-[inherit] min-w-[inherit] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-80 relative shrink-0 text-[#ffffffe0] text-[16px] text-center whitespace-nowrap" data-node-id="I59:589365;172:66103;65:875330">
              Website Engineering
            </p>
            <ContainerDesktop5 />
          </div>
        </div>
      </a>
    </div>
  );
}

function WebsiteDesktop() {
  return (
    <section className="bg-[#171512] content-stretch flex flex-col items-start relative shrink-0 w-full z-[4]" data-name="Website" data-node-id="60:706689">
      <div className="relative shrink-0 w-full" data-name="Section Header" data-node-id="59:589365">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[64px] items-center justify-center pb-[48px] pt-[160px] px-[48px] relative size-full">
            <HeaderDesktop1 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[35px] max-w-[764px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I59:589365;172:65781">
              The website is the central hub of the brand’s digital presence. Users can explore pricing, understand key features, follow the product workflow, and subscribe to a trial, empowering informed and meaningful decisions.
            </p>
            <LinksDesktop />
          </div>
        </div>
      </div>
      <div className="relative shrink-0 w-full" data-name="Video" data-node-id="59:589350">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center px-[48px] py-[96px] relative size-full">
            <div className="h-[738.75px] opacity-88 relative rounded-[16px] shrink-0 w-[985px]" data-name="Video" data-node-id="I59:589350;52:165087" data-unavailable-video="df644304faebd220b61843f8952ab9331384bfbc"><span className="site-video-note">Video unavailable</span></div>
          </div>
        </div>
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="59:589357">
        <img alt="Smartspanner website screenshot highlighting preventative maintenance control and free trial." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg4} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709545">
        <img alt="Subscription plans comparison: Light, Medium, Large with pricing and limits." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg5} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709915">
        <img alt="Diagram illustrating how Smartspanner organizes work orders, tasks, and maintenance." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg6} />
      </div>
    </section>
  );
}

function HeaderDesktop2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[640px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I60:709967;172:65869">
      <h2 className="block leading-[26px] relative shrink-0 text-[#ffb92e] text-[18px] w-full" data-node-id="I60:709967;50:48282">
        Product
      </h2>
      <h3 className="block leading-[53px] relative shrink-0 text-[#ffffffe0] text-[47px] w-full" data-node-id="I60:709967;50:48283">
        Turning operational data into action
      </h3>
    </div>
  );
}

function ContainerDesktop8() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container" data-node-id="I60:709967;172:66103;65:878196">
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#ffffffe0] text-[18px] text-center whitespace-nowrap" data-node-id="I60:709967;172:66103;65:875331">
        Waterdog
      </p>
      <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I60:709967;172:66103;65:875334">
        <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I60:709967;172:66103;65:875334;90:39911">
          <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
            <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="white" fillOpacity="0.88" id="Union" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ContainerDesktop7() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0" data-name="Container" data-node-id="I60:709967;172:66103;65:972405">
      <ContainerDesktop8 />
      <div className="bg-[#ffffffe0] h-[3px] opacity-0 relative shrink-0 w-px" data-name="Line" data-node-id="I60:709967;172:66103;65:968120" />
    </div>
  );
}

function LinksDesktop1() {
  return (
    <div className="content-start flex flex-wrap gap-[48px] items-start max-w-[764px] relative shrink-0 w-full" data-name="Links" data-node-id="I60:709967;172:66102">
      <a className="cursor-pointer min-h-[48px] min-w-[150px] relative shrink-0" href="https://waterdog.mobi" target="_blank" rel="noopener noreferrer" data-name="Button/Tertiary" data-node-id="I60:709967;172:66103">
        <div className="flex flex-col justify-center min-h-[inherit] min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[2px] items-start justify-center min-h-[inherit] min-w-[inherit] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-80 relative shrink-0 text-[#ffffffe0] text-[16px] text-center whitespace-nowrap" data-node-id="I60:709967;172:66103;65:875330">
              Product Engineering
            </p>
            <ContainerDesktop7 />
          </div>
        </div>
      </a>
    </div>
  );
}

function ImgDesktop() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start left-[calc(50%-0.5px)] opacity-88 top-[calc(50%-0.37px)]" data-name="Img" data-node-id="I60:709972;52:173446">
      <div className="blur-[0px] h-[801.02px] opacity-92 relative shrink-0 w-[1424.04px]" data-name="Img" data-node-id="I60:709972;52:172372">
        <img alt="Screenshot of Smartspanner app showing oil change task, login screen, and profile details." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg10} />
      </div>
    </div>
  );
}

function VideoDesktop() {
  return (
    <div className="bg-[#0e0d0b] content-stretch flex items-center relative rounded-[8px] shrink-0" data-name="Video" data-node-id="I60:709972;57:536647">
      <div className="h-[680.13px] opacity-88 relative rounded-[6px] shadow-[0px_0px_0px_4px_#171512] shrink-0 w-[382.89px]" data-name="Video" data-node-id="I60:709972;52:172352" data-unavailable-video="ed66e1bbc4308ecb0e02935301d0d932e261f5cd"><span className="site-video-note">Video unavailable</span></div>
    </div>
  );
}

function ContainerDesktop9() {
  return (
    <div className="bg-[#171512] content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container" data-node-id="98:88716">
      <div className="relative shrink-0 w-full" data-name="Video" data-node-id="60:709972">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center px-[48px] py-[120px] relative size-full">
            <ImgDesktop />
            <VideoDesktop />
          </div>
        </div>
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709973">
        <img alt="Screenshot of Smartspanner reporting interface showing user activity and task data." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg11} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:710063">
        <img alt="Close-up of workload management interface showing completed tasks and 11.5 hours in yellow." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg12} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709970">
        <img alt="Analytics dashboard displaying completed and created tasks over a timeline." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg13} />
      </div>
    </div>
  );
}

function ProductDesignDesktop() {
  return (
    <section className="bg-[#171512] content-stretch flex flex-col items-start relative shrink-0 w-full z-[3]" data-name="Product Design" data-node-id="60:709966">
      <div className="relative shrink-0 w-full" data-name="Section Header" data-node-id="60:709967">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[64px] items-center justify-center pb-[48px] pt-[160px] px-[48px] relative size-full">
            <HeaderDesktop2 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[35px] max-w-[764px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I60:709967;172:65781">
              The web and mobile application give teams one clear place to plan, prioritise, and complete work. Manage spare parts, inventory, condition-based monitoring, and work orders with real-time updates, clear dashboards, and full control across field, floor, and desk.
            </p>
            <LinksDesktop1 />
          </div>
        </div>
      </div>
      <div className="relative shrink-0 w-full" data-name="Video" data-node-id="60:709968">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="content-stretch flex flex-col items-center justify-center px-[48px] py-[96px] relative size-full">
            <div className="h-[738.75px] opacity-88 relative rounded-[16px] shrink-0 w-[985px]" data-name="Video" data-node-id="I60:709968;52:165087" data-unavailable-video="3263ed4fa357f4f5630e06ba5f095c3ca62b170b"><span className="site-video-note">Video unavailable</span></div>
          </div>
        </div>
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709978">
        <img alt="Task list with calendar view of daily tasks." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg7} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709971">
        <img alt="Close-up of software interface displaying task details, readings, and personnel in yellow." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg8} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="60:709976">
        <img alt="Screenshot of task management interface displaying task details, dates, and creator information." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg9} />
      </div>
      <ContainerDesktop9 />
    </section>
  );
}

function HeaderDesktop3() {
  return (
    <div className="content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[640px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I83:87133;67:1270184;172:65869">
      <h2 className="block leading-[26px] relative shrink-0 text-[#ffb92e] text-[18px] w-full" data-node-id="I83:87133;67:1270184;50:48282">
        Results
      </h2>
      <h3 className="block leading-[53px] relative shrink-0 text-[#ffffffe0] text-[47px] w-full" data-node-id="I83:87133;67:1270184;50:48283">
        Trusted by teams that keep operations running
      </h3>
    </div>
  );
}

function TextContainerDesktop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I83:87133;67:1270101;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[1.35] mb-[-3px] relative shrink-0 text-[#ffffffe0] text-[35px] whitespace-nowrap" data-node-id="I83:87133;67:1270101;17:9093">
        +15%
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] min-w-full relative shrink-0 text-[#ffffffb8] text-[16px] w-[min-content]" data-node-id="I83:87133;67:1270101;17:9101">
        on-time execution
      </p>
    </div>
  );
}

function TextContainerDesktop1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I83:87133;67:1270102;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[1.35] mb-[-3px] relative shrink-0 text-[#ffffffe0] text-[35px] whitespace-nowrap" data-node-id="I83:87133;67:1270102;17:9093">
        3x
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] min-w-full relative shrink-0 text-[#ffffffb8] text-[16px] w-[min-content]" data-node-id="I83:87133;67:1270102;17:9101">
        faster data access
      </p>
    </div>
  );
}

function TextContainerDesktop2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I83:87133;67:1270103;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[1.35] mb-[-3px] relative shrink-0 text-[#ffffffe0] text-[35px] whitespace-nowrap" data-node-id="I83:87133;67:1270103;17:9093">
        +30%
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] min-w-full relative shrink-0 text-[#ffffffb8] text-[16px] w-[min-content]" data-node-id="I83:87133;67:1270103;17:9101">
        workflow completion
      </p>
    </div>
  );
}

function MetricsDesktop() {
  return (
    <div className="relative shrink-0 w-full z-[4]" data-name="Metrics" data-node-id="I83:87133;67:1270100">
      <div className="flex flex-row justify-center size-full">
        <div className="content-start flex flex-wrap gap-[40px] items-start justify-center px-[48px] relative size-full">
          <div className="flex-[1_0_0] max-w-[216px] min-w-px relative" data-name="Metric" data-node-id="I83:87133;67:1270101">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[6px] items-center justify-center max-w-[inherit] py-[8px] relative size-full">
                <div className="relative shrink-0 size-[40px]" data-name="Icon" data-node-id="I83:87133;67:1270101;17:9091">
                  <div className="absolute inset-[2.34%_10.27%_4.28%_10.27%]" data-name="Union" data-node-id="I83:87133;67:1270101;17:9091;137:3521">
                    <svg className="absolute block inset-0 size-full" fill="none" height="37.3486" preserveAspectRatio="none" viewBox="0 0 31.7861 37.3486" width="31.7861">
                      <path d="M10.4844 4.56934H21.3018V0H24.3018V4.56934H29.2861C30.6668 4.56943 31.7861 5.68868 31.7861 7.06934V34.8486C31.7861 36.2293 30.6668 37.3485 29.2861 37.3486H2.5C1.11929 37.3486 0 36.2293 0 34.8486V7.06934C0 5.68862 1.11929 4.56934 2.5 4.56934H7.48438V0H10.4844V4.56934ZM3 34.3486H28.7861V15.7725H3V34.3486ZM22.4121 19.7109L15.7002 28.9297L14.8145 30.1465L13.6006 29.2568L9.7002 26.3975L11.4736 23.9775L14.1602 25.9463L19.9863 17.9453L22.4121 19.7109ZM3 12.7725H28.7861V7.56934H3V12.7725Z" fill="#FFB92E" id="Union" />
                    </svg>
                  </div>
                </div>
                <TextContainerDesktop />
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] max-w-[216px] min-w-px relative" data-name="Metric" data-node-id="I83:87133;67:1270102">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[6px] items-center justify-center max-w-[inherit] py-[8px] relative size-full">
                <div className="relative shrink-0 size-[40px]" data-name="Icon" data-node-id="I83:87133;67:1270102;17:9091">
                  <div className="absolute inset-[4.28%_12.07%]" data-name="Union" data-node-id="I83:87133;67:1270102;17:9091;137:3368">
                    <svg className="absolute block inset-0 size-full" fill="none" height="36.5742" preserveAspectRatio="none" viewBox="0 0 30.3438 36.5742" width="30.3438">
                      <path d="M27.8438 0C29.2245 0 30.3438 1.11929 30.3438 2.5V28.502C30.3437 29.2861 29.9755 30.0246 29.3496 30.4971L21.9678 36.0693C21.534 36.3968 21.0054 36.5742 20.4619 36.5742H2.5C1.11929 36.5742 0 35.4549 0 34.0742V2.5C0 1.11929 1.11929 0 2.5 0H27.8438ZM3 33.5742H19.6875V25.3906H27.3438V3H3V33.5742ZM22.6875 31.7666L27.1602 28.3906H22.6875V31.7666ZM14.8174 8.27637C15.7859 7.0426 17.839 7.83742 17.6543 9.45996L16.9756 15.4248H21.3271C22.6648 15.4248 23.412 16.9686 22.582 18.0176L14.6602 28.0264C13.6397 29.3152 11.5723 28.4115 11.8252 26.7871L12.668 21.3779H9.18555C7.9134 21.3779 7.14949 19.9645 7.84668 18.9004L14.7266 8.40137L14.8174 8.27637ZM11.7764 18.3779H14.3027C15.2845 18.3779 16.0347 19.2536 15.8838 20.2236L15.6074 21.9951L18.4336 18.4248H15.4072C14.4519 18.4248 13.7094 17.5927 13.8174 16.6436L14.0068 14.9727L11.7764 18.3779Z" fill="#FFB92E" id="Union" />
                    </svg>
                  </div>
                </div>
                <TextContainerDesktop1 />
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] max-w-[216px] min-w-px relative" data-name="Metric" data-node-id="I83:87133;67:1270103">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[6px] items-center justify-center max-w-[inherit] py-[8px] relative size-full">
                <div className="relative shrink-0 size-[40px]" data-name="Icon" data-node-id="I83:87133;67:1270103;17:9091">
                  <div className="absolute inset-[5.04%_12.07%_4.28%_12.07%]" data-name="Union" data-node-id="I83:87133;67:1270103;17:9091;137:3452">
                    <svg className="absolute block inset-0 size-full" fill="none" height="36.2705" preserveAspectRatio="none" viewBox="0 0 30.3438 36.2705" width="30.3438">
                      <path d="M20.5576 0C21.4965 0 22.2578 0.761314 22.2578 1.7002V3.49121H27.8438C29.2245 3.49121 30.3438 4.6105 30.3438 5.99121V33.7705C30.3438 35.1512 29.2245 36.2705 27.8438 36.2705H2.5C1.11929 36.2705 0 35.1512 0 33.7705V5.99121C0 4.6105 1.11929 3.49121 2.5 3.49121H8.08594V1.7002C8.08594 0.761309 8.84725 0 9.78613 0H20.5576ZM3 6.49121V33.2705H27.3438V6.49121H22.2578V8.1748C22.2578 9.11369 21.4965 9.875 20.5576 9.875H9.78613C8.84725 9.875 8.08594 9.11369 8.08594 8.1748V6.49121H3ZM22.2031 26.8281H7.98438V23.8281H22.2031V26.8281ZM22.2031 18.3906H7.98438V15.3906H22.2031V18.3906ZM11.0859 6.875H19.2578V6.49121H19.2344V3.49121H19.2578V3H11.0859V6.875Z" fill="#FFB92E" id="Union" />
                    </svg>
                  </div>
                </div>
                <TextContainerDesktop2 />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TextDesktop1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center max-w-[920px] relative shrink-0 w-full" data-name="Text" data-node-id="I83:87133;67:1270106;48:42580">
      <div aria-hidden className="h-[31px] relative shrink-0 w-[40px]" data-name="Symbol" data-node-id="I83:87133;67:1270106;48:42582">
        <svg className="absolute block inset-0 size-full" fill="none" height="31" preserveAspectRatio="none" viewBox="0 0 40 31" width="40">
          <path d="M18.1233 0L9.65147 14.0316C11.8677 14.2491 13.6908 15.1556 15.1206 16.7509C16.5505 18.3462 17.2654 20.2678 17.2654 22.5158C17.2654 24.9813 16.4433 27.0117 14.7989 28.607C13.1546 30.2023 11.1528 31 8.79357 31C6.29133 31 4.18231 30.2023 2.46649 28.607C0.822164 27.0117 0 24.8725 0 22.1895C0 19.7965 0.857908 17.1135 2.57373 14.1404C4.28954 11.0947 7.11349 6.74386 11.0456 1.08772L11.9035 0H18.1233ZM40 0L31.5281 14.0316C33.7444 14.2491 35.5675 15.1556 36.9973 16.7509C38.4987 18.3462 39.2493 20.2678 39.2493 22.5158C39.2493 24.9813 38.4272 27.0117 36.7828 28.607C35.1385 30.2023 33.101 31 30.6702 31C28.2395 31 26.1662 30.2023 24.4504 28.607C22.7346 27.0117 21.8767 24.8725 21.8767 22.1895C21.8767 19.7965 22.7346 17.1135 24.4504 14.1404C26.2377 11.0947 29.0974 6.74386 33.0295 1.08772L33.7802 0H40Z" fill="#FFB92E" id="Symbol" />
        </svg>
      </div>
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[70px] min-w-full relative shrink-0 text-[#ffffffe0] text-[61px] text-center w-[min-content]" data-node-id="I83:87133;67:1270106;48:42585">
        Built on clarity and function, our brand turns complex maintenance into confident action and control.
      </p>
    </div>
  );
}

function AuthorPictureDesktop() {
  return (
    <div className="bg-[#ffb92e] overflow-clip relative rounded-[200px] shrink-0 size-[120px]" data-name="Author Picture" data-node-id="I83:87133;67:1270106;48:43384">
      <img alt="Micaela Monteiro profile picture." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAuthorPicture} />
    </div>
  );
}

function ProfileDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center justify-center relative shrink-0 w-full" data-name="Profile" data-node-id="I83:87133;67:1270106;48:42587">
      <AuthorPictureDesktop />
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[1.35] min-w-full relative shrink-0 text-[#ffb92e] text-[35px] text-center w-[min-content]" role="presentation" data-node-id="I83:87133;67:1270106;48:42589">
        Patrick Chester
      </p>
    </div>
  );
}

function AuthorDesktop() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="Author" data-node-id="I83:87133;67:1270106;48:42586">
      <ProfileDesktop />
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] max-w-[300px] relative shrink-0 text-[#ffffffe0] text-[16px] text-center w-full" data-node-id="I83:87133;67:1270106;48:42590">
        Founder at Smartspanner
      </p>
    </div>
  );
}

function FinalMarkerDesktop() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[764px] relative shrink-0 w-full" data-name="FinalMarker" data-node-id="I83:87133;201:22803">
      <div className="bg-[#ffb92e] h-[4px] relative rounded-[1px] shrink-0 w-[24px]" data-name="Divider" data-node-id="I83:87133;201:22774" />
    </div>
  );
}

function EndDesktop() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="End" data-node-id="I83:87133;231:39188">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center px-[48px] relative size-full">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[35px] max-w-[764px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I83:87133;70:83132">
            Smartspanner shows how thoughtful branding and digital design shape real outcomes. By reducing complexity and guiding critical workflows, it supports confident decisions, smoother operations, and long-term reliability where it matters most.
          </p>
          <FinalMarkerDesktop />
        </div>
      </div>
    </div>
  );
}

function DetailOutcomesDesktop() {
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="Detail Outcomes" data-node-id="83:87133">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[48px] isolate items-center pb-[160px] relative size-full">
          <div className="relative shrink-0 w-full z-[5]" data-name="Section Header" data-node-id="I83:87133;67:1270184">
            <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[64px] items-center justify-center pt-[160px] px-[48px] relative size-full">
                <HeaderDesktop3 />
                <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[35px] max-w-[764px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I83:87133;67:1270184;172:65781">
                  Across industries, Smartspanner helps teams move from reactive maintenance to structured, reliable operations. By centralising workflows and simplifying compliance, teams gain clearer oversight, faster coordination, and stronger day-to-day control.
                </p>
              </div>
            </div>
          </div>
          <MetricsDesktop />
          <ProjectImageMarquee rows={galleryImages} />
          <div className="relative shrink-0 w-full z-[2]" data-name="Citation" data-node-id="I83:87133;67:1270106">
            <div className="flex flex-col items-center justify-center size-full">
              <div className="content-stretch flex flex-col gap-[32px] items-center justify-center px-[48px] py-[32px] relative size-full">
                <TextDesktop1 />
                <AuthorDesktop />
              </div>
            </div>
          </div>
          <EndDesktop />
        </div>
      </div>
    </div>
  );
}

function ImageContainerDesktop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[464px] items-start min-w-px overflow-clip pb-[96px] relative rounded-[16px]" data-name="Image Container" data-node-id="I195:315311;161:24720">
      <div className="absolute bg-[#120d0d] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I195:315311;161:26522">
        <img alt="CPR branding and user experience detail." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage1} />
      </div>
    </div>
  );
}

function TitleDesktop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I195:315311;187:98994">
      <h3 className="block leading-[26px] relative shrink-0 text-[#ff4747] text-[18px] whitespace-nowrap" data-node-id="I195:315311;23:3011">
        Portuguese Resuscitation Council
      </h3>
      <h4 className="block leading-[70px] max-w-[764px] min-w-full relative shrink-0 text-[#ffffffe0] text-[61px] w-[min-content]" data-node-id="I195:315311;1:61">
        A life-saving mission evolved into trusted public identity
      </h4>
    </div>
  );
}

function TagsDesktop1() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Tags" data-node-id="I195:315311;187:87440">
      <div className="relative shrink-0" data-name="Tag" data-node-id="I195:315311;187:87305">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I195:315311;187:87305;26:121536">
              Branding
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I195:315311;187:87350">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I195:315311;187:87350;26:121536">
              Web UX
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I195:315311;187:87395">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I195:315311;187:87395;26:121536">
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
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[764px] relative shrink-0 w-full" data-name="Header" data-node-id="I195:315311;4:215">
      <TitleDesktop />
      <TagsDesktop1 />
    </div>
  );
}

function ButtonMaskDesktop() {
  return (
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-clip relative rounded-[32px] shrink-0" data-name="ButtonMask" data-node-id="I195:315311;163:51263">
      <div className="bg-[#ff4747] h-[48px] relative shrink-0" data-name="Button/Primary" data-node-id="I195:315311;6:661">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[16px] relative size-full">
            <div className="absolute bg-[#ff4747] inset-0 rounded-[32px]" data-name="Background" data-node-id="I195:315311;6:661;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#1d1616] text-[18px] text-center whitespace-nowrap" data-node-id="I195:315311;6:661;52:155568">
              See the impact
            </p>
            <div aria-hidden className="relative shrink-0 size-[16px]" role="presentation" data-name="Icon" data-node-id="I195:315311;6:661;52:155569">
              <div aria-hidden className="absolute inset-[2.9%_4.73%_-1.52%_-3.35%]" role="presentation" data-name="Union" data-node-id="I195:315311;6:661;52:155569;90:39911">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.7807" preserveAspectRatio="none" viewBox="0 0 15.7797 15.7807" width="15.7797">
                  <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="#1D1616" id="Union" />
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
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[456px] min-w-[764px] relative" data-name="Content" data-node-id="I195:315311;1:59">
      <HeaderDesktop4 />
      <ButtonMaskDesktop />
    </div>
  );
}

function ContainerDesktop10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[80px] items-center justify-center max-w-[1440px] min-w-px relative z-[2]" data-name="Container" data-node-id="I195:315311;190:81417">
      <ImageContainerDesktop />
      <ContentDesktop3 />
    </div>
  );
}

function CaseStudyCardDesktop() {
  return (
    <a aria-label="Portuguese Resuscitation Council case study" className="cursor-pointer relative rounded-[32px] shrink-0 w-full z-[1]" href="/cpr-portuguese-resuscitation-council" target="_self" data-name="Case Study Card" data-node-id="195:315311">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex isolate items-start justify-center p-[96px] relative size-full">
          <ContainerDesktop10 />
          <div className="absolute bg-[#1d1616] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I195:315311;111:252952" />
        </div>
      </div>
    </a>
  );
}

function DesktopDesktop() {
  return (
    <div className="bg-[#0e0d0b] content-stretch flex flex-col isolate items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-59_589345" data-height="22000.62890625" data-name="Desktop" data-node-id="59:589345" data-width="1680">
      <NavigationDesktop />
      <DetailHeaderDesktop />
      <BrandDesktop />
      <WebsiteDesktop />
      <ProductDesignDesktop />
      <DetailOutcomesDesktop />
      <CaseStudyCardDesktop />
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

export default Desktop;