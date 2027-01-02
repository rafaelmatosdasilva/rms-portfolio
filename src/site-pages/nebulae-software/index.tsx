import QuoteEcho from "../../QuoteEcho";
import ConceptIcon from "../../ConceptIcon";
import StyleGuide from "../../StyleGuide";
import { nebulaeGuide } from "../../guides/nebulae";
import ButtonArrow from '../../ButtonArrow'
import Compare from "../../Compare";
import { NebulaeLogoConstruction, NebulaeLogoFinished } from "../../logos/Nebulae";
import ProjectFacts, { ProjectScope } from "../../ProjectFacts";
import Highlight from "../../Highlight";
import AnimatedGrid from '../../AnimatedGrid';
import { useActiveBreakpoint } from "./breakpoint";
const imgHeroImage = "/assets/92473e7d6da16195ba34a43a0e373942df150ee3.png";
const imgImg1 = "/assets/20ee741fdf84506b7d7740a3acfd9292fedc46df.png";
const imgImg2 = "/assets/83f3542e02e9cc2a1011352e52063f8b003c17b7.png";
const imgImg3 = "/assets/707377a44ba337711e415d93969d0cfe0f8b3dae.png";
const imgImg4 = "/assets/d2c07194793c5eadd46e6e2a0f743361f8cf05c0.png";
const imgImg5 = "/assets/3657ad833826e355f75ffe6f231223d3457b5242.png";
const imgImg6 = "/assets/f1b021d1c02c08291e05eaf3f333c82d42954200.png";
const imgImg7 = "/assets/41d0696510379460b1914fa40cd93508944ff6a9.png";
const imgImg8 = "/assets/d7d0e6afc156c7fe9edd96661196762a4e3e4dec.png";
const imgAuthorPicture = "/assets/23c7ccad360662e6266652e683755b7c222d4b9b.png";
const imgHeroImage1 = "/assets/16f26df0308041e2bb2414b4f8f6a16c117bf1bf.png";

function NavigationMobile() {
  return (
    <nav className="fixed left-0 top-0 z-[5]" data-name="Navigation" data-node-id="454:54006">
      <div className="content-stretch flex items-start p-[var(--site-margin)] relative size-full">
        <a className="backdrop-blur-[12px] bg-[#242424cc] cursor-pointer h-[48px] min-w-[48px] relative rounded-button-secondary shrink-0" href="/" target="_self" data-name="Button/Secondary" data-node-id="I454:54006;51:175550">
          <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
              <div className="relative shrink-0 size-[12px]" data-name="Icon" data-node-id="I454:54006;51:175550;29:284185">
                <div className="absolute flex inset-[11.72%_3.46%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I454:54006;51:175550;29:284185;2039:17497">
                  <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="relative size-full" data-name="Union">
                      <svg className="absolute block inset-0 size-full" fill="none" height="9.1875" preserveAspectRatio="none" viewBox="0 0 11.1689 9.1875" width="11.1689">
                        <path d="M2.375 5.47168C2.92728 5.47168 3.375 5.91939 3.375 6.47168V8.1875C3.375 8.73979 2.92728 9.1875 2.375 9.1875H1C0.447782 9.18742 -4.38441e-08 8.73974 0 8.1875V6.47168C4.38441e-08 5.91944 0.447782 5.47176 1 5.47168H2.375ZM10.1689 5.47168C10.721 5.47193 11.1689 5.91955 11.1689 6.47168V8.1875C11.1689 8.73963 10.721 9.18725 10.1689 9.1875H5.64355C5.09127 9.1875 4.64355 8.73979 4.64355 8.1875V6.47168C4.64355 5.91939 5.09127 5.47168 5.64355 5.47168H10.1689ZM5.52539 0C6.07753 0.000170657 6.52539 0.447824 6.52539 1V2.7168C6.52513 3.26876 6.07737 3.71663 5.52539 3.7168H1C0.447909 3.71676 0.000257331 3.26884 0 2.7168V1C4.92495e-06 0.447745 0.447753 4.09852e-05 1 0H5.52539ZM10.168 0C10.7203 0 11.168 0.447719 11.168 1V2.7168C11.1677 3.26886 10.7201 3.7168 10.168 3.7168H8.79297C8.24105 3.71656 7.79323 3.26872 7.79297 2.7168V1C7.79297 0.447867 8.24089 0.000239072 8.79297 0H10.168Z" fill="white" fillOpacity="0.88" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] min-w-px relative text-[#ffffffe0] text-[15px] text-center" data-node-id="I454:54006;51:175550;4:255">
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
    <div className="absolute content-stretch flex flex-col inset-0 items-center" data-name="Background Image" data-node-id="I118:316215;429:19880">
      <div className="bg-[#0a0b10] h-[389px] opacity-28 overflow-clip relative shrink-0 w-full" data-name="Hero Image" data-node-id="I118:316215;59:592321">
        <AnimatedGrid grid="nebulae">
          <img alt="Nebulae visual identity detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage} />
        </AnimatedGrid>
        <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#0a0b10] to-[90%]" data-name="gradient" data-node-id="I118:316215;59:592321;417:37389" />
      </div>
    </div>
  );
}

function TextMobile() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[6px] items-center relative shrink-0 text-center w-full" data-name="Text" data-node-id="I118:316215;49:15034">
      <h2 className="block leading-[22px] relative shrink-0 text-[#e54397] text-[16px] w-full" data-node-id="I118:316215;24:82920">
        Nebulae Software
      </h2>
      <h1 className="block leading-[33px] max-w-[600px] relative shrink-0 text-[#ffffffe0] text-[30px] w-full" data-node-id="I118:316215;24:82919">
        Cloud software partner branded for startup transformation
      </h1>
    </div>
  );
}

function HeadlinesMobile() {
  return (
    <div className="relative shrink-0 w-full" data-name="Headlines" data-node-id="I118:316215;24:82739">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[21px] items-center px-[var(--page-margin)] relative size-full">
          <TextMobile />
          <ProjectFacts project="nebulae" />
        </div>
      </div>
    </div>
  );
}

function TopMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-center pb-[80px] pt-[176px] relative shrink-0 w-full z-[2]" data-name="Top" data-node-id="I118:316215;58:565118">
      <BackgroundImageMobile />
      <HeadlinesMobile />
    </div>
  );
}

function NumberMobile() {
  return (
    <div className="bg-[#e54397] content-stretch flex items-center justify-center relative rounded-xl shrink-0 size-[27px]" data-name="Number" data-node-id="I118:316215;67:1284753;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#0a0b10] text-[14px] whitespace-nowrap" data-node-id="I118:316215;67:1284753;68:6578">
        1
      </p>
    </div>
  );
}

function ContentMobile() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I118:316215;67:1284753;79:45637">
      <NumberMobile />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] min-w-px relative text-[#ffffffe0] text-[15px]" data-node-id="I118:316215;67:1284753;67:1284633">
        Position Nebulae as a trusted partner for cloud growth
      </p>
    </div>
  );
}

function NumberMobile1() {
  return (
    <div className="bg-[#e54397] content-stretch flex items-center justify-center relative rounded-xl shrink-0 size-[27px]" data-name="Number" data-node-id="I118:316215;67:1284822;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#0a0b10] text-[14px] whitespace-nowrap" data-node-id="I118:316215;67:1284822;68:6578">
        2
      </p>
    </div>
  );
}

function ContentMobile1() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I118:316215;67:1284822;79:45637">
      <NumberMobile1 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] min-w-px relative text-[#ffffffe0] text-[15px]" data-node-id="I118:316215;67:1284822;67:1284633">
        Appeal to startups without losing enterprise credibility
      </p>
    </div>
  );
}

function NumberMobile2() {
  return (
    <div className="bg-[#e54397] content-stretch flex items-center justify-center relative rounded-xl shrink-0 size-[27px]" data-name="Number" data-node-id="I118:316215;67:1284870;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#0a0b10] text-[14px] whitespace-nowrap" data-node-id="I118:316215;67:1284870;68:6578">
        3
      </p>
    </div>
  );
}

function ContentMobile2() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I118:316215;67:1284870;79:45637">
      <NumberMobile2 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] min-w-px relative text-[#ffffffe0] text-[15px]" data-node-id="I118:316215;67:1284870;67:1284633">
        Translate technical complexity into a clear, cohesive identity
      </p>
    </div>
  );
}

function ListMobile() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[640px] relative shrink-0 w-full" data-name="List" data-node-id="I118:316215;68:43725">
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I118:316215;67:1284753">
        <div className="flex flex-col justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[20px] items-start justify-center max-w-[inherit] pt-[20px] relative size-full">
            <ContentMobile />
            <div className="bg-[#ffffffe0] h-(--line) opacity-18 relative shrink-0 w-full" data-name="Border" data-node-id="I118:316215;67:1284753;79:45843" />
          </div>
        </div>
      </div>
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I118:316215;67:1284822">
        <div className="flex flex-col justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[20px] items-start justify-center max-w-[inherit] pt-[20px] relative size-full">
            <ContentMobile1 />
            <div className="bg-[#ffffffe0] h-(--line) opacity-18 relative shrink-0 w-full" data-name="Border" data-node-id="I118:316215;67:1284822;79:45843" />
          </div>
        </div>
      </div>
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I118:316215;67:1284870">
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
    <div className="relative shrink-0 w-full z-[1]" data-name="Container" data-node-id="I118:316215;68:6790">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center px-[var(--page-margin)] relative size-full">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[27px] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[15px] w-full" data-node-id="I118:316215;51:86342">
            Technical credibility is hard to communicate, and Nebulae Software is changing that for the startup world. This Microsoft-focused partner helps startups and growing companies build future-ready cloud solutions with speed and confidence. I led the brand and art direction that made that trust visible without losing technical edge.
          </p>
          <ListMobile />
        </div>
      </div>
    </div>
  );
}

function DetailHeaderMobile() {
  return (
    <div className="relative shrink-0 w-full z-[4]" data-name="Detail Header" data-node-id="118:316215">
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
    <div className="content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[312px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I118:316217;172:65869">
      <h2 className="block leading-[22px] relative shrink-0 text-[#e54397] text-[15px] w-full" data-node-id="I118:316217;50:48282">
        Identity
      </h2>
      <h3 className="block leading-[29px] relative shrink-0 text-[#ffffffe0] text-[25px] w-full" data-node-id="I118:316217;50:48283">
        A <Highlight color="var(--nebulae-electric-pink)">galactic</Highlight> visual identity for modern systems
      </h3>
    </div>
  );
}

function ContainerMobile1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I120:317868;80:63008">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[25px] relative shrink-0 text-[#ffffffe0] text-[min(22px,5.5vw)] w-full" data-node-id="I120:317868;80:63009">
        Space
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] max-w-[105px] relative shrink-0 text-[#ffffffb8] text-[min(13px,3.8vw)] w-full" data-node-id="I120:317868;80:63010">
        Scientific and expansible
      </p>
    </div>
  );
}

function ItemMobile() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center max-w-[170px] min-w-px relative" data-name="Item" data-node-id="I120:317868;80:63006">
      <div className="relative shrink-0 size-[56px]" data-name="Img" data-node-id="I120:317868;80:63007">
        <ConceptIcon name="space" />
      </div>
      <ContainerMobile1 />
    </div>
  );
}

function AddContainerMobile() {
  return (
    <div className="h-[28px] relative shrink-0 w-[10px]" data-name="Add Container" data-node-id="I120:317868;101:91023">
      <svg className="absolute block inset-0 size-full" fill="none" height="28" preserveAspectRatio="none" viewBox="0 0 10 28" width="10">
        <g>
          <path d="M3.96456 28V24.0398H0V21.9491H3.96456V18H6.05759V21.9491H10V24.0398H6.05759V28H3.96456Z" fill="white" fillOpacity="0.88" opacity="0.24" />
        </g>
      </svg>
    </div>
  );
}

function ContainerMobile2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I120:317868;80:63015">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[25px] relative shrink-0 text-[#ffffffe0] text-[min(22px,5.5vw)] w-full" data-node-id="I120:317868;80:63016">
        Coding
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] max-w-[105px] relative shrink-0 text-[#ffffffb8] text-[min(13px,3.8vw)] w-full" data-node-id="I120:317868;80:63017">
        Logical and mechanical
      </p>
    </div>
  );
}

function ItemMobile1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center max-w-[170px] min-w-px relative" data-name="Item" data-node-id="I120:317868;80:63013">
      <div className="relative shrink-0 size-[56px]" data-name="Img" data-node-id="I120:317868;80:63014">
        <ConceptIcon name="coding" />
      </div>
      <ContainerMobile2 />
    </div>
  );
}

function AddContainerMobile1() {
  return (
    <div className="h-[28px] relative shrink-0 w-[10px]" data-name="Add Container" data-node-id="I120:317868;101:91117">
      <svg className="absolute block inset-0 size-full" fill="none" height="28" preserveAspectRatio="none" viewBox="0 0 10 28" width="10">
        <g>
          <path d="M3.96456 28V24.0398H0V21.9491H3.96456V18H6.05759V21.9491H10V24.0398H6.05759V28H3.96456Z" fill="white" fillOpacity="0.88" opacity="0.24" />
        </g>
      </svg>
    </div>
  );
}

function ContainerMobile3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I120:317868;80:63022">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[25px] relative shrink-0 text-[#ffffffe0] text-[min(22px,5.5vw)] w-full" data-node-id="I120:317868;80:63023">
        Digital
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] max-w-[105px] relative shrink-0 text-[#ffffffb8] text-[min(13px,3.8vw)] w-full" data-node-id="I120:317868;80:63024">
        Artificial and technological
      </p>
    </div>
  );
}

function ItemMobile2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center max-w-[170px] min-w-px relative" data-name="Item" data-node-id="I120:317868;80:63020">
      <div className="relative shrink-0 size-[56px]" data-name="Img" data-node-id="I120:317868;80:63021">
        <ConceptIcon name="digital" />
      </div>
      <ContainerMobile3 />
    </div>
  );
}

function ContextMobile() {
  return (
    <div className="relative shrink-0 w-full" data-name="Context" data-node-id="118:316218">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[24px] px-[var(--page-margin)] relative size-full">
          <div className="relative shrink-0 w-full" data-name="Concept" data-node-id="120:317868">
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

function ContainerMobile4() {
  return (
    <div className="bg-[#131320] content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container" data-node-id="122:3825">
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316227">
        <img alt="A collection of vibrant Nebulae Software business cards in pink and black with names and details." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg3} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316224">
        <img alt="Nebulae Software branding materials in vibrant pink and dark themes, featuring business cards." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg4} />
      </div>
    </div>
  );
}

function IdentityMobile() {
  return (
    <section className="bg-[#131320] content-stretch flex flex-col items-center justify-center relative shrink-0 w-full z-[3]" data-name="Identity" data-node-id="118:316216">
      <div className="relative shrink-0 w-full" data-name="Section Header" data-node-id="118:316217">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[40px] items-center justify-center pb-[32px] pt-[88px] px-[var(--page-margin)] relative size-full">
            <HeaderMobile />
            <p className="font-['Manrope:Regular',sans-serif] font-[550] leading-[27px] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[15px] w-full" data-node-id="I118:316217;172:65781">
              The identity blends coding and science through a spiral nebula of curly brackets, expressing technical structure. Monospaced typography reinforces its software development link while the dynamic palette of dark tech tones and warm accents helps Nebulae stand out consistently in proposals and pitch decks.
            </p>
          </div>
        </div>
      </div>
      <ContextMobile />
      <Compare
        zoom={1.62}
        action="Go from the construction of the logo to the finished logo"
        label="Nebulae Software logo, with its construction grid on one side and the finished logo on the other."
        className="aspect-[1680/1080] relative shrink-0 w-full"
        before={<NebulaeLogoConstruction />}
        after={<NebulaeLogoFinished />}
      />
      <StyleGuide guide={nebulaeGuide} />
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316221">
        <img alt="Collage of Nebulae Software logo designs, featuring a bold pink logo on contrasting backgrounds." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg1} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316222">
        <img alt="Close-up of a digital design with vibrant pink and dark graphics for Nebulae Software branding." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg2} />
      </div>
      <ContainerMobile4 />
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316225">
        <img alt="A background design featuring the Nebulae Software logo in black on pink and dark blue sections." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg5} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316226">
        <img alt="Nebulae Software logo with a pink abstract symbol and modern typography on a dark grid background." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg6} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="120:317731">
        <img alt="A model wears a stylish t-shirt featuring a vibrant pink design and the logo of Nebulae Software." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg7} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="120:317737">
        <img alt="Flat lay of colorful t-shirts with the Nebulae Software logo on different backgrounds." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg8} />
      </div>
    </section>
  );
}

function HeaderMobile1() {
  return (
    <div className="content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[312px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I118:316246;67:1270184;172:65869">
      <h2 className="block leading-[22px] relative shrink-0 text-[#e54397] text-[15px] w-full" data-node-id="I118:316246;67:1270184;50:48282">
        Results
      </h2>
      <h3 className="block leading-[29px] relative shrink-0 text-[#ffffffe0] text-[25px] w-full" data-node-id="I118:316246;67:1270184;50:48283">
        From visual identity to a platform for <Highlight color="var(--nebulae-electric-pink)">growth</Highlight>
      </h3>
    </div>
  );
}

function TextMobile1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center max-w-[1030px] relative shrink-0 w-full" data-name="Text" data-node-id="I118:316246;67:1270106;48:42580">
      <div aria-hidden className="h-[11px] relative shrink-0 w-[16px]" data-name="Symbol" data-node-id="I118:316246;67:1270106;48:42582">
        <svg className="absolute block inset-0 size-full" fill="none" height="11" preserveAspectRatio="none" viewBox="0 0 16 11" width="16">
          <path d="M7.24933 0L3.86059 4.97895C4.7471 5.05614 5.47632 5.37778 6.04826 5.94386C6.6202 6.50994 6.90616 7.19181 6.90616 7.98947C6.90616 8.86433 6.5773 9.5848 5.91957 10.1509C5.26184 10.717 4.46113 11 3.51743 11C2.51653 11 1.67292 10.717 0.986596 10.1509C0.328866 9.5848 0 8.82573 0 7.87368C0 7.02456 0.343163 6.07252 1.02949 5.01754C1.71582 3.93684 2.8454 2.39298 4.41823 0.385964L4.76139 0H7.24933ZM16 0L12.6113 4.97895C13.4978 5.05614 14.227 5.37778 14.7989 5.94386C15.3995 6.50994 15.6997 7.19181 15.6997 7.98947C15.6997 8.86433 15.3709 9.5848 14.7131 10.1509C14.0554 10.717 13.2404 11 12.2681 11C11.2958 11 10.4665 10.717 9.78016 10.1509C9.09383 9.5848 8.75067 8.82573 8.75067 7.87368C8.75067 7.02456 9.09383 6.07252 9.78016 5.01754C10.4951 3.93684 11.639 2.39298 13.2118 0.385964L13.5121 0H16Z" fill="#e54397" />
        </svg>
      </div>
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[33px] min-w-full relative shrink-0 text-[#ffffffe0] text-[28px] text-center w-[min-content]" data-node-id="I118:316246;67:1270106;48:42585">
        The identity gave us credibility in client meetings. When we walk into pitches, the brand tells the story before we speak.
      </p>
    </div>
  );
}

function AuthorPictureMobile() {
  return (
    <div className="bg-[#e54397] overflow-clip relative rounded-full shrink-0 size-[88px]" data-name="Author Picture" data-node-id="I118:316246;67:1270106;48:43384">
      <img alt="Jorge Galrito profile picture." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAuthorPicture} />
    </div>
  );
}

function ProfileMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center justify-center relative shrink-0 w-full" data-name="Profile" data-node-id="I118:316246;67:1270106;48:42587">
      <QuoteEcho><AuthorPictureMobile /></QuoteEcho>
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[25px] min-w-full relative shrink-0 text-[#e54397] text-[22px] text-center w-[min-content]" role="presentation" data-node-id="I118:316246;67:1270106;48:42589">
        Jorge Galrito
      </p>
    </div>
  );
}

function AuthorMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[7px] items-center justify-center relative shrink-0 w-full" data-name="Author" data-node-id="I118:316246;67:1270106;48:42586">
      <ProfileMobile />
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] max-w-[300px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center w-full" data-node-id="I118:316246;67:1270106;48:42590">
        Founder and CEO at Nebulae Software
      </p>
    </div>
  );
}

function FinalMarkerMobile() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[640px] relative shrink-0 w-full" data-name="FinalMarker" data-node-id="I118:316246;201:22803">
      <div className="bg-[#e54397] h-(--line) relative rounded-xs shrink-0 w-[24px]" data-name="Divider" data-node-id="I118:316246;201:22774" />
    </div>
  );
}

function EndMobile() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="End" data-node-id="I118:316246;231:39188">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center px-[var(--page-margin)] relative size-full">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[27px] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[15px] w-full" data-node-id="I118:316246;70:83132">
            The identity positions Nebulae as both visually distinctive and technically credible. By balancing startup energy with enterprise structure, the brand speaks confidently to both audiences in proposals and pitches, positioning cloud solutions as innovative yet reliable.
          </p>
          <FinalMarkerMobile />
        </div>
      </div>
    </div>
  );
}

function DetailOutcomesMobile() {
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="Detail Outcomes" data-node-id="118:316246">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[32px] isolate items-center pb-[88px] relative size-full">
          <div className="relative shrink-0 w-full z-[5]" data-name="Section Header" data-node-id="I118:316246;67:1270184">
            <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[40px] items-center justify-center pt-[88px] px-[var(--page-margin)] relative size-full">
                <HeaderMobile1 />
                <p className="font-['Manrope:Regular',sans-serif] font-[550] leading-[27px] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[15px] w-full" data-node-id="I118:316246;67:1270184;172:65781">{`Nebulae Software's visual identity unified the consulting brand across pitch decks, business proposals, and marketing materials. The symbol and monospaced typography give the team a distinctive presence when presenting cloud solutions to clients with confidence.`}</p>
              </div>
            </div>
          </div>
          <div className="relative shrink-0 w-full z-[2]" data-name="Citation" data-node-id="I118:316246;67:1270106">
            <div className="flex flex-col items-center justify-center size-full">
              <div className="content-stretch flex flex-col gap-[24px] items-center justify-center px-[var(--page-margin)] py-[24px] relative size-full">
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
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Title" data-node-id="I195:315764;187:99040">
      <h3 className="block leading-[22px] relative shrink-0 text-[#5597fc] text-[15px] w-full" data-node-id="I195:315764;13:7656">{`Slägen & Zonen`}</h3>
      <h4 className="block leading-[33px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[28px] w-full" data-node-id="I195:315764;13:7657">
        Bespoke tailoring reborn as modern executive menswear
      </h4>
    </div>
  );
}

function HeaderMobile2() {
  return (
    <div className="max-w-[624px] relative shrink-0 w-full" data-name="Header" data-node-id="I195:315764;13:7655">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[inherit] pt-[16px] px-[16px] relative size-full">
          <TitleMobile />
          <ProjectScope project="slagen" />
        </div>
      </div>
    </div>
  );
}

function ButtonMaskMobile() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full z-[2]" data-name="ButtonMask" data-node-id="I195:315764;201:19996">
      <div className="bg-[#5597fc] h-[48px] relative rounded-button shrink-0 w-full" data-name="Button/Primary" data-node-id="I195:315764;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[32px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[#090c10] text-[15px] text-center whitespace-nowrap" data-node-id="I195:315764;13:7671;52:155568">
              Meet the brand
            </p>
            <ButtonArrow color="#090C10" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ImageContainerMobile() {
  return (
    <div className="h-[212px] relative shrink-0 w-full" data-name="Image Container" data-node-id="I195:315764;203:38102">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-end p-[16px] relative size-full">
          <div className="absolute bg-[#090c10] inset-0 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I195:315764;60:726019">
            <AnimatedGrid grid="slagen">
              <img alt="Slagen and Zonen branding detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage1} />
            </AnimatedGrid>
            <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#090c10] to-[90%]" data-name="gradient" data-node-id="I195:315764;60:726019;417:37403" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerMobile5() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip relative rounded-xl shrink-0 w-full z-[3]" data-name="Container" data-node-id="I195:315764;190:81801">
      <ImageContainerMobile />
      <HeaderMobile2 />
      <ButtonMaskMobile />
    </div>
  );
}

function CardMobile() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pt-[16px] relative shrink-0 w-full z-[1]" data-name="Card" data-node-id="I195:315764;231:27304">
      <ContainerMobile5 />
      <div className="absolute inset-0 opacity-8 rounded-xl z-[2]" data-name="Stroke" data-node-id="I195:315764;111:255027">
        <div aria-hidden className="absolute border-(length:--line) border-[#5597fc] border-solid inset-0 pointer-events-none rounded-xl" />
      </div>
      <div className="absolute bg-[#131820] inset-0 rounded-xl z-[1]" data-name="Background" data-node-id="I195:315764;111:255026" />
    </div>
  );
}

function CaseStudyCardMobile() {
  return (
    <a className="cursor-pointer max-w-[800px] relative rounded-xl shrink-0 w-full z-[1]" href="/slagen-and-zonen" target="_self" data-name="Case Study Card" data-node-id="195:315764">
      <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[var(--page-margin)] relative size-full">
          <CardMobile />
        </div>
      </div>
    </a>
  );
}

function MobileMobile() {
  return (
    <div className="bg-[#0a0b10] content-stretch flex flex-col isolate items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-118_316213" data-height="5249.4287109375" data-name="Mobile" data-node-id="118:316213" data-width="360">
      <NavigationMobile />
      <main id="main-content" className="content-stretch flex flex-col items-center outline-none shrink-0 w-full" tabIndex={-1}>
        <DetailHeaderMobile />
        <IdentityMobile />
        <DetailOutcomesMobile />
        <CaseStudyCardMobile />
      </main>
    </div>
  );
}

function NavigationTablet() {
  return (
    <nav className="fixed left-0 top-0 z-[5]" data-name="Navigation" data-node-id="454:54005">
      <div className="content-stretch flex items-start p-[var(--site-margin)] relative size-full">
        <a className="backdrop-blur-[12px] bg-[#242424cc] cursor-pointer h-[48px] min-w-[48px] relative rounded-button-secondary shrink-0" href="/" target="_self" data-name="Button/Secondary" data-node-id="I454:54005;51:175550">
          <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
            <div className="content-stretch flex gap-[12px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
              <div className="relative shrink-0 size-[14px]" data-name="Icon" data-node-id="I454:54005;51:175550;29:284185">
                <div className="absolute flex inset-[11.72%_3.46%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I454:54005;51:175550;29:284185;2039:17497">
                  <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="relative size-full" data-name="Union">
                      <svg className="absolute block inset-0 size-full" fill="none" height="10.7188" preserveAspectRatio="none" viewBox="0 0 13.0303 10.7188" width="13.0303">
                        <path d="M2.9375 6.38281C3.48968 6.38281 3.93734 6.83067 3.9375 7.38281V9.71875C3.9375 10.271 3.48978 10.7188 2.9375 10.7188H1C0.447748 10.7187 -4.3846e-08 10.271 0 9.71875V7.38281C0.000164462 6.83069 0.44785 6.38285 1 6.38281H2.9375ZM12.0303 6.38281C12.5822 6.38307 13.0301 6.83083 13.0303 7.38281V9.71875C13.0303 10.2709 12.5823 10.7185 12.0303 10.7188H6.41699C5.86485 10.7186 5.41699 10.2709 5.41699 9.71875V7.38281C5.41716 6.83077 5.86495 6.38298 6.41699 6.38281H12.0303ZM6.6123 0C7.16459 0 7.6123 0.447718 7.6123 1V3.33594C7.61218 3.88812 7.16451 4.33594 6.6123 4.33594H1C0.447793 4.33594 0.00012597 3.88812 0 3.33594V1C3.64613e-06 0.447718 0.447718 0 1 0H6.6123ZM12.0293 0C12.5816 0 13.0293 0.447718 13.0293 1V3.33594C13.0292 3.88811 12.5815 4.33594 12.0293 4.33594H10.0918C9.53978 4.33571 9.09192 3.88798 9.0918 3.33594V1C9.0918 0.447858 9.53971 0.000226738 10.0918 0H12.0293Z" fill="white" fillOpacity="0.88" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] min-w-px relative text-[#ffffffe0] text-[17px] text-center" data-node-id="I454:54005;51:175550;4:255">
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
    <div className="absolute content-stretch flex flex-col inset-0 items-center" data-name="Background Image" data-node-id="I118:316179;429:19880">
      <div className="bg-[#0a0b10] h-[389px] opacity-28 overflow-clip relative shrink-0 w-full" data-name="Hero Image" data-node-id="I118:316179;59:592321">
        <AnimatedGrid grid="nebulae">
          <img alt="Nebulae visual identity detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage} />
        </AnimatedGrid>
        <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#0a0b10] to-[90%]" data-name="gradient" data-node-id="I118:316179;59:592321;417:37389" />
      </div>
    </div>
  );
}

function TextTablet() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-center relative shrink-0 text-center w-full" data-name="Text" data-node-id="I118:316179;49:15034">
      <h2 className="block leading-[28px] relative shrink-0 text-[#e54397] text-[19px] w-full" data-node-id="I118:316179;24:82920">
        Nebulae Software
      </h2>
      <h1 className="block leading-[60px] max-w-[792px] relative shrink-0 text-[#ffffffe0] text-[57px] w-full" data-node-id="I118:316179;24:82919">
        Cloud software partner branded for startup transformation
      </h1>
    </div>
  );
}

function HeadlinesTablet() {
  return (
    <div className="relative shrink-0 w-full" data-name="Headlines" data-node-id="I118:316179;24:82739">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-center px-[var(--site-margin)] relative size-full">
          <TextTablet />
          <ProjectFacts project="nebulae" />
        </div>
      </div>
    </div>
  );
}

function TopTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[64px] items-center pb-[88px] pt-[216px] relative shrink-0 w-full z-[2]" data-name="Top" data-node-id="I118:316179;58:565118">
      <BackgroundImageTablet />
      <HeadlinesTablet />
    </div>
  );
}

function NumberTablet() {
  return (
    <div className="bg-[#e54397] content-stretch flex items-center justify-center relative rounded-xl shrink-0 size-[29px]" data-name="Number" data-node-id="I118:316179;67:1284753;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#0a0b10] text-[14px] whitespace-nowrap" data-node-id="I118:316179;67:1284753;68:6578">
        1
      </p>
    </div>
  );
}

function ContentTablet() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I118:316179;67:1284753;79:45637">
      <NumberTablet />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] min-w-px relative text-[#ffffffe0] text-[17px]" data-node-id="I118:316179;67:1284753;67:1284633">
        Position Nebulae as a trusted partner for cloud growth
      </p>
    </div>
  );
}

function NumberTablet1() {
  return (
    <div className="bg-[#e54397] content-stretch flex items-center justify-center relative rounded-xl shrink-0 size-[29px]" data-name="Number" data-node-id="I118:316179;67:1284822;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#0a0b10] text-[14px] whitespace-nowrap" data-node-id="I118:316179;67:1284822;68:6578">
        2
      </p>
    </div>
  );
}

function ContentTablet1() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I118:316179;67:1284822;79:45637">
      <NumberTablet1 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] min-w-px relative text-[#ffffffe0] text-[17px]" data-node-id="I118:316179;67:1284822;67:1284633">
        Appeal to startups without losing enterprise credibility
      </p>
    </div>
  );
}

function NumberTablet2() {
  return (
    <div className="bg-[#e54397] content-stretch flex items-center justify-center relative rounded-xl shrink-0 size-[29px]" data-name="Number" data-node-id="I118:316179;67:1284870;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#0a0b10] text-[14px] whitespace-nowrap" data-node-id="I118:316179;67:1284870;68:6578">
        3
      </p>
    </div>
  );
}

function ContentTablet2() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I118:316179;67:1284870;79:45637">
      <NumberTablet2 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] min-w-px relative text-[#ffffffe0] text-[17px]" data-node-id="I118:316179;67:1284870;67:1284633">
        Translate technical complexity into a clear, cohesive identity
      </p>
    </div>
  );
}

function ListTablet() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[640px] relative shrink-0 w-full" data-name="List" data-node-id="I118:316179;68:43725">
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I118:316179;67:1284753">
        <div className="flex flex-col justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[16px] items-start justify-center max-w-[inherit] pt-[16px] relative size-full">
            <ContentTablet />
            <div className="bg-[#ffffffe0] h-(--line) opacity-18 relative shrink-0 w-full" data-name="Border" data-node-id="I118:316179;67:1284753;79:45843" />
          </div>
        </div>
      </div>
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I118:316179;67:1284822">
        <div className="flex flex-col justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[16px] items-start justify-center max-w-[inherit] pt-[16px] relative size-full">
            <ContentTablet1 />
            <div className="bg-[#ffffffe0] h-(--line) opacity-18 relative shrink-0 w-full" data-name="Border" data-node-id="I118:316179;67:1284822;79:45843" />
          </div>
        </div>
      </div>
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I118:316179;67:1284870">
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
    <div className="relative shrink-0 w-full z-[1]" data-name="Container" data-node-id="I118:316179;68:6790">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-center px-[var(--site-margin)] relative size-full">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[32px] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I118:316179;51:86342">
            Technical credibility is hard to communicate, and Nebulae Software is changing that for the startup world. This Microsoft-focused partner helps startups and growing companies build future-ready cloud solutions with speed and confidence. I led the brand and art direction that made that trust visible without losing technical edge.
          </p>
          <ListTablet />
        </div>
      </div>
    </div>
  );
}

function DetailHeaderTablet() {
  return (
    <div className="relative shrink-0 w-full z-[4]" data-name="Detail Header" data-node-id="118:316179">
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
    <div className="content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[496px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I118:316181;172:65869">
      <h2 className="block leading-[27px] relative shrink-0 text-[#e54397] text-[17px] w-full" data-node-id="I118:316181;50:48282">
        Identity
      </h2>
      <h3 className="block leading-[40px] relative shrink-0 text-[#ffffffe0] text-[36px] w-full" data-node-id="I118:316181;50:48283">
        A <Highlight color="var(--nebulae-electric-pink)">galactic</Highlight> visual identity for modern systems
      </h3>
    </div>
  );
}

function ContainerTablet1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I120:317867;80:63008">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[#ffffffe0] text-[25px] w-full" data-node-id="I120:317867;80:63009">
        Space
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] max-w-[112px] relative shrink-0 text-[#ffffffb8] text-[13px] w-full" data-node-id="I120:317867;80:63010">
        Scientific and expansible
      </p>
    </div>
  );
}

function ItemTablet() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-center max-w-[164px] min-w-px relative" data-name="Item" data-node-id="I120:317867;80:63006">
      <div className="relative shrink-0 size-[104px]" data-name="Img" data-node-id="I120:317867;80:63007">
        <ConceptIcon name="space" />
      </div>
      <ContainerTablet1 />
    </div>
  );
}

function AddContainerTablet() {
  return (
    <div className="h-[62px] relative shrink-0 w-[24px]" data-name="Add Container" data-node-id="I120:317867;101:91023">
      <svg className="absolute block inset-0 size-full" fill="none" height="62" preserveAspectRatio="none" viewBox="0 0 24 62" width="24">
        <g>
          <path d="M9.51495 62V52.4956H0V47.4779H9.51495V38H14.5382V47.4779H24V52.4956H14.5382V62H9.51495Z" fill="white" fillOpacity="0.88" opacity="0.24" />
        </g>
      </svg>
    </div>
  );
}

function ContainerTablet2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I120:317867;80:63015">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[#ffffffe0] text-[25px] w-full" data-node-id="I120:317867;80:63016">
        Coding
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] max-w-[112px] relative shrink-0 text-[#ffffffb8] text-[13px] w-full" data-node-id="I120:317867;80:63017">
        Logical and mechanical
      </p>
    </div>
  );
}

function ItemTablet1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-center max-w-[164px] min-w-px relative" data-name="Item" data-node-id="I120:317867;80:63013">
      <div className="relative shrink-0 size-[104px]" data-name="Img" data-node-id="I120:317867;80:63014">
        <ConceptIcon name="coding" />
      </div>
      <ContainerTablet2 />
    </div>
  );
}

function AddContainerTablet1() {
  return (
    <div className="h-[62px] relative shrink-0 w-[24px]" data-name="Add Container" data-node-id="I120:317867;101:91117">
      <svg className="absolute block inset-0 size-full" fill="none" height="62" preserveAspectRatio="none" viewBox="0 0 24 62" width="24">
        <g>
          <path d="M9.51495 62V52.4956H0V47.4779H9.51495V38H14.5382V47.4779H24V52.4956H14.5382V62H9.51495Z" fill="white" fillOpacity="0.88" opacity="0.24" />
        </g>
      </svg>
    </div>
  );
}

function ContainerTablet3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I120:317867;80:63022">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[#ffffffe0] text-[25px] w-full" data-node-id="I120:317867;80:63023">
        Digital
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] max-w-[112px] relative shrink-0 text-[#ffffffb8] text-[13px] w-full" data-node-id="I120:317867;80:63024">
        Artificial and technological
      </p>
    </div>
  );
}

function ItemTablet2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-center max-w-[164px] min-w-px relative" data-name="Item" data-node-id="I120:317867;80:63020">
      <div className="relative shrink-0 size-[104px]" data-name="Img" data-node-id="I120:317867;80:63021">
        <ConceptIcon name="digital" />
      </div>
      <ContainerTablet3 />
    </div>
  );
}

function ContextTablet() {
  return (
    <div className="relative shrink-0 w-full" data-name="Context" data-node-id="118:316182">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[28px] px-[var(--site-margin)] relative size-full">
          <div className="relative shrink-0 w-full" data-name="Concept" data-node-id="120:317867">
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

function ContainerTablet4() {
  return (
    <div className="bg-[#131320] content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container" data-node-id="122:3826">
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316191">
        <img alt="A collection of vibrant Nebulae Software business cards in pink and black with names and details." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg3} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316188">
        <img alt="Nebulae Software branding materials in vibrant pink and dark themes, featuring business cards." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg4} />
      </div>
    </div>
  );
}

function IdentityTablet() {
  return (
    <section className="bg-[#131320] content-stretch flex flex-col items-center justify-center relative shrink-0 w-full z-[3]" data-name="Identity" data-node-id="118:316180">
      <div className="relative shrink-0 w-full" data-name="Section Header" data-node-id="118:316181">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[48px] items-center justify-center pb-[32px] pt-[104px] px-[var(--site-margin)] relative size-full">
            <HeaderTablet />
            <p className="font-['Manrope:Regular',sans-serif] font-[550] leading-[32px] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I118:316181;172:65781">
              The identity blends coding and science through a spiral nebula of curly brackets, expressing technical structure. Monospaced typography reinforces its software development link while the dynamic palette of dark tech tones and warm accents helps Nebulae stand out consistently in proposals and pitch decks.
            </p>
          </div>
        </div>
      </div>
      <ContextTablet />
      <Compare
        zoom={1.62}
        action="Go from the construction of the logo to the finished logo"
        label="Nebulae Software logo, with its construction grid on one side and the finished logo on the other."
        className="aspect-[1680/1080] relative shrink-0 w-full"
        before={<NebulaeLogoConstruction />}
        after={<NebulaeLogoFinished />}
      />
      <StyleGuide guide={nebulaeGuide} />
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316185">
        <img alt="Collage of Nebulae Software logo designs, featuring a bold pink logo on contrasting backgrounds." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg1} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316186">
        <img alt="Close-up of a digital design with vibrant pink and dark graphics for Nebulae Software branding." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg2} />
      </div>
      <ContainerTablet4 />
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316189">
        <img alt="A background design featuring the Nebulae Software logo in black on pink and dark blue sections." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg5} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316190">
        <img alt="Nebulae Software logo with a pink abstract symbol and modern typography on a dark grid background." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg6} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="120:317730">
        <img alt="A model wears a stylish t-shirt featuring a vibrant pink design and the logo of Nebulae Software." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg7} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="120:317736">
        <img alt="Flat lay of colorful t-shirts with the Nebulae Software logo on different backgrounds." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg8} />
      </div>
    </section>
  );
}

function HeaderTablet1() {
  return (
    <div className="content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[496px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I118:316210;67:1270184;172:65869">
      <h2 className="block leading-[27px] relative shrink-0 text-[#e54397] text-[17px] w-full" data-node-id="I118:316210;67:1270184;50:48282">
        Results
      </h2>
      <h3 className="block leading-[40px] relative shrink-0 text-[#ffffffe0] text-[36px] w-full" data-node-id="I118:316210;67:1270184;50:48283">
        From visual identity to a platform for <Highlight color="var(--nebulae-electric-pink)">growth</Highlight>
      </h3>
    </div>
  );
}

function TextTablet1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center max-w-[1030px] relative shrink-0 w-full" data-name="Text" data-node-id="I118:316210;67:1270106;48:42580">
      <div aria-hidden className="h-[19px] relative shrink-0 w-[24px]" data-name="Symbol" data-node-id="I118:316210;67:1270106;48:42582">
        <svg className="absolute block inset-0 size-full" fill="none" height="19" preserveAspectRatio="none" viewBox="0 0 24 19" width="24">
          <path d="M10.874 0L5.79088 8.6C7.12064 8.73333 8.21448 9.28889 9.07239 10.2667C9.93029 11.2444 10.3592 12.4222 10.3592 13.8C10.3592 15.3111 9.86595 16.5556 8.87935 17.5333C7.89276 18.5111 6.69169 19 5.27614 19C3.7748 19 2.50938 18.5111 1.47989 17.5333C0.493298 16.5556 0 15.2444 0 13.6C0 12.1333 0.514745 10.4889 1.54424 8.66667C2.57373 6.8 4.2681 4.13333 6.62735 0.666666L7.14209 0H10.874ZM24 0L18.9169 8.6C20.2466 8.73333 21.3405 9.28889 22.1984 10.2667C23.0992 11.2444 23.5496 12.4222 23.5496 13.8C23.5496 15.3111 23.0563 16.5556 22.0697 17.5333C21.0831 18.5111 19.8606 19 18.4021 19C16.9437 19 15.6997 18.5111 14.6702 17.5333C13.6407 16.5556 13.126 15.2444 13.126 13.6C13.126 12.1333 13.6407 10.4889 14.6702 8.66667C15.7426 6.8 17.4584 4.13333 19.8177 0.666666L20.2681 0H24Z" fill="#e54397" />
        </svg>
      </div>
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[52px] min-w-full relative shrink-0 text-[#ffffffe0] text-[48px] text-center w-[min-content]" data-node-id="I118:316210;67:1270106;48:42585">
        The identity gave us credibility in client meetings. When we walk into pitches, the brand tells the story before we speak.
      </p>
    </div>
  );
}

function AuthorPictureTablet() {
  return (
    <div className="bg-[#e54397] overflow-clip relative rounded-full shrink-0 size-[96px]" data-name="Author Picture" data-node-id="I118:316210;67:1270106;48:43384">
      <img alt="Jorge Galrito profile picture." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAuthorPicture} />
    </div>
  );
}

function ProfileTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center justify-center relative shrink-0 w-full" data-name="Profile" data-node-id="I118:316210;67:1270106;48:42587">
      <QuoteEcho><AuthorPictureTablet /></QuoteEcho>
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[32px] min-w-full relative shrink-0 text-[#e54397] text-[25px] text-center w-[min-content]" role="presentation" data-node-id="I118:316210;67:1270106;48:42589">
        Jorge Galrito
      </p>
    </div>
  );
}

function AuthorTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-center justify-center relative shrink-0 w-full" data-name="Author" data-node-id="I118:316210;67:1270106;48:42586">
      <ProfileTablet />
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] max-w-[300px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center w-full" data-node-id="I118:316210;67:1270106;48:42590">
        Founder and CEO at Nebulae Software
      </p>
    </div>
  );
}

function FinalMarkerTablet() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[640px] relative shrink-0 w-full" data-name="FinalMarker" data-node-id="I118:316210;201:22803">
      <div className="bg-[#e54397] h-(--line) relative rounded-xs shrink-0 w-[24px]" data-name="Divider" data-node-id="I118:316210;201:22774" />
    </div>
  );
}

function EndTablet() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="End" data-node-id="I118:316210;231:39188">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center px-[var(--site-margin)] relative size-full">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[32px] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I118:316210;70:83132">
            The identity positions Nebulae as both visually distinctive and technically credible. By balancing startup energy with enterprise structure, the brand speaks confidently to both audiences in proposals and pitches, positioning cloud solutions as innovative yet reliable.
          </p>
          <FinalMarkerTablet />
        </div>
      </div>
    </div>
  );
}

function DetailOutcomesTablet() {
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="Detail Outcomes" data-node-id="118:316210">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[32px] isolate items-center pb-[104px] relative size-full">
          <div className="relative shrink-0 w-full z-[5]" data-name="Section Header" data-node-id="I118:316210;67:1270184">
            <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[48px] items-center justify-center pt-[104px] px-[var(--site-margin)] relative size-full">
                <HeaderTablet1 />
                <p className="font-['Manrope:Regular',sans-serif] font-[550] leading-[32px] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I118:316210;67:1270184;172:65781">{`Nebulae Software's visual identity unified the consulting brand across pitch decks, business proposals, and marketing materials. The symbol and monospaced typography give the team a distinctive presence when presenting cloud solutions to clients with confidence.`}</p>
              </div>
            </div>
          </div>
          <div className="relative shrink-0 w-full z-[2]" data-name="Citation" data-node-id="I118:316210;67:1270106">
            <div className="flex flex-col items-center justify-center size-full">
              <div className="content-stretch flex flex-col gap-[24px] items-center justify-center px-[var(--site-margin)] py-[16px] relative size-full">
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
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Title" data-node-id="I195:315763;187:99040">
      <h3 className="block leading-[27px] relative shrink-0 text-[#5597fc] text-[17px] w-full" data-node-id="I195:315763;13:7656">{`Slägen & Zonen`}</h3>
      <h4 className="block leading-[52px] max-w-[624px] relative shrink-0 text-[#ffffffe0] text-[48px] w-full" data-node-id="I195:315763;13:7657">
        Bespoke tailoring reborn as modern executive menswear
      </h4>
    </div>
  );
}

function HeaderTablet2() {
  return (
    <div className="max-w-[624px] relative shrink-0 w-full" data-name="Header" data-node-id="I195:315763;13:7655">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[inherit] pt-[16px] px-[16px] relative size-full">
          <TitleTablet />
          <ProjectScope project="slagen" />
        </div>
      </div>
    </div>
  );
}

function ButtonMaskTablet() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full z-[2]" data-name="ButtonMask" data-node-id="I195:315763;201:19996">
      <div className="bg-[#5597fc] h-[48px] relative rounded-button shrink-0 w-full" data-name="Button/Primary" data-node-id="I195:315763;13:7671">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[32px] relative size-full">
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[#090c10] text-[17px] text-center whitespace-nowrap" data-node-id="I195:315763;13:7671;52:155568">
              Meet the brand
            </p>
            <ButtonArrow color="#090C10" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ImageContainerTablet() {
  return (
    <div className="h-[300px] relative shrink-0 w-full" data-name="Image Container" data-node-id="I195:315763;203:38102">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-end p-[16px] relative size-full">
          <div className="absolute bg-[#090c10] inset-0 overflow-clip z-[1]" data-name="Hero Image" data-node-id="I195:315763;60:726019">
            <AnimatedGrid grid="slagen">
              <img alt="Slagen and Zonen branding detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage1} />
            </AnimatedGrid>
            <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#090c10] to-[90%]" data-name="gradient" data-node-id="I195:315763;60:726019;417:37403" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContainerTablet5() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip relative rounded-xl shrink-0 w-full z-[3]" data-name="Container" data-node-id="I195:315763;190:81801">
      <ImageContainerTablet />
      <HeaderTablet2 />
      <ButtonMaskTablet />
    </div>
  );
}

function CardTablet() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pt-[16px] relative shrink-0 w-full z-[1]" data-name="Card" data-node-id="I195:315763;231:27304">
      <ContainerTablet5 />
      <div className="absolute inset-0 opacity-8 rounded-xl z-[2]" data-name="Stroke" data-node-id="I195:315763;111:255027">
        <div aria-hidden className="absolute border-(length:--line) border-[#5597fc] border-solid inset-0 pointer-events-none rounded-xl" />
      </div>
      <div className="absolute bg-[#131820] inset-0 rounded-xl z-[1]" data-name="Background" data-node-id="I195:315763;111:255026" />
    </div>
  );
}

function CaseStudyCardTablet() {
  return (
    <a className="cursor-pointer max-w-[1000px] relative rounded-xl shrink-0 w-full z-[1]" href="/slagen-and-zonen" target="_self" data-name="Case Study Card" data-node-id="195:315763">
      <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center max-w-[inherit] pb-[32px] px-[var(--site-margin)] relative size-full">
          <CardTablet />
        </div>
      </div>
    </a>
  );
}

function TabletTablet() {
  return (
    <div className="bg-[#0a0b10] content-stretch flex flex-col isolate items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-118_316177" data-height="7316.85693359375" data-name="Tablet" data-node-id="118:316177" data-width="720">
      <NavigationTablet />
      <main id="main-content" className="content-stretch flex flex-col items-center outline-none shrink-0 w-full" tabIndex={-1}>
        <DetailHeaderTablet />
        <IdentityTablet />
        <DetailOutcomesTablet />
        <CaseStudyCardTablet />
      </main>
    </div>
  );
}

function NavigationLaptop() {
  return (
    <nav className="fixed left-0 top-0 z-[5]" data-name="Navigation" data-node-id="454:54004">
      <div className="content-stretch flex items-start p-[40px] relative size-full">
        <a className="backdrop-blur-[12px] bg-[#242424cc] cursor-pointer h-[48px] min-w-[48px] relative rounded-button-secondary shrink-0" href="/" target="_self" data-name="Button/Secondary" data-node-id="I454:54004;51:175550">
          <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
            <div className="content-stretch flex gap-[12px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
              <div className="relative shrink-0 size-[16px]" data-name="Icon" data-node-id="I454:54004;51:175550;29:284185">
                <div className="absolute flex inset-[11.72%_3.46%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I454:54004;51:175550;29:284185;2039:17497">
                  <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="relative size-full" data-name="Union">
                      <svg className="absolute block inset-0 size-full" fill="none" height="12.25" preserveAspectRatio="none" viewBox="0 0 14.8916 12.25" width="14.8916">
                        <path d="M3.5 7.29492C4.05226 7.29492 4.49996 7.74267 4.5 8.29492V11.25C4.5 11.8023 4.05228 12.25 3.5 12.25H1C0.447715 12.25 -4.38479e-08 11.8023 0 11.25V8.29492C3.67058e-05 7.74267 0.447738 7.29492 1 7.29492H3.5ZM13.8916 7.29492C14.4436 7.29519 14.8916 7.74283 14.8916 8.29492V11.25C14.8916 11.8023 14.4429 12.25 13.8906 12.25H7.19141C6.63912 12.25 6.19141 11.8023 6.19141 11.25V8.29492C6.19144 7.74267 6.63914 7.29492 7.19141 7.29492H13.8916ZM7.7002 0C8.25235 0.000155085 8.70019 0.447813 8.7002 1V3.95508C8.7002 4.50727 8.25235 4.95492 7.7002 4.95508H1C0.447715 4.95508 0 4.50736 0 3.95508V1C3.46142e-06 0.447718 0.447717 0 1 0H7.7002ZM13.8906 0C14.4429 0 14.8906 0.447718 14.8906 1V3.95508C14.8906 4.50736 14.4429 4.95508 13.8906 4.95508H11.3906C10.8385 4.95486 10.3906 4.50723 10.3906 3.95508V1C10.3906 0.44785 10.8385 0.000214349 11.3906 0H13.8906Z" fill="white" fillOpacity="0.88" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px] text-center" data-node-id="I454:54004;51:175550;4:255">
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
    <div className="absolute content-stretch flex flex-col inset-0 items-center" data-name="Background Image" data-node-id="I118:316143;429:19880">
      <div className="bg-[#0a0b10] h-[389px] opacity-28 overflow-clip relative shrink-0 w-full" data-name="Hero Image" data-node-id="I118:316143;59:592321">
        <AnimatedGrid grid="nebulae">
          <img alt="Nebulae visual identity detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage} />
        </AnimatedGrid>
        <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#0a0b10] to-[90%]" data-name="gradient" data-node-id="I118:316143;59:592321;417:37389" />
      </div>
    </div>
  );
}

function TextLaptop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-center relative shrink-0 text-center w-full" data-name="Text" data-node-id="I118:316143;49:15034">
      <h2 className="block leading-[31px] relative shrink-0 text-[#e54397] text-[23px] w-full" data-node-id="I118:316143;24:82920">
        Nebulae Software
      </h2>
      <h1 className="block leading-[72px] max-w-[860px] relative shrink-0 text-[#ffffffe0] text-[68px] w-full" data-node-id="I118:316143;24:82919">
        Cloud software partner branded for startup transformation
      </h1>
    </div>
  );
}

function HeadlinesLaptop() {
  return (
    <div className="relative shrink-0 w-full" data-name="Headlines" data-node-id="I118:316143;24:82739">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-center px-[40px] relative size-full">
          <TextLaptop />
          <ProjectFacts project="nebulae" />
        </div>
      </div>
    </div>
  );
}

function TopLaptop() {
  return (
    <div className="content-stretch flex flex-col gap-[104px] items-center pb-[112px] pt-[224px] relative shrink-0 w-full z-[2]" data-name="Top" data-node-id="I118:316143;58:565118">
      <BackgroundImageLaptop />
      <HeadlinesLaptop />
    </div>
  );
}

function NumberLaptop() {
  return (
    <div className="bg-[#e54397] content-stretch flex items-center justify-center relative rounded-xl shrink-0 size-[32px]" data-name="Number" data-node-id="I118:316143;67:1284753;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#0a0b10] text-[16px] whitespace-nowrap" data-node-id="I118:316143;67:1284753;68:6578">
        1
      </p>
    </div>
  );
}

function ContentLaptop() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I118:316143;67:1284753;79:45637">
      <NumberLaptop />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px]" data-node-id="I118:316143;67:1284753;67:1284633">
        Position Nebulae as a trusted partner for cloud growth
      </p>
    </div>
  );
}

function NumberLaptop1() {
  return (
    <div className="bg-[#e54397] content-stretch flex items-center justify-center relative rounded-xl shrink-0 size-[32px]" data-name="Number" data-node-id="I118:316143;67:1284822;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#0a0b10] text-[16px] whitespace-nowrap" data-node-id="I118:316143;67:1284822;68:6578">
        2
      </p>
    </div>
  );
}

function ContentLaptop1() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I118:316143;67:1284822;79:45637">
      <NumberLaptop1 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px]" data-node-id="I118:316143;67:1284822;67:1284633">
        Appeal to startups without losing enterprise credibility
      </p>
    </div>
  );
}

function NumberLaptop2() {
  return (
    <div className="bg-[#e54397] content-stretch flex items-center justify-center relative rounded-xl shrink-0 size-[32px]" data-name="Number" data-node-id="I118:316143;67:1284870;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#0a0b10] text-[16px] whitespace-nowrap" data-node-id="I118:316143;67:1284870;68:6578">
        3
      </p>
    </div>
  );
}

function ContentLaptop2() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I118:316143;67:1284870;79:45637">
      <NumberLaptop2 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px]" data-node-id="I118:316143;67:1284870;67:1284633">
        Translate technical complexity into a clear, cohesive identity
      </p>
    </div>
  );
}

function ListLaptop() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[720px] relative shrink-0 w-full" data-name="List" data-node-id="I118:316143;68:43725">
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I118:316143;67:1284753">
        <div className="flex flex-col justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[24px] items-start justify-center max-w-[inherit] pt-[24px] relative size-full">
            <ContentLaptop />
            <div className="bg-[#ffffffe0] h-(--line) opacity-18 relative shrink-0 w-full" data-name="Border" data-node-id="I118:316143;67:1284753;79:45843" />
          </div>
        </div>
      </div>
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I118:316143;67:1284822">
        <div className="flex flex-col justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[24px] items-start justify-center max-w-[inherit] pt-[24px] relative size-full">
            <ContentLaptop1 />
            <div className="bg-[#ffffffe0] h-(--line) opacity-18 relative shrink-0 w-full" data-name="Border" data-node-id="I118:316143;67:1284822;79:45843" />
          </div>
        </div>
      </div>
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I118:316143;67:1284870">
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
    <div className="relative shrink-0 w-full z-[1]" data-name="Container" data-node-id="I118:316143;68:6790">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-center px-[40px] relative size-full">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[33px] max-w-[720px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I118:316143;51:86342">
            Technical credibility is hard to communicate, and Nebulae Software is changing that for the startup world. This Microsoft-focused partner helps startups and growing companies build future-ready cloud solutions with speed and confidence. I led the brand and art direction that made that trust visible without losing technical edge.
          </p>
          <ListLaptop />
        </div>
      </div>
    </div>
  );
}

function DetailHeaderLaptop() {
  return (
    <div className="relative shrink-0 w-full z-[4]" data-name="Detail Header" data-node-id="118:316143">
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
    <div className="content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[608px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I118:316145;172:65869">
      <h2 className="block leading-[26px] relative shrink-0 text-[#e54397] text-[18px] w-full" data-node-id="I118:316145;50:48282">
        Identity
      </h2>
      <h3 className="block leading-[50px] relative shrink-0 text-[#ffffffe0] text-[45px] w-full" data-node-id="I118:316145;50:48283">
        A <Highlight color="var(--nebulae-electric-pink)">galactic</Highlight> visual identity for modern systems
      </h3>
    </div>
  );
}

function ContainerLaptop1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I120:317866;80:63008">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[51px] relative shrink-0 text-[#ffffffe0] text-[33px] w-full" data-node-id="I120:317866;80:63009">
        Space
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] max-w-[220px] relative shrink-0 text-[#ffffffb8] text-[15px] w-full" data-node-id="I120:317866;80:63010">
        Scientific and expansible
      </p>
    </div>
  );
}

function ItemLaptop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-center max-w-[292px] min-w-px relative" data-name="Item" data-node-id="I120:317866;80:63006">
      <div className="relative shrink-0 size-[184px]" data-name="Img" data-node-id="I120:317866;80:63007">
        <ConceptIcon name="space" />
      </div>
      <ContainerLaptop1 />
    </div>
  );
}

function AddContainerLaptop() {
  return (
    <div className="h-[104px] relative shrink-0 w-[32px]" data-name="Add Container" data-node-id="I120:317866;101:91023">
      <svg className="absolute block inset-0 size-full" fill="none" height="104" preserveAspectRatio="none" viewBox="0 0 32 104" width="32">
        <g>
          <path d="M12.6866 104V91.3274H0V84.6372H12.6866V72H19.3843V84.6372H32V91.3274H19.3843V104H12.6866Z" fill="white" fillOpacity="0.88" opacity="0.24" />
        </g>
      </svg>
    </div>
  );
}

function ContainerLaptop2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I120:317866;80:63015">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[51px] relative shrink-0 text-[#ffffffe0] text-[33px] w-full" data-node-id="I120:317866;80:63016">
        Coding
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] max-w-[220px] relative shrink-0 text-[#ffffffb8] text-[15px] w-full" data-node-id="I120:317866;80:63017">
        Logical and mechanical
      </p>
    </div>
  );
}

function ItemLaptop1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-center max-w-[292px] min-w-px relative" data-name="Item" data-node-id="I120:317866;80:63013">
      <div className="relative shrink-0 size-[184px]" data-name="Img" data-node-id="I120:317866;80:63014">
        <ConceptIcon name="coding" />
      </div>
      <ContainerLaptop2 />
    </div>
  );
}

function AddContainerLaptop1() {
  return (
    <div className="h-[104px] relative shrink-0 w-[32px]" data-name="Add Container" data-node-id="I120:317866;101:91117">
      <svg className="absolute block inset-0 size-full" fill="none" height="104" preserveAspectRatio="none" viewBox="0 0 32 104" width="32">
        <g>
          <path d="M12.6866 104V91.3274H0V84.6372H12.6866V72H19.3843V84.6372H32V91.3274H19.3843V104H12.6866Z" fill="white" fillOpacity="0.88" opacity="0.24" />
        </g>
      </svg>
    </div>
  );
}

function ContainerLaptop3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I120:317866;80:63022">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[51px] relative shrink-0 text-[#ffffffe0] text-[33px] w-full" data-node-id="I120:317866;80:63023">
        Digital
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] max-w-[220px] relative shrink-0 text-[#ffffffb8] text-[15px] w-full" data-node-id="I120:317866;80:63024">
        Artificial and technological
      </p>
    </div>
  );
}

function ItemLaptop2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-center max-w-[292px] min-w-px relative" data-name="Item" data-node-id="I120:317866;80:63020">
      <div className="relative shrink-0 size-[184px]" data-name="Img" data-node-id="I120:317866;80:63021">
        <ConceptIcon name="digital" />
      </div>
      <ContainerLaptop3 />
    </div>
  );
}

function ContextLaptop() {
  return (
    <div className="relative shrink-0 w-full" data-name="Context" data-node-id="118:316146">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[20px] px-[40px] relative size-full">
          <div className="relative shrink-0 w-full" data-name="Concept" data-node-id="120:317866">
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

function ContainerLaptop4() {
  return (
    <div className="bg-[#131320] content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container" data-node-id="122:3827">
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316151">
        <img alt="A collection of vibrant Nebulae Software business cards in pink and black with names and details." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg3} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316153">
        <img alt="Nebulae Software branding materials in vibrant pink and dark themes, featuring business cards." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg4} />
      </div>
    </div>
  );
}

function IdentityLaptop() {
  return (
    <section className="bg-[#131320] content-stretch flex flex-col items-center justify-center relative shrink-0 w-full z-[3]" data-name="Identity" data-node-id="118:316144">
      <div className="relative shrink-0 w-full" data-name="Section Header" data-node-id="118:316145">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[56px] items-center justify-center pb-[48px] pt-[144px] px-[40px] relative size-full">
            <HeaderLaptop />
            <p className="font-['Manrope:Regular',sans-serif] font-[550] leading-[33px] max-w-[720px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I118:316145;172:65781">
              The identity blends coding and science through a spiral nebula of curly brackets, expressing technical structure. Monospaced typography reinforces its software development link while the dynamic palette of dark tech tones and warm accents helps Nebulae stand out consistently in proposals and pitch decks.
            </p>
          </div>
        </div>
      </div>
      <ContextLaptop />
      <Compare
        zoom={1.62}
        action="Go from the construction of the logo to the finished logo"
        label="Nebulae Software logo, with its construction grid on one side and the finished logo on the other."
        className="aspect-[1680/1080] relative shrink-0 w-full"
        before={<NebulaeLogoConstruction />}
        after={<NebulaeLogoFinished />}
      />
      <StyleGuide guide={nebulaeGuide} />
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316149">
        <img alt="Collage of Nebulae Software logo designs, featuring a bold pink logo on contrasting backgrounds." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg1} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316150">
        <img alt="Close-up of a digital design with vibrant pink and dark graphics for Nebulae Software branding." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg2} />
      </div>
      <ContainerLaptop4 />
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316154">
        <img alt="A background design featuring the Nebulae Software logo in black on pink and dark blue sections." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg5} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316155">
        <img alt="Nebulae Software logo with a pink abstract symbol and modern typography on a dark grid background." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg6} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="120:317729">
        <img alt="A model wears a stylish t-shirt featuring a vibrant pink design and the logo of Nebulae Software." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg7} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="120:317735">
        <img alt="Flat lay of colorful t-shirts with the Nebulae Software logo on different backgrounds." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg8} />
      </div>
    </section>
  );
}

function HeaderLaptop1() {
  return (
    <div className="content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[608px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I118:316174;67:1270184;172:65869">
      <h2 className="block leading-[26px] relative shrink-0 text-[#e54397] text-[18px] w-full" data-node-id="I118:316174;67:1270184;50:48282">
        Results
      </h2>
      <h3 className="block leading-[50px] relative shrink-0 text-[#ffffffe0] text-[45px] w-full" data-node-id="I118:316174;67:1270184;50:48283">
        From visual identity to a platform for <Highlight color="var(--nebulae-electric-pink)">growth</Highlight>
      </h3>
    </div>
  );
}

function TextLaptop1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center max-w-[894px] relative shrink-0 w-full" data-name="Text" data-node-id="I118:316174;67:1270106;48:42580">
      <div aria-hidden className="h-[30px] relative shrink-0 w-[40px]" data-name="Symbol" data-node-id="I118:316174;67:1270106;48:42582">
        <svg className="absolute block inset-0 size-full" fill="none" height="30" preserveAspectRatio="none" viewBox="0 0 40 30" width="40">
          <path d="M18.1233 0L9.65147 13.5789C11.8677 13.7895 13.6908 14.6667 15.1206 16.2105C16.5505 17.7544 17.2654 19.614 17.2654 21.7895C17.2654 24.1754 16.4433 26.1404 14.7989 27.6842C13.1546 29.2281 11.1528 30 8.79357 30C6.29133 30 4.18231 29.2281 2.46649 27.6842C0.822164 26.1404 0 24.0702 0 21.4737C0 19.1579 0.857908 16.5614 2.57373 13.6842C4.28954 10.7368 7.11349 6.52632 11.0456 1.05263L11.9035 0H18.1233ZM40 0L31.5281 13.5789C33.7444 13.7895 35.5675 14.6667 36.9973 16.2105C38.4987 17.7544 39.2493 19.614 39.2493 21.7895C39.2493 24.1754 38.4272 26.1404 36.7828 27.6842C35.1385 29.2281 33.101 30 30.6702 30C28.2395 30 26.1662 29.2281 24.4504 27.6842C22.7346 26.1404 21.8767 24.0702 21.8767 21.4737C21.8767 19.1579 22.7346 16.5614 24.4504 13.6842C26.2377 10.7368 29.0974 6.52632 33.0295 1.05263L33.7802 0H40Z" fill="#e54397" />
        </svg>
      </div>
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[64px] min-w-full relative shrink-0 text-[#ffffffe0] text-[55px] text-center w-[min-content]" data-node-id="I118:316174;67:1270106;48:42585">
        The identity gave us credibility in client meetings. When we walk into pitches, the brand tells the story before we speak.
      </p>
    </div>
  );
}

function AuthorPictureLaptop() {
  return (
    <div className="bg-[#e54397] overflow-clip relative rounded-full shrink-0 size-[120px]" data-name="Author Picture" data-node-id="I118:316174;67:1270106;48:43384">
      <img alt="Jorge Galrito profile picture." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAuthorPicture} />
    </div>
  );
}

function ProfileLaptop() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center justify-center mb-[-3px] relative shrink-0 w-full" data-name="Profile" data-node-id="I118:316174;67:1270106;48:42587">
      <QuoteEcho><AuthorPictureLaptop /></QuoteEcho>
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[51px] min-w-full relative shrink-0 text-[#e54397] text-[33px] text-center w-[min-content]" role="presentation" data-node-id="I118:316174;67:1270106;48:42589">
        Jorge Galrito
      </p>
    </div>
  );
}

function AuthorLaptop() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="Author" data-node-id="I118:316174;67:1270106;48:42586">
      <ProfileLaptop />
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] max-w-[300px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center w-full" data-node-id="I118:316174;67:1270106;48:42590">
        Founder and CEO at Nebulae Software
      </p>
    </div>
  );
}

function FinalMarkerLaptop() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[720px] relative shrink-0 w-full" data-name="FinalMarker" data-node-id="I118:316174;201:22803">
      <div className="bg-[#e54397] h-(--line) relative rounded-xs shrink-0 w-[24px]" data-name="Divider" data-node-id="I118:316174;201:22774" />
    </div>
  );
}

function EndLaptop() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="End" data-node-id="I118:316174;231:39188">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center px-[40px] relative size-full">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[33px] max-w-[720px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I118:316174;70:83132">
            The identity positions Nebulae as both visually distinctive and technically credible. By balancing startup energy with enterprise structure, the brand speaks confidently to both audiences in proposals and pitches, positioning cloud solutions as innovative yet reliable.
          </p>
          <FinalMarkerLaptop />
        </div>
      </div>
    </div>
  );
}

function DetailOutcomesLaptop() {
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="Detail Outcomes" data-node-id="118:316174">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[48px] isolate items-center pb-[144px] relative size-full">
          <div className="relative shrink-0 w-full z-[5]" data-name="Section Header" data-node-id="I118:316174;67:1270184">
            <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[56px] items-center justify-center pt-[144px] px-[40px] relative size-full">
                <HeaderLaptop1 />
                <p className="font-['Manrope:Regular',sans-serif] font-[550] leading-[33px] max-w-[720px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I118:316174;67:1270184;172:65781">{`Nebulae Software's visual identity unified the consulting brand across pitch decks, business proposals, and marketing materials. The symbol and monospaced typography give the team a distinctive presence when presenting cloud solutions to clients with confidence.`}</p>
              </div>
            </div>
          </div>
          <div className="relative shrink-0 w-full z-[2]" data-name="Citation" data-node-id="I118:316174;67:1270106">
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
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[408px] items-start min-w-px overflow-hidden pb-[72px] relative rounded-button" data-name="Image Container" data-node-id="I195:315762;161:24720">
      <div className="absolute bg-[#090c10] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I195:315762;161:26522">
        <AnimatedGrid grid="slagen">
          <img alt="Slagen and Zonen branding detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage1} />
        </AnimatedGrid>
      </div>
    </div>
  );
}

function TitleLaptop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I195:315762;187:98994">
      <h3 className="block leading-[26px] relative shrink-0 text-[#5597fc] text-[18px] whitespace-nowrap" data-node-id="I195:315762;23:3011">{`Slägen & Zonen`}</h3>
      <h4 className="block leading-[64px] max-w-[820px] min-w-full relative shrink-0 text-[#ffffffe0] text-[55px] w-[min-content]" data-node-id="I195:315762;1:61">
        Bespoke tailoring reborn as modern executive menswear
      </h4>
    </div>
  );
}

function HeaderLaptop2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[820px] relative shrink-0 w-full" data-name="Header" data-node-id="I195:315762;4:215">
      <TitleLaptop />
      <ProjectScope project="slagen" />
    </div>
  );
}

function ButtonMaskLaptop() {
  return (
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-hidden relative rounded-button shrink-0" data-name="ButtonMask" data-node-id="I195:315762;163:51263">
      <div className="bg-[#5597fc] h-[48px] relative rounded-button shrink-0" data-name="Button/Primary" data-node-id="I195:315762;6:661">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[32px] relative size-full">
            <div className="absolute bg-[#5597fc] inset-0 rounded-button" data-name="Background" data-node-id="I195:315762;6:661;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#131820] text-[18px] text-center whitespace-nowrap" data-node-id="I195:315762;6:661;52:155568">
              Meet the brand
            </p>
            <ButtonArrow color="#131820" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentLaptop3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[408px] min-w-[640px] relative" data-name="Content" data-node-id="I195:315762;1:59">
      <HeaderLaptop2 />
      <ButtonMaskLaptop />
    </div>
  );
}

function ContainerLaptop5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[72px] items-center justify-center max-w-[1200px] min-w-px relative z-[2]" data-name="Container" data-node-id="I195:315762;190:81417">
      <ImageContainerLaptop />
      <ContentLaptop3 />
    </div>
  );
}

function CaseStudyCardLaptop() {
  return (
    <a className="cursor-pointer relative rounded-xl shrink-0 w-full z-[1]" href="/slagen-and-zonen" target="_self" data-name="Case Study Card" data-node-id="195:315762">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex isolate items-start justify-center px-[64px] py-[var(--section-space)] relative size-full">
          <ContainerLaptop5 />
          <div className="absolute bg-[#131820] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I195:315762;111:252952" />
        </div>
      </div>
    </a>
  );
}

function LaptopLaptop() {
  return (
    <div className="bg-[#0a0b10] content-stretch flex flex-col isolate items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-118_316141" data-height="10042.857421875" data-name="Laptop" data-node-id="118:316141" data-width="1140">
      <NavigationLaptop />
      <main id="main-content" className="content-stretch flex flex-col items-center outline-none shrink-0 w-full" tabIndex={-1}>
        <DetailHeaderLaptop />
        <IdentityLaptop />
        <DetailOutcomesLaptop />
        <CaseStudyCardLaptop />
      </main>
    </div>
  );
}

function NavigationDesktop() {
  return (
    <nav className="fixed left-0 top-0 z-[5]" data-name="Navigation" data-node-id="454:54003">
      <div className="content-stretch flex items-start p-[48px] relative size-full">
        <a className="backdrop-blur-[12px] bg-[#242424cc] cursor-pointer h-[48px] min-w-[48px] relative rounded-button-secondary shrink-0" href="/" target="_self" data-name="Button/Secondary" data-node-id="I454:54003;51:175550">
          <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
            <div className="content-stretch flex gap-[12px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
              <div className="relative shrink-0 size-[16px]" data-name="Icon" data-node-id="I454:54003;51:175550;29:284185">
                <div className="absolute flex inset-[11.72%_3.46%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I454:54003;51:175550;29:284185;2039:17497">
                  <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="relative size-full" data-name="Union">
                      <svg className="absolute block inset-0 size-full" fill="none" height="12.25" preserveAspectRatio="none" viewBox="0 0 14.8916 12.25" width="14.8916">
                        <path d="M3.5 7.29492C4.05226 7.29492 4.49996 7.74267 4.5 8.29492V11.25C4.5 11.8023 4.05228 12.25 3.5 12.25H1C0.447715 12.25 -4.38479e-08 11.8023 0 11.25V8.29492C3.67058e-05 7.74267 0.447738 7.29492 1 7.29492H3.5ZM13.8916 7.29492C14.4436 7.29519 14.8916 7.74283 14.8916 8.29492V11.25C14.8916 11.8023 14.4429 12.25 13.8906 12.25H7.19141C6.63912 12.25 6.19141 11.8023 6.19141 11.25V8.29492C6.19144 7.74267 6.63914 7.29492 7.19141 7.29492H13.8916ZM7.7002 0C8.25235 0.000155085 8.70019 0.447813 8.7002 1V3.95508C8.7002 4.50727 8.25235 4.95492 7.7002 4.95508H1C0.447715 4.95508 0 4.50736 0 3.95508V1C3.46142e-06 0.447718 0.447717 0 1 0H7.7002ZM13.8906 0C14.4429 0 14.8906 0.447718 14.8906 1V3.95508C14.8906 4.50736 14.4429 4.95508 13.8906 4.95508H11.3906C10.8385 4.95486 10.3906 4.50723 10.3906 3.95508V1C10.3906 0.44785 10.8385 0.000214349 11.3906 0H13.8906Z" fill="white" fillOpacity="0.88" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px] text-center" data-node-id="I454:54003;51:175550;4:255">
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
    <div className="absolute content-stretch flex flex-col inset-0 items-center" data-name="Background Image" data-node-id="I118:316107;429:19880">
      <div className="bg-[#0a0b10] h-[389px] opacity-28 overflow-clip relative shrink-0 w-full" data-name="Hero Image" data-node-id="I118:316107;59:592321">
        <AnimatedGrid grid="nebulae">
          <img alt="Nebulae visual identity detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage} />
        </AnimatedGrid>
        <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[#0a0b10] to-[90%]" data-name="gradient" data-node-id="I118:316107;59:592321;417:37389" />
      </div>
    </div>
  );
}

function TextDesktop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-center relative shrink-0 text-center w-full" data-name="Text" data-node-id="I118:316107;49:15034">
      <h2 className="block leading-[34px] relative shrink-0 text-[#e54397] text-[23px] w-full" data-node-id="I118:316107;24:82920">
        Nebulae Software
      </h2>
      <h1 className="block leading-[89px] max-w-[1080px] relative shrink-0 text-[#ffffffe0] text-[84px] w-full" data-node-id="I118:316107;24:82919">
        Cloud software partner branded for startup transformation
      </h1>
    </div>
  );
}

function HeadlinesDesktop() {
  return (
    <div className="relative shrink-0 w-full" data-name="Headlines" data-node-id="I118:316107;24:82739">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center px-[48px] relative size-full">
          <TextDesktop />
          <ProjectFacts project="nebulae" />
        </div>
      </div>
    </div>
  );
}

function TopDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[112px] items-center pb-[136px] pt-[264px] relative shrink-0 w-full z-[2]" data-name="Top" data-node-id="I118:316107;58:565118">
      <BackgroundImageDesktop />
      <HeadlinesDesktop />
    </div>
  );
}

function NumberDesktop() {
  return (
    <div className="bg-[#e54397] content-stretch flex items-center justify-center relative rounded-xl shrink-0 size-[32px]" data-name="Number" data-node-id="I118:316107;67:1284753;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#0a0b10] text-[16px] whitespace-nowrap" data-node-id="I118:316107;67:1284753;68:6578">
        1
      </p>
    </div>
  );
}

function ContentDesktop() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I118:316107;67:1284753;79:45637">
      <NumberDesktop />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px]" data-node-id="I118:316107;67:1284753;67:1284633">
        Position Nebulae as a trusted partner for cloud growth
      </p>
    </div>
  );
}

function NumberDesktop1() {
  return (
    <div className="bg-[#e54397] content-stretch flex items-center justify-center relative rounded-xl shrink-0 size-[32px]" data-name="Number" data-node-id="I118:316107;67:1284822;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#0a0b10] text-[16px] whitespace-nowrap" data-node-id="I118:316107;67:1284822;68:6578">
        2
      </p>
    </div>
  );
}

function ContentDesktop1() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I118:316107;67:1284822;79:45637">
      <NumberDesktop1 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px]" data-node-id="I118:316107;67:1284822;67:1284633">
        Appeal to startups without losing enterprise credibility
      </p>
    </div>
  );
}

function NumberDesktop2() {
  return (
    <div className="bg-[#e54397] content-stretch flex items-center justify-center relative rounded-xl shrink-0 size-[32px]" data-name="Number" data-node-id="I118:316107;67:1284870;68:6632">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#0a0b10] text-[16px] whitespace-nowrap" data-node-id="I118:316107;67:1284870;68:6578">
        3
      </p>
    </div>
  );
}

function ContentDesktop2() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="I118:316107;67:1284870;79:45637">
      <NumberDesktop2 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px]" data-node-id="I118:316107;67:1284870;67:1284633">
        Translate technical complexity into a clear, cohesive identity
      </p>
    </div>
  );
}

function ListDesktop() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[764px] relative shrink-0 w-full" data-name="List" data-node-id="I118:316107;68:43725">
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I118:316107;67:1284753">
        <div className="flex flex-col justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[24px] items-start justify-center max-w-[inherit] pt-[24px] relative size-full">
            <ContentDesktop />
            <div className="bg-[#ffffffe0] h-(--line) opacity-18 relative shrink-0 w-full" data-name="Border" data-node-id="I118:316107;67:1284753;79:45843" />
          </div>
        </div>
      </div>
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I118:316107;67:1284822">
        <div className="flex flex-col justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[24px] items-start justify-center max-w-[inherit] pt-[24px] relative size-full">
            <ContentDesktop1 />
            <div className="bg-[#ffffffe0] h-(--line) opacity-18 relative shrink-0 w-full" data-name="Border" data-node-id="I118:316107;67:1284822;79:45843" />
          </div>
        </div>
      </div>
      <div className="max-w-[780px] relative shrink-0 w-full" data-name="List Item" data-node-id="I118:316107;67:1284870">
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
    <div className="relative shrink-0 w-full z-[1]" data-name="Container" data-node-id="I118:316107;68:6790">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center px-[48px] relative size-full">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[35px] max-w-[764px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I118:316107;51:86342">
            Technical credibility is hard to communicate, and Nebulae Software is changing that for the startup world. This Microsoft-focused partner helps startups and growing companies build future-ready cloud solutions with speed and confidence. I led the brand and art direction that made that trust visible without losing technical edge.
          </p>
          <ListDesktop />
        </div>
      </div>
    </div>
  );
}

function DetailHeaderDesktop() {
  return (
    <div className="relative shrink-0 w-full z-[4]" data-name="Detail Header" data-node-id="118:316107">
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
    <div className="content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[640px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I118:316109;172:65869">
      <h2 className="block leading-[26px] relative shrink-0 text-[#e54397] text-[18px] w-full" data-node-id="I118:316109;50:48282">
        Identity
      </h2>
      <h3 className="block leading-[53px] relative shrink-0 text-[#ffffffe0] text-[47px] w-full" data-node-id="I118:316109;50:48283">
        A <Highlight color="var(--nebulae-electric-pink)">galactic</Highlight> visual identity for modern systems
      </h3>
    </div>
  );
}

function ContainerDesktop1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I120:317862;80:63008">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[1.35] relative shrink-0 text-[#ffffffe0] text-[35px] w-full" data-node-id="I120:317862;80:63009">
        Space
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] max-w-[220px] relative shrink-0 text-[#ffffffb8] text-[15px] w-full" data-node-id="I120:317862;80:63010">
        Scientific and expansible
      </p>
    </div>
  );
}

function ItemDesktop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-center max-w-[356px] min-w-px relative" data-name="Item" data-node-id="I120:317862;80:63006">
      <div className="relative shrink-0 size-[208px]" data-name="Img" data-node-id="I120:317862;80:63007">
        <ConceptIcon name="space" />
      </div>
      <ContainerDesktop1 />
    </div>
  );
}

function AddContainerDesktop() {
  return (
    <div className="h-[112px] relative shrink-0 w-[40px]" data-name="Add Container" data-node-id="I120:317862;101:91023">
      <svg className="absolute block inset-0 size-full" fill="none" height="112" preserveAspectRatio="none" viewBox="0 0 40 112" width="40">
        <g>
          <path d="M15.8583 112V96.1593H0V87.7965H15.8583V72H24.2303V87.7965H40V96.1593H24.2303V112H15.8583Z" fill="white" fillOpacity="0.88" opacity="0.24" />
        </g>
      </svg>
    </div>
  );
}

function ContainerDesktop2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I120:317862;80:63015">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[1.35] relative shrink-0 text-[#ffffffe0] text-[35px] w-full" data-node-id="I120:317862;80:63016">
        Coding
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] max-w-[220px] relative shrink-0 text-[#ffffffb8] text-[15px] w-full" data-node-id="I120:317862;80:63017">
        Logical and mechanical
      </p>
    </div>
  );
}

function ItemDesktop1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-center max-w-[356px] min-w-px relative" data-name="Item" data-node-id="I120:317862;80:63013">
      <div className="relative shrink-0 size-[208px]" data-name="Img" data-node-id="I120:317862;80:63014">
        <ConceptIcon name="coding" />
      </div>
      <ContainerDesktop2 />
    </div>
  );
}

function AddContainerDesktop1() {
  return (
    <div className="h-[112px] relative shrink-0 w-[40px]" data-name="Add Container" data-node-id="I120:317862;101:91117">
      <svg className="absolute block inset-0 size-full" fill="none" height="112" preserveAspectRatio="none" viewBox="0 0 40 112" width="40">
        <g>
          <path d="M15.8583 112V96.1593H0V87.7965H15.8583V72H24.2303V87.7965H40V96.1593H24.2303V112H15.8583Z" fill="white" fillOpacity="0.88" opacity="0.24" />
        </g>
      </svg>
    </div>
  );
}

function ContainerDesktop3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full" data-name="Container" data-node-id="I120:317862;80:63022">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[1.35] relative shrink-0 text-[#ffffffe0] text-[35px] w-full" data-node-id="I120:317862;80:63023">
        Digital
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] max-w-[220px] relative shrink-0 text-[#ffffffb8] text-[15px] w-full" data-node-id="I120:317862;80:63024">
        Artificial and technological
      </p>
    </div>
  );
}

function ItemDesktop2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-center max-w-[356px] min-w-px relative" data-name="Item" data-node-id="I120:317862;80:63020">
      <div className="relative shrink-0 size-[208px]" data-name="Img" data-node-id="I120:317862;80:63021">
        <ConceptIcon name="digital" />
      </div>
      <ContainerDesktop3 />
    </div>
  );
}

function ContextDesktop() {
  return (
    <div className="relative shrink-0 w-full" data-name="Context" data-node-id="118:316110">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[28px] px-[48px] relative size-full">
          <div className="relative shrink-0 w-full" data-name="Concept" data-node-id="120:317862">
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

function ContainerDesktop4() {
  return (
    <div className="bg-[#131320] content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container" data-node-id="122:3828">
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316115">
        <img alt="A collection of vibrant Nebulae Software business cards in pink and black with names and details." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg3} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316117">
        <img alt="Nebulae Software branding materials in vibrant pink and dark themes, featuring business cards." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg4} />
      </div>
    </div>
  );
}

function IdentityDesktop() {
  return (
    <section className="bg-[#131320] content-stretch flex flex-col items-center justify-center relative shrink-0 w-full z-[3]" data-name="Identity" data-node-id="118:316108">
      <div className="relative shrink-0 w-full" data-name="Section Header" data-node-id="118:316109">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[64px] items-center justify-center pb-[48px] pt-[160px] px-[48px] relative size-full">
            <HeaderDesktop />
            <p className="font-['Manrope:Regular',sans-serif] font-[550] leading-[35px] max-w-[764px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I118:316109;172:65781">
              The identity blends coding and science through a spiral nebula of curly brackets, expressing technical structure. Monospaced typography reinforces its software development link while the dynamic palette of dark tech tones and warm accents helps Nebulae stand out consistently in proposals and pitch decks.
            </p>
          </div>
        </div>
      </div>
      <ContextDesktop />
      <Compare
        zoom={1.62}
        action="Go from the construction of the logo to the finished logo"
        label="Nebulae Software logo, with its construction grid on one side and the finished logo on the other."
        className="aspect-[1680/1080] relative shrink-0 w-full"
        before={<NebulaeLogoConstruction />}
        after={<NebulaeLogoFinished />}
      />
      <StyleGuide guide={nebulaeGuide} />
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316113">
        <img alt="Collage of Nebulae Software logo designs, featuring a bold pink logo on contrasting backgrounds." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg1} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316114">
        <img alt="Close-up of a digital design with vibrant pink and dark graphics for Nebulae Software branding." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg2} />
      </div>
      <ContainerDesktop4 />
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316118">
        <img alt="A background design featuring the Nebulae Software logo in black on pink and dark blue sections." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg5} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="118:316119">
        <img alt="Nebulae Software logo with a pink abstract symbol and modern typography on a dark grid background." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg6} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="120:317728">
        <img alt="A model wears a stylish t-shirt featuring a vibrant pink design and the logo of Nebulae Software." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg7} />
      </div>
      <div className="aspect-[1920/1080] opacity-88 relative shrink-0 w-full" data-name="Img" data-node-id="120:317734">
        <img alt="Flat lay of colorful t-shirts with the Nebulae Software logo on different backgrounds." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg8} />
      </div>
    </section>
  );
}

function HeaderDesktop1() {
  return (
    <div className="content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[640px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I118:316138;67:1270184;172:65869">
      <h2 className="block leading-[26px] relative shrink-0 text-[#e54397] text-[18px] w-full" data-node-id="I118:316138;67:1270184;50:48282">
        Results
      </h2>
      <h3 className="block leading-[53px] relative shrink-0 text-[#ffffffe0] text-[47px] w-full" data-node-id="I118:316138;67:1270184;50:48283">
        From visual identity to a platform for <Highlight color="var(--nebulae-electric-pink)">growth</Highlight>
      </h3>
    </div>
  );
}

function TextDesktop1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center max-w-[920px] relative shrink-0 w-full" data-name="Text" data-node-id="I118:316138;67:1270106;48:42580">
      <div aria-hidden className="h-[31px] relative shrink-0 w-[40px]" data-name="Symbol" data-node-id="I118:316138;67:1270106;48:42582">
        <svg className="absolute block inset-0 size-full" fill="none" height="31" preserveAspectRatio="none" viewBox="0 0 40 31" width="40">
          <path d="M18.1233 0L9.65147 14.0316C11.8677 14.2491 13.6908 15.1556 15.1206 16.7509C16.5505 18.3462 17.2654 20.2678 17.2654 22.5158C17.2654 24.9813 16.4433 27.0117 14.7989 28.607C13.1546 30.2023 11.1528 31 8.79357 31C6.29133 31 4.18231 30.2023 2.46649 28.607C0.822164 27.0117 0 24.8725 0 22.1895C0 19.7965 0.857908 17.1135 2.57373 14.1404C4.28954 11.0947 7.11349 6.74386 11.0456 1.08772L11.9035 0H18.1233ZM40 0L31.5281 14.0316C33.7444 14.2491 35.5675 15.1556 36.9973 16.7509C38.4987 18.3462 39.2493 20.2678 39.2493 22.5158C39.2493 24.9813 38.4272 27.0117 36.7828 28.607C35.1385 30.2023 33.101 31 30.6702 31C28.2395 31 26.1662 30.2023 24.4504 28.607C22.7346 27.0117 21.8767 24.8725 21.8767 22.1895C21.8767 19.7965 22.7346 17.1135 24.4504 14.1404C26.2377 11.0947 29.0974 6.74386 33.0295 1.08772L33.7802 0H40Z" fill="#e54397" />
        </svg>
      </div>
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[70px] min-w-full relative shrink-0 text-[#ffffffe0] text-[61px] text-center w-[min-content]" data-node-id="I118:316138;67:1270106;48:42585">
        The identity gave us credibility in client meetings. When we walk into pitches, the brand tells the story before we speak.
      </p>
    </div>
  );
}

function AuthorPictureDesktop() {
  return (
    <div className="bg-[#e54397] overflow-clip relative rounded-full shrink-0 size-[120px]" data-name="Author Picture" data-node-id="I118:316138;67:1270106;48:43384">
      <img alt="Jorge Galrito profile picture." className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAuthorPicture} />
    </div>
  );
}

function ProfileDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center justify-center relative shrink-0 w-full" data-name="Profile" data-node-id="I118:316138;67:1270106;48:42587">
      <QuoteEcho><AuthorPictureDesktop /></QuoteEcho>
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[1.35] min-w-full relative shrink-0 text-[#e54397] text-[35px] text-center w-[min-content]" role="presentation" data-node-id="I118:316138;67:1270106;48:42589">
        Jorge Galrito
      </p>
    </div>
  );
}

function AuthorDesktop() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="Author" data-node-id="I118:316138;67:1270106;48:42586">
      <ProfileDesktop />
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] max-w-[300px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center w-full" data-node-id="I118:316138;67:1270106;48:42590">
        Founder and CEO at Nebulae Software
      </p>
    </div>
  );
}

function FinalMarkerDesktop() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[764px] relative shrink-0 w-full" data-name="FinalMarker" data-node-id="I118:316138;201:22803">
      <div className="bg-[#e54397] h-(--line) relative rounded-xs shrink-0 w-[24px]" data-name="Divider" data-node-id="I118:316138;201:22774" />
    </div>
  );
}

function EndDesktop() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="End" data-node-id="I118:316138;231:39188">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center px-[48px] relative size-full">
          <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[35px] max-w-[764px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I118:316138;70:83132">
            The identity positions Nebulae as both visually distinctive and technically credible. By balancing startup energy with enterprise structure, the brand speaks confidently to both audiences in proposals and pitches, positioning cloud solutions as innovative yet reliable.
          </p>
          <FinalMarkerDesktop />
        </div>
      </div>
    </div>
  );
}

function DetailOutcomesDesktop() {
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="Detail Outcomes" data-node-id="118:316138">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[48px] isolate items-center pb-[160px] relative size-full">
          <div className="relative shrink-0 w-full z-[5]" data-name="Section Header" data-node-id="I118:316138;67:1270184">
            <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[64px] items-center justify-center pt-[160px] px-[48px] relative size-full">
                <HeaderDesktop1 />
                <p className="font-['Manrope:Regular',sans-serif] font-[550] leading-[35px] max-w-[764px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full" data-node-id="I118:316138;67:1270184;172:65781">{`Nebulae Software's visual identity unified the consulting brand across pitch decks, business proposals, and marketing materials. The symbol and monospaced typography give the team a distinctive presence when presenting cloud solutions to clients with confidence.`}</p>
              </div>
            </div>
          </div>
          <div className="relative shrink-0 w-full z-[2]" data-name="Citation" data-node-id="I118:316138;67:1270106">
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
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[464px] items-start min-w-px overflow-hidden pb-[96px] relative rounded-button" data-name="Image Container" data-node-id="I195:315761;161:24720">
      <div className="absolute bg-[#090c10] inset-[-1.81%_-30.33%_-9.48%_-30.33%] overflow-clip" data-name="Hero Image" data-node-id="I195:315761;161:26522">
        <AnimatedGrid grid="slagen">
          <img alt="Slagen and Zonen branding detail" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage1} />
        </AnimatedGrid>
      </div>
    </div>
  );
}

function TitleDesktop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-start relative shrink-0 text-left w-full" data-name="Title" data-node-id="I195:315761;187:98994">
      <h3 className="block leading-[26px] relative shrink-0 text-[#5597fc] text-[18px] whitespace-nowrap" data-node-id="I195:315761;23:3011">{`Slägen & Zonen`}</h3>
      <h4 className="block leading-[70px] max-w-[764px] min-w-full relative shrink-0 text-[#ffffffe0] text-[61px] w-[min-content]" data-node-id="I195:315761;1:61">
        Bespoke tailoring reborn as modern executive menswear
      </h4>
    </div>
  );
}

function HeaderDesktop2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[764px] relative shrink-0 w-full" data-name="Header" data-node-id="I195:315761;4:215">
      <TitleDesktop />
      <ProjectScope project="slagen" />
    </div>
  );
}

function ButtonMaskDesktop() {
  return (
    <div className="content-stretch flex flex-col h-px items-start opacity-0 overflow-hidden relative rounded-button shrink-0" data-name="ButtonMask" data-node-id="I195:315761;163:51263">
      <div className="bg-[#5597fc] h-[48px] relative rounded-button shrink-0" data-name="Button/Primary" data-node-id="I195:315761;6:661">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center px-[32px] relative size-full">
            <div className="absolute bg-[#5597fc] inset-0 rounded-button" data-name="Background" data-node-id="I195:315761;6:661;203:30074" />
            <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[#131820] text-[18px] text-center whitespace-nowrap" data-node-id="I195:315761;6:661;52:155568">
              Meet the brand
            </p>
            <ButtonArrow color="#131820" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentDesktop3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[456px] min-w-[764px] relative" data-name="Content" data-node-id="I195:315761;1:59">
      <HeaderDesktop2 />
      <ButtonMaskDesktop />
    </div>
  );
}

function ContainerDesktop5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[80px] items-center justify-center max-w-[1440px] min-w-px relative z-[2]" data-name="Container" data-node-id="I195:315761;190:81417">
      <ImageContainerDesktop />
      <ContentDesktop3 />
    </div>
  );
}

function CaseStudyCardDesktop() {
  return (
    <a className="cursor-pointer relative rounded-xl shrink-0 w-full z-[1]" href="/slagen-and-zonen" target="_self" data-name="Case Study Card" data-node-id="195:315761">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex isolate items-start justify-center px-[72px] py-[var(--section-space)] relative size-full">
          <ContainerDesktop5 />
          <div className="absolute bg-[#131820] inset-0 opacity-0 z-[1]" data-name="Background" data-node-id="I195:315761;111:252952" />
        </div>
      </div>
    </a>
  );
}

function DesktopDesktop() {
  return (
    <div className="bg-[#0a0b10] content-stretch flex flex-col isolate items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-118_316105" data-height="13218" data-name="Desktop" data-node-id="118:316105" data-width="1680">
      <NavigationDesktop />
      <main id="main-content" className="content-stretch flex flex-col items-center outline-none shrink-0 w-full" tabIndex={-1}>
        <DetailHeaderDesktop />
        <IdentityDesktop />
        <DetailOutcomesDesktop />
        <CaseStudyCardDesktop />
      </main>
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
