import { useState, type CSSProperties } from "react";
import { sessionColors } from "../../session-color";
import CountUp from "../../CountUp";
import Highlight from "../../Highlight";
import AnimatedGrid from "../../AnimatedGrid";
import BookingContact from "../../BookingContact";
import ProjectMarquee, { MarqueeRow } from "../../ProjectMarquee";
import BookingCalendar from "../../BookingCalendar";
import { useActiveBreakpoint } from "./breakpoint";
const imgHeroImage = "/assets/optimized/e215b61a372084c6395856c9181ee716e039be6e.webp";
const imgAuthorPicture = "/assets/optimized/9e741856e1179bb26398c1dc14c4ffeac619dc47.webp";
const imgAuthorPicture1 = "/assets/optimized/6f440c7b61f7b4b671b93d9f906a6ad69b26d246.webp";
const imgAuthorPicture2 = "/assets/optimized/fe132065372054506787a64834911c379a8e82e3.webp";
const imgAuthorPicture3 = "/assets/optimized/fc06e921aa96a548671552ef8a30e9998265e10b.webp";
const imgAuthorPicture4 = "/assets/optimized/4dffe5bf0f544f9a6c2b63319e3d0d4a1a98e652.webp";
const imgAuthorPicture5 = "/assets/optimized/8744808ac9e21c4a8d62ebc7abd7129e4fbc10f1.webp";
const imgAuthorPicture6 = "/assets/optimized/b651c932fb9cd455af1093d4cf1c2b98ab996db8.webp";
const imgAuthorPicture7 = "/assets/optimized/c2f8a8a0926369d025a67a1c5efb6d55e84c09ac.webp";

/** The picture is yellow by itself. In another colour it is made grey first, and then takes the colour on top. */
function HeaderImage({ style }: { alt?: string; className?: string; style?: CSSProperties }) {
  const [{ own, main }] = useState(sessionColors);
  // The grid cuts every tile out of the whole picture, so it decides the size and the place.
  return (
    <>
      <img alt="" className="absolute max-w-none pointer-events-none" style={{ ...style, filter: own ? undefined : "grayscale(1)" }} src={imgHeroImage} />
      {!own && <i aria-hidden className="absolute inset-0 mix-blend-multiply pointer-events-none" style={{ background: main }} />}
    </>
  );
}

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

/** Clients and colleagues, in the words of their LinkedIn recommendations. */
const clients = {
  andre: { name: 'André Ferreira', role: 'CEO at OSM', photo: '/assets/optimized/83bd98d8dbaba4ae5c0b2034b19605f137a72d13.webp', quote: 'I’ve been working with Rafael more than 10 years now. He’s definitely a skilled designer with a great attention to detail.' },
  pravin: { name: 'Pravin Paratey', role: 'Co-founder and CTO at Kaizan', photo: '/assets/optimized/6ab6face4400a17187d209aef98f3b2bfdc6f325.webp', quote: 'He built a solid design system that was easy for developers to use and expand on. He incorporates things like accessibility, different screen sizes, dark/light modes by default.' },
  glen: { name: 'Glen Calvert', role: 'CEO at Kaizan', photo: '/assets/optimized/6b10a90038f99dd84c0a07f0e851fe97d232a14b.webp', quote: 'He helped Kaizan significantly in defining our visual identity, the UI, design system for our application, as well as providing good product insights along the way.' },
  pedro: { name: 'Pedro Coutinho', role: 'Managing Partner at Transatlantic Highway Ventures', photo: '/assets/optimized/18089e209f80d11ae0e20ccf98493a544e54ea7f.webp', quote: 'I’ve had the pleasure of working with Rafael for over 10 years, and he remains my go-to Branding and UI Designer for any project I’m involved with.' },
  nicolas: { name: 'Nicolas Blanchot', role: 'Director at Radiant Duck', photo: '/assets/optimized/136492dca66f851654b1e683d4fed445e351eb2b.webp', quote: 'His long experience as a designer allowed him to ask the right questions, challenge assumptions and better understand the real user needs leading to better feature design and user experience.' },
  donovan: { name: 'Donovan Fowke', role: 'Fractional CMO', photo: '/assets/optimized/25467c82e3bd88380327e2ff6ad3bf515fd04ff2.webp', quote: 'He delivers precision, high quality design, and thoughtfulness to crafting the user experience. A true professional, we are so thankful to have Rafael as an integral part of our design team.' },
};

const clientSizes = {
  mobile: { card: 'w-[296px] p-[24px]', row: 'gap-[8px]', photo: 'size-[56px]', name: 'text-[15px] leading-[22px]', text: 'text-[14px] leading-[20px]' },
  tablet: { card: 'w-[392px] p-[24px]', row: 'gap-[16px]', photo: 'size-[64px]', name: 'text-[17px] leading-[27px]', text: 'text-[14px] leading-[21px]' },
  laptop: { card: 'w-[448px] p-[32px]', row: 'gap-[16px]', photo: 'size-[80px]', name: 'text-[18px] leading-[26px]', text: 'text-[16px] leading-[24px]' },
  desktop: { card: 'w-[482px] p-[32px]', row: 'gap-[16px]', photo: 'size-[72px]', name: 'text-[18px] leading-[26px]', text: 'text-[16px] leading-[24px]' },
};

function Client({ who, size }: { who: keyof typeof clients; size: keyof typeof clientSizes }) {
  const { name, role, photo, quote } = clients[who];
  const style = clientSizes[size];
  return (
    <div className={`flex shrink-0 flex-col gap-[16px] rounded-lg bg-[var(--session-card)] font-['Manrope:Regular',sans-serif] text-[#ffffffe0] ${style.card}`} data-name={name}>
      <div className={`flex items-center ${style.row}`}>
        <div className={`shrink-0 overflow-clip rounded-full bg-[var(--session-color)] ${style.photo}`}>
          <img alt="" className="pointer-events-none size-full object-cover" src={photo} />
        </div>
        <div className="min-w-0 flex-1">
          <p className={`font-['Manrope:Bold',sans-serif] font-bold text-[var(--session-color)] ${style.name}`}>{name}</p>
          <p className={`font-[650] opacity-64 ${style.text}`}>{role}</p>
        </div>
      </div>
      <p className={`font-[550] ${style.text}`}>{quote}</p>
    </div>
  );
}

function NavigationMobile() {
  return (
    <nav className="fixed left-0 top-0 z-[4]" data-name="Navigation" data-node-id="2024:16390">
      <div className="content-stretch flex items-start p-[var(--site-margin)] relative size-full">
        <a className="backdrop-blur-[12px] bg-[#242424cc] cursor-pointer h-[48px] min-w-[48px] relative rounded-button-secondary shrink-0" href="/" target="_self" data-name="Button/Secondary" data-node-id="I2024:16390;51:175550">
          <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
              <div className="relative shrink-0 size-[12px]" data-name="Icon" data-node-id="I2024:16390;51:175550;29:284185">
                <div className="absolute flex inset-[11.72%_3.46%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I2024:16390;51:175550;29:284185;2039:17497">
                  <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="relative size-full" data-name="Union">
                      <svg className="absolute block inset-0 size-full" fill="none" height="9.1875" preserveAspectRatio="none" viewBox="0 0 11.1689 9.1875" width="11.1689">
                        <path d="M2.375 5.47168C2.92728 5.47168 3.375 5.91939 3.375 6.47168V8.1875C3.375 8.73979 2.92728 9.1875 2.375 9.1875H1C0.447782 9.18742 -4.38441e-08 8.73974 0 8.1875V6.47168C4.38441e-08 5.91944 0.447782 5.47176 1 5.47168H2.375ZM10.1689 5.47168C10.721 5.47193 11.1689 5.91955 11.1689 6.47168V8.1875C11.1689 8.73963 10.721 9.18725 10.1689 9.1875H5.64355C5.09127 9.1875 4.64355 8.73979 4.64355 8.1875V6.47168C4.64355 5.91939 5.09127 5.47168 5.64355 5.47168H10.1689ZM5.52539 0C6.07753 0.000170657 6.52539 0.447824 6.52539 1V2.7168C6.52513 3.26876 6.07737 3.71663 5.52539 3.7168H1C0.447909 3.71676 0.000257331 3.26884 0 2.7168V1C4.92495e-06 0.447745 0.447753 4.09852e-05 1 0H5.52539ZM10.168 0C10.7203 0 11.168 0.447719 11.168 1V2.7168C11.1677 3.26886 10.7201 3.7168 10.168 3.7168H8.79297C8.24105 3.71656 7.79323 3.26872 7.79297 2.7168V1C7.79297 0.447867 8.24089 0.000239072 8.79297 0H10.168Z" fill="white" fillOpacity="0.88" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[22px] min-w-px relative text-[#ffffffe0] text-[15px] text-center" data-node-id="I2024:16390;51:175550;4:255">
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
    <div className="absolute content-stretch flex flex-col inset-0 items-center" data-name="Background Image" data-node-id="I2024:16381;429:19880">
      <div className="bg-[var(--session-page)] h-[389px] opacity-28 overflow-clip relative shrink-0 w-full" data-name="Hero Image" data-node-id="I2024:16381;59:592321">
        <AnimatedGrid grid="session">
          <HeaderImage alt="Session header multiple design screens" />
        </AnimatedGrid>
        <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[var(--session-page)] to-[90%]" data-name="gradient" data-node-id="I2024:16381;59:592321;2054:18686" />
      </div>
    </div>
  );
}

function TextMobile() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[6px] items-center relative shrink-0 text-center w-full" data-name="Text" data-node-id="I2024:16381;49:15034">
      <h2 className="block leading-[22px] relative shrink-0 text-[var(--session-color)] text-[16px] w-full" data-node-id="I2024:16381;24:82920">
        Book a Call
      </h2>
      <h1 className="block leading-[33px] max-w-[600px] relative shrink-0 text-[#ffffffe0] text-[30px] w-full" data-node-id="I2024:16381;24:82919">
        Let’s talk about your project, product, or career
      </h1>
    </div>
  );
}

function TagsMobile() {
  return (
    <div className="content-center flex flex-wrap gap-[2px_12px] items-center justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I2024:16381;26:121583">
      <div className="relative shrink-0" data-name="Tag">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap">
              New Project
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I2024:16381;65:865417">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I2024:16381;65:865417;26:121536">
              Design Talk
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I2024:16381;65:865469">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I2024:16381;65:865469;26:121536">
              Mentoring
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadlinesMobile() {
  return (
    <div className="relative shrink-0 w-full" data-name="Headlines" data-node-id="I2024:16381;24:82739">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[21px] items-center px-[var(--page-margin)] relative size-full">
          <TextMobile />
          <TagsMobile />
        </div>
      </div>
    </div>
  );
}

function TopMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-center pb-[88px] pt-[200px] relative shrink-0 w-full z-[2]" data-name="Top" data-node-id="I2024:16381;58:565118">
      <BackgroundImageMobile />
      <HeadlinesMobile />
    </div>
  );
}

function DetailHeaderMobile() {
  return (
    <div className="relative shrink-0 w-full z-[3]" data-name="Detail Header" data-node-id="2024:16381">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-center relative size-full">
          <TopMobile />
        </div>
      </div>
    </div>
  );
}

function CustomCalMobile() {
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="CustomCal" data-node-id="2030:17582">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[var(--page-margin)] relative size-full">
          <BookingCalendar initialHeight={406} data-node-id="2027:17551" data-node-name="Embed" data-node-type="WIDGET" />
        </div>
      </div>
    </div>
  );
}

function HeaderMobile() {
  return (
    <div className="content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[312px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I2024:16388;67:1270184;172:65869">
      <h2 className="block leading-[22px] relative shrink-0 text-[var(--session-color)] text-[15px] w-full" data-node-id="I2024:16388;67:1270184;50:48282">
        How I can help
      </h2>
      <h3 className="block leading-[29px] relative shrink-0 text-[#ffffffe0] text-[25px] w-full" data-node-id="I2024:16388;67:1270184;50:48283">
        Over 20 years helping teams and designers build <Highlight color="var(--session-color)">better</Highlight> products
      </h3>
    </div>
  );
}

function TextContainerMobile() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I2024:16388;67:1270101;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[25px] relative shrink-0 text-[#ffffffe0] text-[22px] whitespace-nowrap" data-node-id="I2024:16388;67:1270101;17:9093">
        <CountUp>44</CountUp>
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] min-w-full relative shrink-0 text-[#ffffffb8] text-[14px] w-[min-content]" data-node-id="I2024:16388;67:1270101;17:9101">
        people empowered
      </p>
    </div>
  );
}

function TextContainerMobile1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I2024:16388;67:1270102;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[25px] relative shrink-0 text-[#ffffffe0] text-[22px] whitespace-nowrap" data-node-id="I2024:16388;67:1270102;17:9093">
        <CountUp>70</CountUp>
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] min-w-full relative shrink-0 text-[#ffffffb8] text-[14px] w-[min-content]" data-node-id="I2024:16388;67:1270102;17:9101">
        sessions booked
      </p>
    </div>
  );
}

function TextContainerMobile2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I2024:16388;67:1270103;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[25px] relative shrink-0 text-[#ffffffe0] text-[22px] whitespace-nowrap" data-node-id="I2024:16388;67:1270103;17:9093">
        <CountUp>4,438</CountUp>
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] min-w-full relative shrink-0 text-[#ffffffb8] text-[14px] w-[min-content]" data-node-id="I2024:16388;67:1270103;17:9101">
        minutes together
      </p>
    </div>
  );
}

function MetricsMobile() {
  return (
    <div className="relative shrink-0 w-full z-[4]" data-name="Metrics" data-node-id="I2024:16388;67:1270100">
      <div className="flex flex-row justify-center size-full">
        <div className="content-start flex flex-wrap gap-0 items-start justify-center px-[var(--page-margin)] relative size-full">
          <div className="flex-[1_0_0] max-w-[200px] min-w-px relative" data-name="Metric" data-node-id="I2024:16388;67:1270101">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[7px] items-center justify-center max-w-[inherit] py-[24px] relative size-full">
                <div className="relative shrink-0 size-[28px]" data-name="Icon" data-node-id="I2024:16388;67:1270101;17:9091">
                  <div className="absolute inset-[8.54%_0.92%]" data-name="Union" data-node-id="I2024:16388;67:1270101;17:9091;131:3345">
                    <svg className="absolute block inset-0 size-full" fill="none" height="23.2188" preserveAspectRatio="none" viewBox="0 0 27.4844 23.2188" width="27.4844">
                      <path d="M10.2695 13.3438C12.9512 13.3438 15.4286 13.8869 17.2725 14.8115C19.0572 15.7066 20.5391 17.1273 20.5391 18.9922V21.2188C20.5391 22.3233 19.6436 23.2188 18.5391 23.2188H2C0.895431 23.2188 0 22.3233 0 21.2188V18.9922C0 17.1273 1.48182 15.7066 3.2666 14.8115C5.11043 13.8869 7.58783 13.3438 10.2695 13.3438ZM21.3975 13.3447C22.5479 13.3447 24.0343 14.0035 25.1934 14.9219C26.3584 15.8451 27.4843 17.2644 27.4844 18.9922V21.2188C27.4843 22.3231 26.5887 23.2186 25.4844 23.2188H22.3818V21.2188H25.4844V18.9922C25.4843 18.1529 24.9084 17.2478 23.9512 16.4893C22.988 15.7261 21.9304 15.3447 21.3975 15.3447V13.3447ZM10.2695 15.3438C7.83181 15.3438 5.67417 15.8418 4.16309 16.5996C2.59327 17.3869 2 18.2899 2 18.9922V21.2188H18.5391V18.9922C18.5391 18.2899 17.9458 17.3869 16.376 16.5996C14.8649 15.8418 12.7072 15.3438 10.2695 15.3438ZM10.2695 0C13.3891 0 15.918 2.52889 15.918 5.64844C15.918 8.76798 13.3891 11.2969 10.2695 11.2969C7.14999 11.2969 4.62109 8.76798 4.62109 5.64844C4.62109 2.52889 7.14999 0 10.2695 0ZM16.0117 0C19.1313 0 21.6602 2.52889 21.6602 5.64844C21.6602 8.76798 19.1313 11.2969 16.0117 11.2969V9.29688C18.0267 9.29688 19.6602 7.66341 19.6602 5.64844C19.6602 3.63346 18.0267 2 16.0117 2V0ZM10.2695 2C8.25455 2 6.62109 3.63346 6.62109 5.64844C6.62109 7.66341 8.25455 9.29688 10.2695 9.29688C12.2845 9.29688 13.918 7.66341 13.918 5.64844C13.918 3.63346 12.2845 2 10.2695 2Z" fill="var(--session-color)" />
                    </svg>
                  </div>
                </div>
                <TextContainerMobile />
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] max-w-[200px] min-w-px relative" data-name="Metric" data-node-id="I2024:16388;67:1270102">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[7px] items-center justify-center max-w-[inherit] py-[24px] relative size-full">
                <div className="relative shrink-0 size-[28px]" data-name="Icon" data-node-id="I2024:16388;67:1270102;17:9091">
                  <div className="absolute inset-[2.34%_10.45%_4.46%_10.44%]" data-name="Union" data-node-id="I2024:16388;67:1270102;17:9091;137:3521">
                    <svg className="absolute block inset-0 size-full" fill="none" height="26.0947" preserveAspectRatio="none" viewBox="0 0 22.1504 26.0947" width="22.1504">
                      <path d="M7.23926 3.24902H14.9121V0H16.9121V3.24902H20.1504C21.255 3.24902 22.1504 4.14445 22.1504 5.24902V24.0947C22.15 25.199 21.2547 26.0947 20.1504 26.0947H2C0.895838 26.0945 0.000347188 25.1989 0 24.0947V5.24902C1.03069e-06 4.1446 0.89562 3.24925 2 3.24902H5.23926V0H7.23926V3.24902ZM2 24.0947H20.1504V10.9912H2V24.0947ZM15.5986 13.7686L10.9004 20.2217L10.3096 21.0322L9.5 20.4395L6.77051 18.4375L7.95215 16.8242L9.87305 18.2324L13.9814 12.5908L15.5986 13.7686ZM2 8.99121H20.1504V5.24902H2V8.99121Z" fill="var(--session-color)" />
                    </svg>
                  </div>
                </div>
                <TextContainerMobile1 />
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] max-w-[200px] min-w-px relative" data-name="Metric" data-node-id="I2024:16388;67:1270103">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[7px] items-center justify-center max-w-[inherit] py-[24px] relative size-full">
                <div className="relative shrink-0 size-[28px]" data-name="Icon" data-node-id="I2024:16388;67:1270103;17:9091">
                  <div className="absolute inset-[7.83%_4.84%_4.95%_4.84%]" data-name="Union" data-node-id="I2024:16388;67:1270103;17:9091;130:10366">
                    <svg className="absolute block inset-0 size-full" fill="none" height="24.4219" preserveAspectRatio="none" viewBox="0 0 25.2891 24.4219" width="25.2891">
                      <path d="M25.2891 24.4219L23.7412 23.4102L18.3965 19.9141H8.20508V17.9141H18.9932L19.2432 18.0771L23.2891 20.7236V4.74023H25.2891V24.4219ZM17.9131 0C19.0176 6.59688e-05 19.9131 0.895471 19.9131 2V12.5137C19.9131 13.6182 19.0176 14.5136 17.9131 14.5137H6.28613L1.64355 18.417L0 19.7988V2C0 0.895429 0.895432 0 2 0H17.9131ZM2 15.5039L5.27734 12.749L5.55664 12.5137H17.9131V2H2V15.5039Z" fill="var(--session-color)" />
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

function AuthorPictureMobile() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[56px]" data-name="Author Picture" data-node-id="I2024:16388;87:148971;2065:16985;2019:17496">
      <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={imgAuthorPicture} />
    </div>
  );
}

function MenteeDetailsMobile() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16388;87:148971;2065:16985;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[var(--session-color)] text-[15px] w-full" data-node-id="I2024:16388;87:148971;2065:16985;2018:19384">
        Sónia Gomes 🇵🇹
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16388;87:148971;2065:16985;2018:19400">{`UX & Product Design Leader`}</p>
    </div>
  );
}

function MenteeMobile() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16388;87:148971;2065:16985;2019:17539">
      <AuthorPictureMobile />
      <MenteeDetailsMobile />
    </div>
  );
}

function AuthorPictureMobile1() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[56px]" data-name="Author Picture" data-node-id="I2024:16388;87:148971;2082:17038;2019:17496">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAuthorPicture1} />
    </div>
  );
}

function MenteeDetailsMobile1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16388;87:148971;2082:17038;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[var(--session-color)] text-[15px] w-full" data-node-id="I2024:16388;87:148971;2082:17038;2018:19384">
        Owais Iqbal 🇵🇰
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16388;87:148971;2082:17038;2018:19400">
        Senior UX/UI Designer
      </p>
    </div>
  );
}

function MenteeMobile1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16388;87:148971;2082:17038;2019:17539">
      <AuthorPictureMobile1 />
      <MenteeDetailsMobile1 />
    </div>
  );
}

function AuthorPictureMobile2() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[56px]" data-name="Author Picture" data-node-id="I2024:16388;87:148971;2141:8378;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[161.51%] left-[-25.81%] max-w-none top-[-14.23%] w-[157.23%]" src={imgAuthorPicture2} />
      </div>
    </div>
  );
}

function MenteeDetailsMobile2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16388;87:148971;2141:8378;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[var(--session-color)] text-[15px] w-full whitespace-pre-wrap" data-node-id="I2024:16388;87:148971;2141:8378;2018:19384">{`Marta Fonseca  🇵🇹`}</p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16388;87:148971;2141:8378;2018:19400">
        Digital Product Designer
      </p>
    </div>
  );
}

function MenteeMobile2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16388;87:148971;2141:8378;2019:17539">
      <AuthorPictureMobile2 />
      <MenteeDetailsMobile2 />
    </div>
  );
}

function AuthorPictureMobile3() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[56px]" data-name="Author Picture" data-node-id="I2024:16388;87:148971;2065:16993;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <ShashankPortrait />
      </div>
    </div>
  );
}

function ShashankPortrait() {
  return <img alt="" className="absolute left-[-73.95%] top-[-26.63%] size-[256.78%] max-w-none" src={imgAuthorPicture3} />;
}

function MenteeDetailsMobile3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16388;87:148971;2065:16993;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[var(--session-color)] text-[15px] w-full" data-node-id="I2024:16388;87:148971;2065:16993;2018:19384">
        Shashank Sharma 🇩🇪
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16388;87:148971;2065:16993;2018:19400">
        UX Student
      </p>
    </div>
  );
}

function MenteeMobile3() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16388;87:148971;2065:16993;2019:17539">
      <AuthorPictureMobile3 />
      <MenteeDetailsMobile3 />
    </div>
  );
}

function AuthorPictureMobile4() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[56px]" data-name="Author Picture" data-node-id="I2024:16388;87:149109;2082:17079;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[-8.13%] max-w-none size-[117.32%] top-[-11.33%]" src={imgAuthorPicture4} />
      </div>
    </div>
  );
}

function MenteeDetailsMobile4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16388;87:149109;2082:17079;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[var(--session-color)] text-[15px] w-full" data-node-id="I2024:16388;87:149109;2082:17079;2018:19384">
        João Fonseca 🇵🇹
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16388;87:149109;2082:17079;2018:19400">
        Fine Arts Student
      </p>
    </div>
  );
}

function MenteeMobile4() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16388;87:149109;2082:17079;2019:17539">
      <AuthorPictureMobile4 />
      <MenteeDetailsMobile4 />
    </div>
  );
}

function AuthorPictureMobile5() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[56px]" data-name="Author Picture" data-node-id="I2024:16388;87:149109;2067:16809;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[-47.74%] max-w-none size-[195.48%] top-[-42.38%]" src={imgAuthorPicture5} />
      </div>
    </div>
  );
}

function MenteeDetailsMobile5() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16388;87:149109;2067:16809;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[var(--session-color)] text-[15px] w-full" data-node-id="I2024:16388;87:149109;2067:16809;2018:19384">
        Devagya Sharma 🇮🇳
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16388;87:149109;2067:16809;2018:19400">
        Senior Product Designer
      </p>
    </div>
  );
}

function MenteeMobile5() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16388;87:149109;2067:16809;2019:17539">
      <AuthorPictureMobile5 />
      <MenteeDetailsMobile5 />
    </div>
  );
}

function AuthorPictureMobile6() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[56px]" data-name="Author Picture" data-node-id="I2024:16388;87:149109;2141:8333;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[109.89%] left-[-3.81%] max-w-none top-[-2.58%] w-[106.97%]" src={imgAuthorPicture6} />
      </div>
    </div>
  );
}

function MenteeDetailsMobile6() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16388;87:149109;2141:8333;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[var(--session-color)] text-[15px] w-full" data-node-id="I2024:16388;87:149109;2141:8333;2018:19384">
        Ester Rafael 🇪🇸
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16388;87:149109;2141:8333;2018:19400">
        Product Designer
      </p>
    </div>
  );
}

function MenteeMobile6() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16388;87:149109;2141:8333;2019:17539">
      <AuthorPictureMobile6 />
      <MenteeDetailsMobile6 />
    </div>
  );
}

function AuthorPictureMobile7() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[56px]" data-name="Author Picture" data-node-id="I2024:16388;87:149109;2141:8419;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[-52.8%] max-w-none size-[301.4%] top-[-6.46%]" src={imgAuthorPicture7} />
      </div>
    </div>
  );
}

function MenteeDetailsMobile7() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16388;87:149109;2141:8419;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[var(--session-color)] text-[15px] w-full" data-node-id="I2024:16388;87:149109;2141:8419;2018:19384">
        Igor Brito Lima 🇧🇷
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[20px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16388;87:149109;2141:8419;2018:19400">
        UX Designer
      </p>
    </div>
  );
}

function MenteeMobile7() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16388;87:149109;2141:8419;2019:17539">
      <AuthorPictureMobile7 />
      <MenteeDetailsMobile7 />
    </div>
  );
}

function MarqueeMobile() {
  return (
    <ProjectMarquee className="content-stretch flex flex-col gap-[16px] items-center pb-[24px] pt-[8px] relative shrink-0 w-full z-[3]" data-name="Marquee" data-node-id="I2024:16388;87:149163">
      <MarqueeRow direction="left" itemClassName="gap-[16px] pl-[16px]" data-name="MarqueeTestimonial 1" data-node-id="I2024:16388;87:148971">
        <Client who="andre" size="mobile" />
        <div className="bg-[var(--session-card)] max-w-[296px] relative rounded-lg shrink-0 w-[296px]" data-name="Sónia Gomes  🇵🇹" data-node-id="I2024:16388;87:148971;2065:16985">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[24px] relative size-full">
            <MenteeMobile />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[20px] relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16388;87:148971;2065:16985;2018:19238">
              Rafael asked the right questions to help me understand myself better and what I enjoy doing, then gave me insights I could genuinely build on.
            </p>
          </div>
        </div>
        <Client who="pravin" size="mobile" />
        <div className="bg-[var(--session-card)] max-w-[296px] relative rounded-lg shrink-0 w-[296px]" data-name="Owais Iqbal 🇵🇰" data-node-id="I2024:16388;87:148971;2082:17038">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[24px] relative size-full">
            <MenteeMobile1 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[20px] relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16388;87:148971;2082:17038;2018:19238">
              The session with Rafael was really insightful. He was calm, approachable, and genuinely invested in helping. His feedback was clear, practical, and tailored.
            </p>
          </div>
        </div>
        <div className="bg-[var(--session-card)] max-w-[296px] relative rounded-lg shrink-0 w-[296px]" data-name="Shashank Sharma  🇩🇪" data-node-id="I2024:16388;87:148971;2141:8378">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[24px] relative size-full">
            <MenteeMobile2 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[20px] relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16388;87:148971;2141:8378;2018:19238">
              Rafa was exactly as advertised, a really friendly person and very invested in the world of product and design systems.
            </p>
          </div>
        </div>
        <Client who="glen" size="mobile" />
        <div className="bg-[var(--session-card)] max-w-[296px] relative rounded-lg shrink-0 w-[296px]" data-name="Shashank Sharma  🇩🇪" data-node-id="I2024:16388;87:148971;2065:16993">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[24px] relative size-full">
            <MenteeMobile3 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[20px] relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16388;87:148971;2065:16993;2018:19238">
              Rafael reviewed my resume and portfolio ahead of time, then discussed my strengths and shortcomings with actionable feedback.
            </p>
          </div>
        </div>
      </MarqueeRow>
      <MarqueeRow direction="right" itemClassName="gap-[16px] pl-[16px]" data-name="MarqueeTestimonial 2" data-node-id="I2024:16388;87:149109">
        <Client who="pedro" size="mobile" />
        <div className="bg-[var(--session-card)] max-w-[296px] relative rounded-lg shrink-0 w-[296px]" data-name="João Fonseca 🇵🇹" data-node-id="I2024:16388;87:149109;2082:17079">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[24px] relative size-full">
            <MenteeMobile4 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[20px] relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16388;87:149109;2082:17079;2018:19238">
              He was sharp, direct, and asked the right questions, the kind that make you think differently about problems you thought you already understood.
            </p>
          </div>
        </div>
        <Client who="nicolas" size="mobile" />
        <div className="bg-[var(--session-card)] max-w-[296px] relative rounded-lg shrink-0 w-[296px]" data-name="Devagya Sharma 🇮🇳" data-node-id="I2024:16388;87:149109;2067:16809">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[24px] relative size-full">
            <MenteeMobile5 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[20px] relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16388;87:149109;2067:16809;2018:19238">{`His approach was thought-driven and inductive, helping me think through my positioning. Rafael is filled with positive energy, and he motivated me in several ways. `}</p>
          </div>
        </div>
        <div className="bg-[var(--session-card)] max-w-[296px] relative rounded-lg shrink-0 w-[296px]" data-name="Shashank Sharma  🇩🇪" data-node-id="I2024:16388;87:149109;2141:8333">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[24px] relative size-full">
            <MenteeMobile6 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[20px] relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16388;87:149109;2141:8333;2018:19238">
              Rafael was very helpful and friendly. Having the perspective of an experienced freelance product designer was really valuable.
            </p>
          </div>
        </div>
        <Client who="donovan" size="mobile" />
        <div className="bg-[var(--session-card)] max-w-[296px] relative rounded-lg shrink-0 w-[296px]" data-name="Igor Brito Lima  🇧🇷" data-node-id="I2024:16388;87:149109;2141:8419">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[24px] relative size-full">
            <MenteeMobile7 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[0] relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16388;87:149109;2141:8419;2018:19238">
              <span className="leading-[20px]">{`Outstanding session! Provided amazing insights into kickstarting a career in product design. `}</span>
              <span className="font-['Manrope:Bold',sans-serif] leading-[20px]">{`I left feeling highly motivated and energized. `}</span>
            </p>
          </div>
        </div>
      </MarqueeRow>
    </ProjectMarquee>
  );
}

function DetailOutcomesMobile() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Detail Outcomes" data-node-id="2024:16388">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[32px] isolate items-center pb-[16px] relative size-full">
          <div className="relative shrink-0 w-full z-[5]" data-name="Section Header" data-node-id="I2024:16388;67:1270184">
            <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[40px] items-center justify-center pt-[88px] px-[var(--page-margin)] relative size-full">
                <HeaderMobile />
                <div className="font-['Manrope:Regular',sans-serif] font-[550] leading-[0] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[15px] w-full whitespace-pre-wrap" data-node-id="I2024:16388;67:1270184;172:65781">
                  <p className="leading-[27px] mb-0">{`Founders and product teams bring me a new brand, a design system, or a product that has outgrown its design. Designers bring me a portfolio to review, career advice, or a freelance rate to sanity check. If it's something else entirely, that's fine too, I'm happy to listen and help however I can.`}</p>
                  <p className="leading-[27px] mb-0">​</p>
                  <p className="leading-[27px]">{`The first conversation is free. For mentoring, it's my way of giving back.`}</p>
                </div>
              </div>
            </div>
          </div>
          <MetricsMobile />
          <MarqueeMobile />
        </div>
      </div>
    </div>
  );
}

function MobileMobile() {
  return (
    <div className="bg-[var(--session-page)] content-stretch flex flex-col isolate items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-2024_16380" data-height="2347" data-name="Mobile" data-node-id="2024:16380" data-width="360">
      <NavigationMobile />
      <main id="main-content" className="content-stretch flex flex-col items-center outline-none shrink-0 w-full" tabIndex={-1}>
        <DetailHeaderMobile />
        <CustomCalMobile />
        <BookingContact />
        <DetailOutcomesMobile />
      </main>
    </div>
  );
}

function NavigationTablet() {
  return (
    <nav className="fixed left-0 top-0 z-[4]" data-name="Navigation" data-node-id="2024:16379">
      <div className="content-stretch flex items-start p-[var(--site-margin)] relative size-full">
        <a className="backdrop-blur-[12px] bg-[#242424cc] cursor-pointer h-[48px] min-w-[48px] relative rounded-button-secondary shrink-0" href="/" target="_self" data-name="Button/Secondary" data-node-id="I2024:16379;51:175550">
          <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
            <div className="content-stretch flex gap-[12px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
              <div className="relative shrink-0 size-[14px]" data-name="Icon" data-node-id="I2024:16379;51:175550;29:284185">
                <div className="absolute flex inset-[11.72%_3.46%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I2024:16379;51:175550;29:284185;2039:17497">
                  <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="relative size-full" data-name="Union">
                      <svg className="absolute block inset-0 size-full" fill="none" height="10.7188" preserveAspectRatio="none" viewBox="0 0 13.0303 10.7188" width="13.0303">
                        <path d="M2.9375 6.38281C3.48968 6.38281 3.93734 6.83067 3.9375 7.38281V9.71875C3.9375 10.271 3.48978 10.7188 2.9375 10.7188H1C0.447748 10.7187 -4.3846e-08 10.271 0 9.71875V7.38281C0.000164462 6.83069 0.44785 6.38285 1 6.38281H2.9375ZM12.0303 6.38281C12.5822 6.38307 13.0301 6.83083 13.0303 7.38281V9.71875C13.0303 10.2709 12.5823 10.7185 12.0303 10.7188H6.41699C5.86485 10.7186 5.41699 10.2709 5.41699 9.71875V7.38281C5.41716 6.83077 5.86495 6.38298 6.41699 6.38281H12.0303ZM6.6123 0C7.16459 0 7.6123 0.447718 7.6123 1V3.33594C7.61218 3.88812 7.16451 4.33594 6.6123 4.33594H1C0.447793 4.33594 0.00012597 3.88812 0 3.33594V1C3.64613e-06 0.447718 0.447718 0 1 0H6.6123ZM12.0293 0C12.5816 0 13.0293 0.447718 13.0293 1V3.33594C13.0292 3.88811 12.5815 4.33594 12.0293 4.33594H10.0918C9.53978 4.33571 9.09192 3.88798 9.0918 3.33594V1C9.0918 0.447858 9.53971 0.000226738 10.0918 0H12.0293Z" fill="white" fillOpacity="0.88" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[27px] min-w-px relative text-[#ffffffe0] text-[17px] text-center" data-node-id="I2024:16379;51:175550;4:255">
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
    <div className="absolute content-stretch flex flex-col inset-0 items-center" data-name="Background Image" data-node-id="I2024:16370;429:19880">
      <div className="bg-[var(--session-page)] h-[389px] opacity-28 overflow-clip relative shrink-0 w-full" data-name="Hero Image" data-node-id="I2024:16370;59:592321">
        <AnimatedGrid grid="session">
          <HeaderImage alt="Session header multiple design screens" />
        </AnimatedGrid>
        <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[var(--session-page)] to-[90%]" data-name="gradient" data-node-id="I2024:16370;59:592321;2054:18686" />
      </div>
    </div>
  );
}

function TextTablet() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-center relative shrink-0 text-center w-full" data-name="Text" data-node-id="I2024:16370;49:15034">
      <h2 className="block leading-[28px] relative shrink-0 text-[var(--session-color)] text-[19px] w-full" data-node-id="I2024:16370;24:82920">
        Book a Call
      </h2>
      <h1 className="block leading-[60px] max-w-[792px] relative shrink-0 text-[#ffffffe0] text-[57px] w-full" data-node-id="I2024:16370;24:82919">
        Let’s talk about your project, product, or career
      </h1>
    </div>
  );
}

function TagsTablet() {
  return (
    <div className="content-center flex flex-wrap gap-[4px_12px] items-center justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I2024:16370;26:121583">
      <div className="relative shrink-0" data-name="Tag">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap">
              New Project
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I2024:16370;65:865417">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I2024:16370;65:865417;26:121536">
              Design Talk
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I2024:16370;65:865469">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] relative shrink-0 text-[#ffffffb8] text-[14px] text-center whitespace-nowrap" data-node-id="I2024:16370;65:865469;26:121536">
              Mentoring
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadlinesTablet() {
  return (
    <div className="relative shrink-0 w-full" data-name="Headlines" data-node-id="I2024:16370;24:82739">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-center px-[var(--site-margin)] relative size-full">
          <TextTablet />
          <TagsTablet />
        </div>
      </div>
    </div>
  );
}

function TopTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[64px] items-center pb-[88px] pt-[216px] relative shrink-0 w-full z-[2]" data-name="Top" data-node-id="I2024:16370;58:565118">
      <BackgroundImageTablet />
      <HeadlinesTablet />
    </div>
  );
}

function DetailHeaderTablet() {
  return (
    <div className="relative shrink-0 w-full z-[3]" data-name="Detail Header" data-node-id="2024:16370">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-center relative size-full">
          <TopTablet />
        </div>
      </div>
    </div>
  );
}

function CustomCalTablet() {
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="CustomCal" data-node-id="2030:17583">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[var(--site-margin)] relative size-full">
          <BookingCalendar initialHeight={591} data-node-id="2027:17546" data-node-name="Embed" data-node-type="WIDGET" />
        </div>
      </div>
    </div>
  );
}

function HeaderTablet() {
  return (
    <div className="content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[496px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I2024:16377;67:1270184;172:65869">
      <h2 className="block leading-[27px] relative shrink-0 text-[var(--session-color)] text-[17px] w-full" data-node-id="I2024:16377;67:1270184;50:48282">
        How I can help
      </h2>
      <h3 className="block leading-[40px] relative shrink-0 text-[#ffffffe0] text-[36px] w-full" data-node-id="I2024:16377;67:1270184;50:48283">
        Over 20 years helping teams and designers build <Highlight color="var(--session-color)">better</Highlight> products
      </h3>
    </div>
  );
}

function TextContainerTablet() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I2024:16377;67:1270101;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[#ffffffe0] text-[25px] whitespace-nowrap" data-node-id="I2024:16377;67:1270101;17:9093">
        <CountUp>44</CountUp>
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] min-w-full relative shrink-0 text-[#ffffffb8] text-[14px] w-[min-content]" data-node-id="I2024:16377;67:1270101;17:9101">
        people empowered
      </p>
    </div>
  );
}

function TextContainerTablet1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I2024:16377;67:1270102;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[#ffffffe0] text-[25px] whitespace-nowrap" data-node-id="I2024:16377;67:1270102;17:9093">
        <CountUp>70</CountUp>
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] min-w-full relative shrink-0 text-[#ffffffb8] text-[14px] w-[min-content]" data-node-id="I2024:16377;67:1270102;17:9101">
        sessions booked
      </p>
    </div>
  );
}

function TextContainerTablet2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I2024:16377;67:1270103;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[#ffffffe0] text-[25px] whitespace-nowrap" data-node-id="I2024:16377;67:1270103;17:9093">
        <CountUp>4,438</CountUp>
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] min-w-full relative shrink-0 text-[#ffffffb8] text-[14px] w-[min-content]" data-node-id="I2024:16377;67:1270103;17:9101">
        minutes together
      </p>
    </div>
  );
}

function MetricsTablet() {
  return (
    <div className="relative shrink-0 w-full z-[4]" data-name="Metrics" data-node-id="I2024:16377;67:1270100">
      <div className="flex flex-row justify-center size-full">
        <div className="content-start flex flex-wrap gap-[32px] items-start justify-center px-[var(--site-margin)] relative size-full">
          <div className="flex-[1_0_0] max-w-[168px] min-w-px relative" data-name="Metric" data-node-id="I2024:16377;67:1270101">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[6px] items-center justify-center max-w-[inherit] py-[24px] relative size-full">
                <div className="relative shrink-0 size-[32px]" data-name="Icon" data-node-id="I2024:16377;67:1270101;17:9091">
                  <div className="absolute inset-[8.98%_1.37%]" data-name="Union" data-node-id="I2024:16377;67:1270101;17:9091;131:3345">
                    <svg className="absolute block inset-0 size-full" fill="none" height="26.25" preserveAspectRatio="none" viewBox="0 0 31.125 26.25" width="31.125">
                      <path d="M11.5938 15.25C14.6411 15.25 17.4497 15.8673 19.5332 16.9121C21.5576 17.9273 23.1875 19.5143 23.1875 21.5625V24.25C23.1875 25.3546 22.2921 26.25 21.1875 26.25H2C0.895431 26.25 0 25.3546 0 24.25V21.5625C0 19.5143 1.62991 17.9273 3.6543 16.9121C5.73776 15.8673 8.54638 15.25 11.5938 15.25ZM24.3115 15.251C25.5822 15.251 27.2499 15.984 28.5605 17.0225C29.8772 18.0658 31.1249 19.6514 31.125 21.5625V24.25C31.1248 25.3543 30.2293 26.2499 29.125 26.25H25.4365V24.25H29.125V21.5625C29.1249 20.5398 28.4272 19.4685 27.3184 18.5898C26.2036 17.7067 24.9646 17.251 24.3115 17.251V15.251ZM11.5938 17.25C8.79036 17.25 6.3015 17.8223 4.55078 18.7002C2.74136 19.6077 2 20.6768 2 21.5625V24.25H21.1875V21.5625C21.1875 20.6768 20.4461 19.6077 18.6367 18.7002C16.886 17.8223 14.3971 17.25 11.5938 17.25ZM11.5938 0C15.08 0 17.9062 2.8262 17.9062 6.3125C17.9062 9.7988 15.08 12.625 11.5938 12.625C8.10745 12.625 5.28125 9.7988 5.28125 6.3125C5.28125 2.8262 8.10745 0 11.5938 0ZM18.1562 0C21.6425 0 24.4688 2.8262 24.4688 6.3125C24.4688 9.7988 21.6425 12.625 18.1562 12.625V10.625C20.538 10.625 22.4688 8.69423 22.4688 6.3125C22.4688 3.93077 20.538 2 18.1562 2V0ZM11.5938 2C9.21202 2 7.28125 3.93077 7.28125 6.3125C7.28125 8.69423 9.21202 10.625 11.5938 10.625C13.9755 10.625 15.9062 8.69423 15.9062 6.3125C15.9062 3.93077 13.9755 2 11.5938 2Z" fill="var(--session-color)" />
                    </svg>
                  </div>
                </div>
                <TextContainerTablet />
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] max-w-[168px] min-w-px relative" data-name="Metric" data-node-id="I2024:16377;67:1270102">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[6px] items-center justify-center max-w-[inherit] py-[24px] relative size-full">
                <div className="relative shrink-0 size-[32px]" data-name="Icon" data-node-id="I2024:16377;67:1270102;17:9091">
                  <div className="absolute inset-[2.34%_10.89%_4.91%_10.89%]" data-name="Union" data-node-id="I2024:16377;67:1270102;17:9091;137:3521">
                    <svg className="absolute block inset-0 size-full" fill="none" height="29.6787" preserveAspectRatio="none" viewBox="0 0 25.0293 29.6787" width="25.0293">
                      <path d="M7.9873 3.85547H17.041V0H19.041V3.85547H23.0293C24.1336 3.85576 25.0293 4.75108 25.0293 5.85547V27.6787C25.0293 28.7831 24.1336 29.6784 23.0293 29.6787H2C0.895431 29.6787 0 28.7833 0 27.6787V5.85547C0 4.7509 0.895431 3.85547 2 3.85547H5.9873V0H7.9873V3.85547ZM2 27.6787H23.0293V12.418H2V27.6787ZM17.5684 15.6514L12.1982 23.0264L11.6074 23.8369L10.7988 23.2441L7.67871 20.9561L8.26953 20.1494L8.86035 19.3438L11.1709 21.0371L15.9512 14.4736L17.5684 15.6514ZM2 10.418H23.0293V5.85547H2V10.418Z" fill="var(--session-color)" />
                    </svg>
                  </div>
                </div>
                <TextContainerTablet1 />
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] max-w-[168px] min-w-px relative" data-name="Metric" data-node-id="I2024:16377;67:1270103">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[6px] items-center justify-center max-w-[inherit] py-[24px] relative size-full">
                <div className="relative shrink-0 size-[32px]" data-name="Icon" data-node-id="I2024:16377;67:1270103;17:9091">
                  <div className="absolute inset-[8.28%_5.29%_5.77%_5.29%]" data-name="Union" data-node-id="I2024:16377;67:1270103;17:9091;130:10366">
                    <svg className="absolute block inset-0 size-full" fill="none" height="27.5039" preserveAspectRatio="none" viewBox="0 0 28.6162 27.5039" width="28.6162">
                      <path d="M28.6162 27.5039L27.0684 26.4922L20.9248 22.4727H9.23438V20.4727H21.5215L21.7705 20.6357L26.6162 23.8057V5.27441H28.6162V27.5039ZM20.4736 0C21.5778 0.000490504 22.4736 0.895733 22.4736 2V14.3018C22.4736 15.406 21.5778 16.3013 20.4736 16.3018H6.99023L1.64453 20.7959L0.000976562 22.1777V2C0.000976562 0.895431 0.896407 0 2.00098 0H20.4736ZM2.00098 17.8818L5.98145 14.5361L6.26074 14.3018H20.4736V2H2.00098V17.8818Z" fill="var(--session-color)" />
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

function AuthorPictureTablet() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[64px]" data-name="Author Picture" data-node-id="I2024:16377;87:148971;2065:16985;2019:17496">
      <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={imgAuthorPicture} />
    </div>
  );
}

function MenteeDetailsTablet() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16377;87:148971;2065:16985;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[var(--session-color)] text-[17px] w-full" data-node-id="I2024:16377;87:148971;2065:16985;2018:19384">
        Sónia Gomes 🇵🇹
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16377;87:148971;2065:16985;2018:19400">{`UX & Product Design Leader`}</p>
    </div>
  );
}

function MenteeTablet() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16377;87:148971;2065:16985;2019:17539">
      <AuthorPictureTablet />
      <MenteeDetailsTablet />
    </div>
  );
}

function AuthorPictureTablet1() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[64px]" data-name="Author Picture" data-node-id="I2024:16377;87:148971;2082:17038;2019:17496">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAuthorPicture1} />
    </div>
  );
}

function MenteeDetailsTablet1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16377;87:148971;2082:17038;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[var(--session-color)] text-[17px] w-full" data-node-id="I2024:16377;87:148971;2082:17038;2018:19384">
        Owais Iqbal 🇵🇰
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16377;87:148971;2082:17038;2018:19400">
        Senior UX/UI Designer
      </p>
    </div>
  );
}

function MenteeTablet1() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16377;87:148971;2082:17038;2019:17539">
      <AuthorPictureTablet1 />
      <MenteeDetailsTablet1 />
    </div>
  );
}

function AuthorPictureTablet2() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[64px]" data-name="Author Picture" data-node-id="I2024:16377;87:148971;2141:8378;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[161.51%] left-[-25.81%] max-w-none top-[-14.23%] w-[157.23%]" src={imgAuthorPicture2} />
      </div>
    </div>
  );
}

function MenteeDetailsTablet2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16377;87:148971;2141:8378;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[var(--session-color)] text-[17px] w-full whitespace-pre-wrap" data-node-id="I2024:16377;87:148971;2141:8378;2018:19384">{`Marta Fonseca  🇵🇹`}</p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16377;87:148971;2141:8378;2018:19400">
        Digital Product Designer
      </p>
    </div>
  );
}

function MenteeTablet2() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16377;87:148971;2141:8378;2019:17539">
      <AuthorPictureTablet2 />
      <MenteeDetailsTablet2 />
    </div>
  );
}

function AuthorPictureTablet3() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[64px]" data-name="Author Picture" data-node-id="I2024:16377;87:148971;2065:16993;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <ShashankPortrait />
      </div>
    </div>
  );
}

function MenteeDetailsTablet3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16377;87:148971;2065:16993;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[var(--session-color)] text-[17px] w-full" data-node-id="I2024:16377;87:148971;2065:16993;2018:19384">
        Shashank Sharma 🇩🇪
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16377;87:148971;2065:16993;2018:19400">
        UX Student
      </p>
    </div>
  );
}

function MenteeTablet3() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16377;87:148971;2065:16993;2019:17539">
      <AuthorPictureTablet3 />
      <MenteeDetailsTablet3 />
    </div>
  );
}

function AuthorPictureTablet4() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[64px]" data-name="Author Picture" data-node-id="I2024:16377;87:149109;2082:17079;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[-8.13%] max-w-none size-[117.32%] top-[-11.33%]" src={imgAuthorPicture4} />
      </div>
    </div>
  );
}

function MenteeDetailsTablet4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16377;87:149109;2082:17079;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[var(--session-color)] text-[17px] w-full" data-node-id="I2024:16377;87:149109;2082:17079;2018:19384">
        João Fonseca 🇵🇹
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16377;87:149109;2082:17079;2018:19400">
        Fine Arts Student
      </p>
    </div>
  );
}

function MenteeTablet4() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16377;87:149109;2082:17079;2019:17539">
      <AuthorPictureTablet4 />
      <MenteeDetailsTablet4 />
    </div>
  );
}

function AuthorPictureTablet5() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[64px]" data-name="Author Picture" data-node-id="I2024:16377;87:149109;2067:16809;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[-47.74%] max-w-none size-[195.48%] top-[-42.38%]" src={imgAuthorPicture5} />
      </div>
    </div>
  );
}

function MenteeDetailsTablet5() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16377;87:149109;2067:16809;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[var(--session-color)] text-[17px] w-full" data-node-id="I2024:16377;87:149109;2067:16809;2018:19384">
        Devagya Sharma 🇮🇳
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16377;87:149109;2067:16809;2018:19400">
        Senior Product Designer
      </p>
    </div>
  );
}

function MenteeTablet5() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16377;87:149109;2067:16809;2019:17539">
      <AuthorPictureTablet5 />
      <MenteeDetailsTablet5 />
    </div>
  );
}

function AuthorPictureTablet6() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[64px]" data-name="Author Picture" data-node-id="I2024:16377;87:149109;2141:8333;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[109.89%] left-[-3.81%] max-w-none top-[-2.58%] w-[106.97%]" src={imgAuthorPicture6} />
      </div>
    </div>
  );
}

function MenteeDetailsTablet6() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16377;87:149109;2141:8333;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[var(--session-color)] text-[17px] w-full" data-node-id="I2024:16377;87:149109;2141:8333;2018:19384">
        Ester Rafael 🇪🇸
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16377;87:149109;2141:8333;2018:19400">
        Product Designer
      </p>
    </div>
  );
}

function MenteeTablet6() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16377;87:149109;2141:8333;2019:17539">
      <AuthorPictureTablet6 />
      <MenteeDetailsTablet6 />
    </div>
  );
}

function AuthorPictureTablet7() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[64px]" data-name="Author Picture" data-node-id="I2024:16377;87:149109;2141:8419;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[-52.8%] max-w-none size-[301.4%] top-[-6.46%]" src={imgAuthorPicture7} />
      </div>
    </div>
  );
}

function MenteeDetailsTablet7() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16377;87:149109;2141:8419;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[27px] relative shrink-0 text-[var(--session-color)] text-[17px] w-full" data-node-id="I2024:16377;87:149109;2141:8419;2018:19384">
        Igor Brito Lima 🇧🇷
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[21px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16377;87:149109;2141:8419;2018:19400">
        UX Designer
      </p>
    </div>
  );
}

function MenteeTablet7() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16377;87:149109;2141:8419;2019:17539">
      <AuthorPictureTablet7 />
      <MenteeDetailsTablet7 />
    </div>
  );
}

function MarqueeTablet() {
  return (
    <ProjectMarquee className="content-stretch flex flex-col gap-[24px] items-center pb-[24px] pt-[8px] relative shrink-0 w-full z-[3]" data-name="Marquee" data-node-id="I2024:16377;87:149163">
      <MarqueeRow direction="left" itemClassName="gap-[24px] pl-[24px]" data-name="MarqueeTestimonial 1" data-node-id="I2024:16377;87:148971">
        <Client who="andre" size="tablet" />
        <div className="bg-[var(--session-card)] max-w-[392px] relative rounded-lg shrink-0 w-[392px]" data-name="Sónia Gomes  🇵🇹" data-node-id="I2024:16377;87:148971;2065:16985">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[24px] relative size-full">
            <MenteeTablet />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[21px] relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16377;87:148971;2065:16985;2018:19238">
              Rafael asked the right questions to help me understand myself better and what I enjoy doing, then gave me insights I could genuinely build on.
            </p>
          </div>
        </div>
        <Client who="pravin" size="tablet" />
        <div className="bg-[var(--session-card)] max-w-[392px] relative rounded-lg shrink-0 w-[392px]" data-name="Owais Iqbal 🇵🇰" data-node-id="I2024:16377;87:148971;2082:17038">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[24px] relative size-full">
            <MenteeTablet1 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[21px] relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16377;87:148971;2082:17038;2018:19238">
              The session with Rafael was really insightful. He was calm, approachable, and genuinely invested in helping. His feedback was clear, practical, and tailored.
            </p>
          </div>
        </div>
        <div className="bg-[var(--session-card)] max-w-[392px] relative rounded-lg shrink-0 w-[392px]" data-name="Shashank Sharma  🇩🇪" data-node-id="I2024:16377;87:148971;2141:8378">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[24px] relative size-full">
            <MenteeTablet2 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[21px] relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16377;87:148971;2141:8378;2018:19238">
              Rafa was exactly as advertised, a really friendly person and very invested in the world of product and design systems.
            </p>
          </div>
        </div>
        <Client who="glen" size="tablet" />
        <div className="bg-[var(--session-card)] max-w-[392px] relative rounded-lg shrink-0 w-[392px]" data-name="Shashank Sharma  🇩🇪" data-node-id="I2024:16377;87:148971;2065:16993">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[24px] relative size-full">
            <MenteeTablet3 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[21px] relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16377;87:148971;2065:16993;2018:19238">
              Rafael reviewed my resume and portfolio ahead of time, then discussed my strengths and shortcomings with actionable feedback.
            </p>
          </div>
        </div>
      </MarqueeRow>
      <MarqueeRow direction="right" itemClassName="gap-[24px] pl-[24px]" data-name="MarqueeTestimonial 2" data-node-id="I2024:16377;87:149109">
        <Client who="pedro" size="tablet" />
        <div className="bg-[var(--session-card)] max-w-[392px] relative rounded-lg shrink-0 w-[392px]" data-name="João Fonseca 🇵🇹" data-node-id="I2024:16377;87:149109;2082:17079">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[24px] relative size-full">
            <MenteeTablet4 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[21px] relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16377;87:149109;2082:17079;2018:19238">
              He was sharp, direct, and asked the right questions, the kind that make you think differently about problems you thought you already understood.
            </p>
          </div>
        </div>
        <Client who="nicolas" size="tablet" />
        <div className="bg-[var(--session-card)] max-w-[392px] relative rounded-lg shrink-0 w-[392px]" data-name="Devagya Sharma 🇮🇳" data-node-id="I2024:16377;87:149109;2067:16809">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[24px] relative size-full">
            <MenteeTablet5 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[21px] relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16377;87:149109;2067:16809;2018:19238">{`His approach was thought-driven and inductive, helping me think through my positioning. Rafael is filled with positive energy, and he motivated me in several ways. `}</p>
          </div>
        </div>
        <div className="bg-[var(--session-card)] max-w-[392px] relative rounded-lg shrink-0 w-[392px]" data-name="Shashank Sharma  🇩🇪" data-node-id="I2024:16377;87:149109;2141:8333">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[24px] relative size-full">
            <MenteeTablet6 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[21px] relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16377;87:149109;2141:8333;2018:19238">
              Rafael was very helpful and friendly. Having the perspective of an experienced freelance product designer was really valuable.
            </p>
          </div>
        </div>
        <Client who="donovan" size="tablet" />
        <div className="bg-[var(--session-card)] max-w-[392px] relative rounded-lg shrink-0 w-[392px]" data-name="Igor Brito Lima  🇧🇷" data-node-id="I2024:16377;87:149109;2141:8419">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[24px] relative size-full">
            <MenteeTablet7 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[0] relative shrink-0 text-[#ffffffe0] text-[14px] w-full" data-node-id="I2024:16377;87:149109;2141:8419;2018:19238">
              <span className="leading-[21px]">{`Outstanding session! Provided amazing insights into kickstarting a career in product design. `}</span>
              <span className="font-['Manrope:Bold',sans-serif] leading-[21px]">{`I left feeling highly motivated and energized. `}</span>
            </p>
          </div>
        </div>
      </MarqueeRow>
    </ProjectMarquee>
  );
}

function DetailOutcomesTablet() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Detail Outcomes" data-node-id="2024:16377">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[32px] isolate items-center pb-[32px] relative size-full">
          <div className="relative shrink-0 w-full z-[5]" data-name="Section Header" data-node-id="I2024:16377;67:1270184">
            <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[48px] items-center justify-center pt-[104px] px-[var(--site-margin)] relative size-full">
                <HeaderTablet />
                <div className="font-['Manrope:Regular',sans-serif] font-[550] leading-[0] max-w-[640px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full whitespace-pre-wrap" data-node-id="I2024:16377;67:1270184;172:65781">
                  <p className="leading-[32px] mb-0">{`Founders and product teams bring me a new brand, a design system, or a product that has outgrown its design. Designers bring me a portfolio to review, career advice, or a freelance rate to sanity check. If it's something else entirely, that's fine too, I'm happy to listen and help however I can.`}</p>
                  <p className="leading-[32px] mb-0">​</p>
                  <p className="leading-[32px]">{`The first conversation is free. For mentoring, it's my way of giving back.`}</p>
                </div>
              </div>
            </div>
          </div>
          <MetricsTablet />
          <MarqueeTablet />
        </div>
      </div>
    </div>
  );
}

function TabletTablet() {
  return (
    <div className="bg-[var(--session-page)] content-stretch flex flex-col isolate items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-2024_16369" data-height="2345" data-name="Tablet" data-node-id="2024:16369" data-width="720">
      <NavigationTablet />
      <main id="main-content" className="content-stretch flex flex-col items-center outline-none shrink-0 w-full" tabIndex={-1}>
        <DetailHeaderTablet />
        <CustomCalTablet />
        <BookingContact />
        <DetailOutcomesTablet />
      </main>
    </div>
  );
}

function NavigationLaptop() {
  return (
    <nav className="fixed left-0 top-0 z-[4]" data-name="Navigation" data-node-id="2024:16368">
      <div className="content-stretch flex items-start p-[40px] relative size-full">
        <a className="backdrop-blur-[12px] bg-[#242424cc] cursor-pointer h-[48px] min-w-[48px] relative rounded-button-secondary shrink-0" href="/" target="_self" data-name="Button/Secondary" data-node-id="I2024:16368;51:175550">
          <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
            <div className="content-stretch flex gap-[12px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
              <div className="relative shrink-0 size-[16px]" data-name="Icon" data-node-id="I2024:16368;51:175550;29:284185">
                <div className="absolute flex inset-[11.72%_3.46%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I2024:16368;51:175550;29:284185;2039:17497">
                  <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="relative size-full" data-name="Union">
                      <svg className="absolute block inset-0 size-full" fill="none" height="12.25" preserveAspectRatio="none" viewBox="0 0 14.8916 12.25" width="14.8916">
                        <path d="M3.5 7.29492C4.05226 7.29492 4.49996 7.74267 4.5 8.29492V11.25C4.5 11.8023 4.05228 12.25 3.5 12.25H1C0.447715 12.25 -4.38479e-08 11.8023 0 11.25V8.29492C3.67058e-05 7.74267 0.447738 7.29492 1 7.29492H3.5ZM13.8916 7.29492C14.4436 7.29519 14.8916 7.74283 14.8916 8.29492V11.25C14.8916 11.8023 14.4429 12.25 13.8906 12.25H7.19141C6.63912 12.25 6.19141 11.8023 6.19141 11.25V8.29492C6.19144 7.74267 6.63914 7.29492 7.19141 7.29492H13.8916ZM7.7002 0C8.25235 0.000155085 8.70019 0.447813 8.7002 1V3.95508C8.7002 4.50727 8.25235 4.95492 7.7002 4.95508H1C0.447715 4.95508 0 4.50736 0 3.95508V1C3.46142e-06 0.447718 0.447717 0 1 0H7.7002ZM13.8906 0C14.4429 0 14.8906 0.447718 14.8906 1V3.95508C14.8906 4.50736 14.4429 4.95508 13.8906 4.95508H11.3906C10.8385 4.95486 10.3906 4.50723 10.3906 3.95508V1C10.3906 0.44785 10.8385 0.000214349 11.3906 0H13.8906Z" fill="white" fillOpacity="0.88" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px] text-center" data-node-id="I2024:16368;51:175550;4:255">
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
    <div className="absolute content-stretch flex flex-col inset-0 items-center" data-name="Background Image" data-node-id="I2024:16359;429:19880">
      <div className="bg-[var(--session-page)] h-[389px] opacity-28 overflow-clip relative shrink-0 w-full" data-name="Hero Image" data-node-id="I2024:16359;59:592321">
        <AnimatedGrid grid="session">
          <HeaderImage alt="Session header multiple design screens" />
        </AnimatedGrid>
        <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[var(--session-page)] to-[90%]" data-name="gradient" data-node-id="I2024:16359;59:592321;2054:18686" />
      </div>
    </div>
  );
}

function TextLaptop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-center relative shrink-0 text-center w-full" data-name="Text" data-node-id="I2024:16359;49:15034">
      <h2 className="block leading-[31px] relative shrink-0 text-[var(--session-color)] text-[23px] w-full" data-node-id="I2024:16359;24:82920">
        Book a Call
      </h2>
      <h1 className="block leading-[72px] max-w-[860px] relative shrink-0 text-[#ffffffe0] text-[68px] w-full" data-node-id="I2024:16359;24:82919">
        Let’s talk about your project, product, or career
      </h1>
    </div>
  );
}

function TagsLaptop() {
  return (
    <div className="content-center flex flex-wrap gap-[4px_16px] items-center justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I2024:16359;26:121583">
      <div className="relative shrink-0" data-name="Tag">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap">
              New Project
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I2024:16359;65:865417">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I2024:16359;65:865417;26:121536">
              Design Talk
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I2024:16359;65:865469">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[3px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I2024:16359;65:865469;26:121536">
              Mentoring
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadlinesLaptop() {
  return (
    <div className="relative shrink-0 w-full" data-name="Headlines" data-node-id="I2024:16359;24:82739">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-center px-[40px] relative size-full">
          <TextLaptop />
          <TagsLaptop />
        </div>
      </div>
    </div>
  );
}

function TopLaptop() {
  return (
    <div className="content-stretch flex flex-col gap-[104px] items-center pb-[112px] pt-[224px] relative shrink-0 w-full z-[2]" data-name="Top" data-node-id="I2024:16359;58:565118">
      <BackgroundImageLaptop />
      <HeadlinesLaptop />
    </div>
  );
}

function DetailHeaderLaptop() {
  return (
    <div className="relative shrink-0 w-full z-[3]" data-name="Detail Header" data-node-id="2024:16359">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-center relative size-full">
          <TopLaptop />
        </div>
      </div>
    </div>
  );
}

function CustomCalLaptop() {
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="CustomCal" data-node-id="2030:17584">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[40px] relative size-full">
          <BookingCalendar initialHeight={562} data-node-id="2027:17541" data-node-name="Embed" data-node-type="WIDGET" />
        </div>
      </div>
    </div>
  );
}

function HeaderLaptop() {
  return (
    <div className="content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[608px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I2024:16366;67:1270184;172:65869">
      <h2 className="block leading-[26px] relative shrink-0 text-[var(--session-color)] text-[18px] w-full" data-node-id="I2024:16366;67:1270184;50:48282">
        How I can help
      </h2>
      <h3 className="block leading-[50px] relative shrink-0 text-[#ffffffe0] text-[45px] w-full" data-node-id="I2024:16366;67:1270184;50:48283">
        Over 20 years helping teams and designers build <Highlight color="var(--session-color)">better</Highlight> products
      </h3>
    </div>
  );
}

function TextContainerLaptop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I2024:16366;67:1270101;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[51px] mb-[-6px] relative shrink-0 text-[#ffffffe0] text-[33px] whitespace-nowrap" data-node-id="I2024:16366;67:1270101;17:9093">
        <CountUp>44</CountUp>
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] min-w-full relative shrink-0 text-[#ffffffb8] text-[16px] w-[min-content]" data-node-id="I2024:16366;67:1270101;17:9101">
        people empowered
      </p>
    </div>
  );
}

function TextContainerLaptop1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I2024:16366;67:1270102;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[51px] mb-[-6px] relative shrink-0 text-[#ffffffe0] text-[33px] whitespace-nowrap" data-node-id="I2024:16366;67:1270102;17:9093">
        <CountUp>70</CountUp>
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] min-w-full relative shrink-0 text-[#ffffffb8] text-[16px] w-[min-content]" data-node-id="I2024:16366;67:1270102;17:9101">
        sessions booked
      </p>
    </div>
  );
}

function TextContainerLaptop2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I2024:16366;67:1270103;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[51px] mb-[-6px] relative shrink-0 text-[#ffffffe0] text-[33px] whitespace-nowrap" data-node-id="I2024:16366;67:1270103;17:9093">
        <CountUp>4,438</CountUp>
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] min-w-full relative shrink-0 text-[#ffffffb8] text-[16px] w-[min-content]" data-node-id="I2024:16366;67:1270103;17:9101">
        minutes together
      </p>
    </div>
  );
}

function MetricsLaptop() {
  return (
    <div className="relative shrink-0 w-full z-[4]" data-name="Metrics" data-node-id="I2024:16366;67:1270100">
      <div className="flex flex-row justify-center size-full">
        <div className="content-start flex flex-wrap gap-[32px] items-start justify-center px-[40px] relative size-full">
          <div className="flex-[1_0_0] max-w-[200px] min-w-px relative" data-name="Metric" data-node-id="I2024:16366;67:1270101">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[4px] items-center justify-center max-w-[inherit] py-[8px] relative size-full">
                <div className="relative shrink-0 size-[32px]" data-name="Icon" data-node-id="I2024:16366;67:1270101;17:9091">
                  <div className="absolute inset-[8.2%_0.59%]" data-name="Union" data-node-id="I2024:16366;67:1270101;17:9091;131:3345">
                    <svg className="absolute block inset-0 size-full" fill="none" height="26.75" preserveAspectRatio="none" viewBox="0 0 31.625 26.75" width="31.625">
                      <path d="M11.8438 15.25C14.9214 15.25 17.7695 15.8729 19.8945 16.9385C21.9459 17.9672 23.6875 19.6189 23.6875 21.8125V24.5C23.6875 25.7426 22.6801 26.75 21.4375 26.75H2.25C1.00736 26.75 0 25.7426 0 24.5V21.8125C0 19.6189 1.74163 17.9672 3.79297 16.9385C5.91798 15.8729 8.76608 15.25 11.8438 15.25ZM24.5615 15.251C25.9093 15.251 27.6307 16.0184 28.9658 17.0762C30.3084 18.1401 31.6249 19.7903 31.625 21.8125V24.5C31.6248 25.7424 30.6174 26.7499 29.375 26.75H25.6865V24.25H29.125V21.8125C29.1249 20.9009 28.4959 19.8942 27.4131 19.0361C26.3228 18.1723 25.1375 17.751 24.5615 17.751V15.251ZM11.8438 17.75C9.07086 17.75 6.62221 18.3167 4.91309 19.1738C3.13043 20.0678 2.5 21.0721 2.5 21.8125V24.25H21.1875V21.8125C21.1875 21.0721 20.5571 20.0678 18.7744 19.1738C17.0653 18.3167 14.6166 17.75 11.8438 17.75ZM11.8438 0C15.4681 0 18.4062 2.93813 18.4062 6.5625C18.4062 10.1869 15.4681 13.125 11.8438 13.125C8.21938 13.125 5.28125 10.1869 5.28125 6.5625C5.28125 2.93813 8.21938 0 11.8438 0ZM18.4062 0C22.0306 0 24.9688 2.93813 24.9688 6.5625C24.9688 10.1869 22.0306 13.125 18.4062 13.125V10.625C20.6499 10.625 22.4688 8.80616 22.4688 6.5625C22.4688 4.31884 20.6499 2.5 18.4062 2.5V0ZM11.8438 2.5C9.60009 2.5 7.78125 4.31884 7.78125 6.5625C7.78125 8.80616 9.60009 10.625 11.8438 10.625C14.0874 10.625 15.9062 8.80616 15.9062 6.5625C15.9062 4.31884 14.0874 2.5 11.8438 2.5Z" fill="var(--session-color)" />
                    </svg>
                  </div>
                </div>
                <TextContainerLaptop />
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] max-w-[200px] min-w-px relative" data-name="Metric" data-node-id="I2024:16366;67:1270102">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[4px] items-center justify-center max-w-[inherit] py-[8px] relative size-full">
                <div className="relative shrink-0 size-[32px]" data-name="Icon" data-node-id="I2024:16366;67:1270102;17:9091">
                  <div className="absolute inset-[2.34%_10.11%_4.13%_10.11%]" data-name="Union" data-node-id="I2024:16366;67:1270102;17:9091;137:3521">
                    <svg className="absolute block inset-0 size-full" fill="none" height="29.9287" preserveAspectRatio="none" viewBox="0 0 25.5293 29.9287" width="25.5293">
                      <path d="M8.4873 3.60547H17.041V0H19.541V3.60547H23.2793C24.5217 3.60576 25.5293 4.61301 25.5293 5.85547V27.6787C25.5293 28.9212 24.5217 29.9284 23.2793 29.9287H2.25C1.00736 29.9287 0 28.9214 0 27.6787V5.85547C0 4.61283 1.00736 3.60547 2.25 3.60547H5.9873V0H8.4873V3.60547ZM2.5 27.4287H23.0293V12.668H2.5V27.4287ZM17.0098 15.0625L18.0195 15.7979L12.6504 23.1729L11.9121 24.1875L10.9014 23.4453L7.78027 21.1582L8.51953 20.1494L9.25879 19.1416L11.3672 20.6875L15.999 14.3271L17.0098 15.0625ZM2.5 10.168H23.0293V6.10547H2.5V10.168Z" fill="var(--session-color)" />
                    </svg>
                  </div>
                </div>
                <TextContainerLaptop1 />
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] max-w-[200px] min-w-px relative" data-name="Metric" data-node-id="I2024:16366;67:1270103">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[4px] items-center justify-center max-w-[inherit] py-[8px] relative size-full">
                <div className="relative shrink-0 size-[32px]" data-name="Icon" data-node-id="I2024:16366;67:1270103;17:9091">
                  <div className="absolute inset-[7.5%_4.51%_4.33%_4.51%]" data-name="Union" data-node-id="I2024:16366;67:1270103;17:9091;130:10366">
                    <svg className="absolute block inset-0 size-full" fill="none" height="28.2168" preserveAspectRatio="none" viewBox="0 0 29.1152 28.2168" width="29.1152">
                      <path d="M29.1152 28.2168L27.1807 26.9512L21.0996 22.9727H9.4834V20.4727H21.8447L22.1562 20.6768L26.6152 23.5928V5.52441H29.1152V28.2168ZM20.7227 0C21.9649 0.000490522 22.9727 1.00766 22.9727 2.25V14.5518C22.9726 15.7941 21.9649 16.8013 20.7227 16.8018H7.33008L2.05469 21.2373L-0.000976562 22.9648V2.25C-0.000976562 1.00736 1.00736 0 2.25 0H20.7227ZM2.5 17.5957L6.06934 14.5947L6.41895 14.3018H20.4727V2.5H2.5V17.5957Z" fill="var(--session-color)" />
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

function AuthorPictureLaptop() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[80px]" data-name="Author Picture" data-node-id="I2024:16366;87:148971;2065:16985;2019:17496">
      <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={imgAuthorPicture} />
    </div>
  );
}

function MenteeDetailsLaptop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16366;87:148971;2065:16985;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[var(--session-color)] text-[18px] w-full" data-node-id="I2024:16366;87:148971;2065:16985;2018:19384">
        Sónia Gomes 🇵🇹
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16366;87:148971;2065:16985;2018:19400">{`UX & Product Design Leader`}</p>
    </div>
  );
}

function MenteeLaptop() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16366;87:148971;2065:16985;2019:17539">
      <AuthorPictureLaptop />
      <MenteeDetailsLaptop />
    </div>
  );
}

function AuthorPictureLaptop1() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[80px]" data-name="Author Picture" data-node-id="I2024:16366;87:148971;2082:17038;2019:17496">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAuthorPicture1} />
    </div>
  );
}

function MenteeDetailsLaptop1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16366;87:148971;2082:17038;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[var(--session-color)] text-[18px] w-full" data-node-id="I2024:16366;87:148971;2082:17038;2018:19384">
        Owais Iqbal 🇵🇰
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16366;87:148971;2082:17038;2018:19400">
        Senior UX/UI Designer
      </p>
    </div>
  );
}

function MenteeLaptop1() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16366;87:148971;2082:17038;2019:17539">
      <AuthorPictureLaptop1 />
      <MenteeDetailsLaptop1 />
    </div>
  );
}

function AuthorPictureLaptop2() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[80px]" data-name="Author Picture" data-node-id="I2024:16366;87:148971;2141:8378;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[161.51%] left-[-25.81%] max-w-none top-[-14.23%] w-[157.23%]" src={imgAuthorPicture2} />
      </div>
    </div>
  );
}

function MenteeDetailsLaptop2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16366;87:148971;2141:8378;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[var(--session-color)] text-[18px] w-full whitespace-pre-wrap" data-node-id="I2024:16366;87:148971;2141:8378;2018:19384">{`Marta Fonseca  🇵🇹`}</p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16366;87:148971;2141:8378;2018:19400">
        Digital Product Designer
      </p>
    </div>
  );
}

function MenteeLaptop2() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16366;87:148971;2141:8378;2019:17539">
      <AuthorPictureLaptop2 />
      <MenteeDetailsLaptop2 />
    </div>
  );
}

function AuthorPictureLaptop3() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[80px]" data-name="Author Picture" data-node-id="I2024:16366;87:148971;2065:16993;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <ShashankPortrait />
      </div>
    </div>
  );
}

function MenteeDetailsLaptop3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16366;87:148971;2065:16993;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[var(--session-color)] text-[18px] w-full" data-node-id="I2024:16366;87:148971;2065:16993;2018:19384">
        Shashank Sharma 🇩🇪
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16366;87:148971;2065:16993;2018:19400">
        UX Student
      </p>
    </div>
  );
}

function MenteeLaptop3() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16366;87:148971;2065:16993;2019:17539">
      <AuthorPictureLaptop3 />
      <MenteeDetailsLaptop3 />
    </div>
  );
}

function AuthorPictureLaptop4() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[80px]" data-name="Author Picture" data-node-id="I2024:16366;87:149109;2082:17079;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[-8.13%] max-w-none size-[117.32%] top-[-11.33%]" src={imgAuthorPicture4} />
      </div>
    </div>
  );
}

function MenteeDetailsLaptop4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16366;87:149109;2082:17079;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[var(--session-color)] text-[18px] w-full" data-node-id="I2024:16366;87:149109;2082:17079;2018:19384">
        João Fonseca 🇵🇹
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16366;87:149109;2082:17079;2018:19400">
        Fine Arts Student
      </p>
    </div>
  );
}

function MenteeLaptop4() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16366;87:149109;2082:17079;2019:17539">
      <AuthorPictureLaptop4 />
      <MenteeDetailsLaptop4 />
    </div>
  );
}

function AuthorPictureLaptop5() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[80px]" data-name="Author Picture" data-node-id="I2024:16366;87:149109;2067:16809;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[-47.74%] max-w-none size-[195.48%] top-[-42.38%]" src={imgAuthorPicture5} />
      </div>
    </div>
  );
}

function MenteeDetailsLaptop5() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16366;87:149109;2067:16809;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[var(--session-color)] text-[18px] w-full" data-node-id="I2024:16366;87:149109;2067:16809;2018:19384">
        Devagya Sharma 🇮🇳
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16366;87:149109;2067:16809;2018:19400">
        Senior Product Designer
      </p>
    </div>
  );
}

function MenteeLaptop5() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16366;87:149109;2067:16809;2019:17539">
      <AuthorPictureLaptop5 />
      <MenteeDetailsLaptop5 />
    </div>
  );
}

function AuthorPictureLaptop6() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[80px]" data-name="Author Picture" data-node-id="I2024:16366;87:149109;2141:8333;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[109.89%] left-[-3.81%] max-w-none top-[-2.58%] w-[106.97%]" src={imgAuthorPicture6} />
      </div>
    </div>
  );
}

function MenteeDetailsLaptop6() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16366;87:149109;2141:8333;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[var(--session-color)] text-[18px] w-full" data-node-id="I2024:16366;87:149109;2141:8333;2018:19384">
        Ester Rafael 🇪🇸
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16366;87:149109;2141:8333;2018:19400">
        Product Designer
      </p>
    </div>
  );
}

function MenteeLaptop6() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16366;87:149109;2141:8333;2019:17539">
      <AuthorPictureLaptop6 />
      <MenteeDetailsLaptop6 />
    </div>
  );
}

function AuthorPictureLaptop7() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[80px]" data-name="Author Picture" data-node-id="I2024:16366;87:149109;2141:8419;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[-52.8%] max-w-none size-[301.4%] top-[-6.46%]" src={imgAuthorPicture7} />
      </div>
    </div>
  );
}

function MenteeDetailsLaptop7() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16366;87:149109;2141:8419;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[var(--session-color)] text-[18px] w-full" data-node-id="I2024:16366;87:149109;2141:8419;2018:19384">
        Igor Brito Lima 🇧🇷
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16366;87:149109;2141:8419;2018:19400">
        UX Designer
      </p>
    </div>
  );
}

function MenteeLaptop7() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16366;87:149109;2141:8419;2019:17539">
      <AuthorPictureLaptop7 />
      <MenteeDetailsLaptop7 />
    </div>
  );
}

function MarqueeLaptop() {
  return (
    <ProjectMarquee className="content-stretch flex flex-col gap-[32px] items-center py-[32px] relative shrink-0 w-full z-[3]" data-name="Marquee" data-node-id="I2024:16366;87:149163">
      <MarqueeRow direction="left" itemClassName="gap-[32px] pl-[32px]" data-name="MarqueeTestimonial 1" data-node-id="I2024:16366;87:148971">
        <Client who="andre" size="laptop" />
        <div className="bg-[var(--session-card)] max-w-[448px] relative rounded-lg shrink-0 w-[448px]" data-name="Sónia Gomes  🇵🇹" data-node-id="I2024:16366;87:148971;2065:16985">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[32px] relative size-full">
            <MenteeLaptop />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16366;87:148971;2065:16985;2018:19238">
              Rafael asked the right questions to help me understand myself better and what I enjoy doing, then gave me insights I could genuinely build on.
            </p>
          </div>
        </div>
        <Client who="pravin" size="laptop" />
        <div className="bg-[var(--session-card)] max-w-[448px] relative rounded-lg shrink-0 w-[448px]" data-name="Owais Iqbal 🇵🇰" data-node-id="I2024:16366;87:148971;2082:17038">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[32px] relative size-full">
            <MenteeLaptop1 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16366;87:148971;2082:17038;2018:19238">
              The session with Rafael was really insightful. He was calm, approachable, and genuinely invested in helping. His feedback was clear, practical, and tailored.
            </p>
          </div>
        </div>
        <div className="bg-[var(--session-card)] max-w-[448px] relative rounded-lg shrink-0 w-[448px]" data-name="Shashank Sharma  🇩🇪" data-node-id="I2024:16366;87:148971;2141:8378">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[32px] relative size-full">
            <MenteeLaptop2 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16366;87:148971;2141:8378;2018:19238">
              Rafa was exactly as advertised, a really friendly person and very invested in the world of product and design systems.
            </p>
          </div>
        </div>
        <Client who="glen" size="laptop" />
        <div className="bg-[var(--session-card)] max-w-[448px] relative rounded-lg shrink-0 w-[448px]" data-name="Shashank Sharma  🇩🇪" data-node-id="I2024:16366;87:148971;2065:16993">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[32px] relative size-full">
            <MenteeLaptop3 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16366;87:148971;2065:16993;2018:19238">
              Rafael reviewed my resume and portfolio ahead of time, then discussed my strengths and shortcomings with actionable feedback.
            </p>
          </div>
        </div>
      </MarqueeRow>
      <MarqueeRow direction="right" itemClassName="gap-[32px] pl-[32px]" data-name="MarqueeTestimonial 2" data-node-id="I2024:16366;87:149109">
        <Client who="pedro" size="laptop" />
        <div className="bg-[var(--session-card)] max-w-[448px] relative rounded-lg shrink-0 w-[448px]" data-name="João Fonseca 🇵🇹" data-node-id="I2024:16366;87:149109;2082:17079">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[32px] relative size-full">
            <MenteeLaptop4 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16366;87:149109;2082:17079;2018:19238">
              He was sharp, direct, and asked the right questions, the kind that make you think differently about problems you thought you already understood.
            </p>
          </div>
        </div>
        <Client who="nicolas" size="laptop" />
        <div className="bg-[var(--session-card)] max-w-[448px] relative rounded-lg shrink-0 w-[448px]" data-name="Devagya Sharma 🇮🇳" data-node-id="I2024:16366;87:149109;2067:16809">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[32px] relative size-full">
            <MenteeLaptop5 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16366;87:149109;2067:16809;2018:19238">{`His approach was thought-driven and inductive, helping me think through my positioning. Rafael is filled with positive energy, and he motivated me in several ways. `}</p>
          </div>
        </div>
        <div className="bg-[var(--session-card)] max-w-[448px] relative rounded-lg shrink-0 w-[448px]" data-name="Shashank Sharma  🇩🇪" data-node-id="I2024:16366;87:149109;2141:8333">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[32px] relative size-full">
            <MenteeLaptop6 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16366;87:149109;2141:8333;2018:19238">
              Rafael was very helpful and friendly. Having the perspective of an experienced freelance product designer was really valuable.
            </p>
          </div>
        </div>
        <Client who="donovan" size="laptop" />
        <div className="bg-[var(--session-card)] max-w-[448px] relative rounded-lg shrink-0 w-[448px]" data-name="Igor Brito Lima  🇧🇷" data-node-id="I2024:16366;87:149109;2141:8419">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[32px] relative size-full">
            <MenteeLaptop7 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[0] relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16366;87:149109;2141:8419;2018:19238">
              <span className="leading-[24px]">{`Outstanding session! Provided amazing insights into kickstarting a career in product design. `}</span>
              <span className="font-['Manrope:Bold',sans-serif] leading-[24px]">{`I left feeling highly motivated and energized. `}</span>
            </p>
          </div>
        </div>
      </MarqueeRow>
    </ProjectMarquee>
  );
}

function DetailOutcomesLaptop() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Detail Outcomes" data-node-id="2024:16366">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[48px] isolate items-center pb-[40px] relative size-full">
          <div className="relative shrink-0 w-full z-[5]" data-name="Section Header" data-node-id="I2024:16366;67:1270184">
            <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[56px] items-center justify-center pt-[144px] px-[40px] relative size-full">
                <HeaderLaptop />
                <div className="font-['Manrope:Regular',sans-serif] font-[550] leading-[0] max-w-[720px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full whitespace-pre-wrap" data-node-id="I2024:16366;67:1270184;172:65781">
                  <p className="leading-[33px] mb-0">{`Founders and product teams bring me a new brand, a design system, or a product that has outgrown its design. Designers bring me a portfolio to review, career advice, or a freelance rate to sanity check. If it's something else entirely, that's fine too, I'm happy to listen and help however I can.`}</p>
                  <p className="leading-[33px] mb-0">​</p>
                  <p className="leading-[33px]">{`The first conversation is free. For mentoring, it's my way of giving back.`}</p>
                </div>
              </div>
            </div>
          </div>
          <MetricsLaptop />
          <MarqueeLaptop />
        </div>
      </div>
    </div>
  );
}

function LaptopLaptop() {
  return (
    <div className="bg-[var(--session-page)] content-stretch flex flex-col isolate items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-2024_16358" data-height="2555" data-name="Laptop" data-node-id="2024:16358" data-width="1140">
      <NavigationLaptop />
      <main id="main-content" className="content-stretch flex flex-col items-center outline-none shrink-0 w-full" tabIndex={-1}>
        <DetailHeaderLaptop />
        <CustomCalLaptop />
        <BookingContact />
        <DetailOutcomesLaptop />
      </main>
    </div>
  );
}

function NavigationDesktop() {
  return (
    <nav className="fixed left-0 top-0 z-[4]" data-name="Navigation" data-node-id="2024:16357">
      <div className="content-stretch flex items-start p-[48px] relative size-full">
        <a className="backdrop-blur-[12px] bg-[#242424cc] cursor-pointer h-[48px] min-w-[48px] relative rounded-button-secondary shrink-0" href="/" target="_self" data-name="Button/Secondary" data-node-id="I2024:16357;51:175550">
          <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
            <div className="content-stretch flex gap-[12px] items-center justify-center min-w-[inherit] px-[16px] relative size-full">
              <div className="relative shrink-0 size-[16px]" data-name="Icon" data-node-id="I2024:16357;51:175550;29:284185">
                <div className="absolute flex inset-[11.72%_3.46%] items-center justify-center" style={{ containerType: "size" }} data-node-id="I2024:16357;51:175550;29:284185;2039:17497">
                  <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="relative size-full" data-name="Union">
                      <svg className="absolute block inset-0 size-full" fill="none" height="12.25" preserveAspectRatio="none" viewBox="0 0 14.8916 12.25" width="14.8916">
                        <path d="M3.5 7.29492C4.05226 7.29492 4.49996 7.74267 4.5 8.29492V11.25C4.5 11.8023 4.05228 12.25 3.5 12.25H1C0.447715 12.25 -4.38479e-08 11.8023 0 11.25V8.29492C3.67058e-05 7.74267 0.447738 7.29492 1 7.29492H3.5ZM13.8916 7.29492C14.4436 7.29519 14.8916 7.74283 14.8916 8.29492V11.25C14.8916 11.8023 14.4429 12.25 13.8906 12.25H7.19141C6.63912 12.25 6.19141 11.8023 6.19141 11.25V8.29492C6.19144 7.74267 6.63914 7.29492 7.19141 7.29492H13.8916ZM7.7002 0C8.25235 0.000155085 8.70019 0.447813 8.7002 1V3.95508C8.7002 4.50727 8.25235 4.95492 7.7002 4.95508H1C0.447715 4.95508 0 4.50736 0 3.95508V1C3.46142e-06 0.447718 0.447717 0 1 0H7.7002ZM13.8906 0C14.4429 0 14.8906 0.447718 14.8906 1V3.95508C14.8906 4.50736 14.4429 4.95508 13.8906 4.95508H11.3906C10.8385 4.95486 10.3906 4.50723 10.3906 3.95508V1C10.3906 0.44785 10.8385 0.000214349 11.3906 0H13.8906Z" fill="white" fillOpacity="0.88" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold',sans-serif] font-bold leading-[26px] min-w-px relative text-[#ffffffe0] text-[18px] text-center" data-node-id="I2024:16357;51:175550;4:255">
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
    <div className="absolute content-stretch flex flex-col inset-0 items-center" data-name="Background Image" data-node-id="I2024:16348;429:19880">
      <div className="bg-[var(--session-page)] h-[389px] opacity-28 overflow-clip relative shrink-0 w-full" data-name="Hero Image" data-node-id="I2024:16348;59:592321">
        <AnimatedGrid grid="session">
          <HeaderImage alt="Session header multiple design screens" />
        </AnimatedGrid>
        <div className="absolute bg-gradient-to-b from-[#05050500] from-[24%] inset-0 to-[var(--session-page)] to-[90%]" data-name="gradient" data-node-id="I2024:16348;59:592321;2054:18686" />
      </div>
    </div>
  );
}

function TextDesktop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[8px] items-center relative shrink-0 text-center w-full" data-name="Text" data-node-id="I2024:16348;49:15034">
      <h2 className="block leading-[34px] relative shrink-0 text-[var(--session-color)] text-[23px] w-full" data-node-id="I2024:16348;24:82920">
        Book a Call
      </h2>
      <h1 className="block leading-[89px] max-w-[1080px] relative shrink-0 text-[#ffffffe0] text-[84px] w-full" data-node-id="I2024:16348;24:82919">
        Let’s talk about your project, product, or career
      </h1>
    </div>
  );
}

function TagsDesktop() {
  return (
    <div className="content-center flex flex-wrap gap-[4px_16px] items-center justify-center relative shrink-0 w-full" data-name="Tags" data-node-id="I2024:16348;26:121583">
      <div className="relative shrink-0" data-name="Tag">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap">
              New Project
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I2024:16348;65:865417">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I2024:16348;65:865417;26:121536">
              Design Talk
            </p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0" data-name="Tag" data-node-id="I2024:16348;65:865469">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <IconHashtag className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] relative shrink-0 text-[#ffffffb8] text-[16px] text-center whitespace-nowrap" data-node-id="I2024:16348;65:865469;26:121536">
              Mentoring
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadlinesDesktop() {
  return (
    <div className="relative shrink-0 w-full" data-name="Headlines" data-node-id="I2024:16348;24:82739">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center px-[48px] relative size-full">
          <TextDesktop />
          <TagsDesktop />
        </div>
      </div>
    </div>
  );
}

function TopDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[112px] items-center pb-[136px] pt-[264px] relative shrink-0 w-full z-[2]" data-name="Top" data-node-id="I2024:16348;58:565118">
      <BackgroundImageDesktop />
      <HeadlinesDesktop />
    </div>
  );
}

function DetailHeaderDesktop() {
  return (
    <div className="relative shrink-0 w-full z-[3]" data-name="Detail Header" data-node-id="2024:16348">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col isolate items-center justify-center relative size-full">
          <TopDesktop />
        </div>
      </div>
    </div>
  );
}

function CustomCalDesktop() {
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="CustomCal" data-node-id="2030:17585">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[48px] relative size-full">
          <BookingCalendar initialHeight={562} data-node-id="2027:17556" data-node-name="Embed" data-node-type="WIDGET" />
        </div>
      </div>
    </div>
  );
}

function HeaderDesktop() {
  return (
    <div className="content-stretch flex flex-col font-['Manrope:Bold',sans-serif] font-bold gap-[2px] items-center max-w-[640px] relative shrink-0 text-center w-full" data-name="Header" data-node-id="I2024:16355;67:1270184;172:65869">
      <h2 className="block leading-[26px] relative shrink-0 text-[var(--session-color)] text-[18px] w-full" data-node-id="I2024:16355;67:1270184;50:48282">
        How I can help
      </h2>
      <h3 className="block leading-[53px] relative shrink-0 text-[#ffffffe0] text-[47px] w-full" data-node-id="I2024:16355;67:1270184;50:48283">
        Over 20 years helping teams and designers build <Highlight color="var(--session-color)">better</Highlight> products
      </h3>
    </div>
  );
}

function TextContainerDesktop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I2024:16355;67:1270101;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[1.35] mb-[-3px] relative shrink-0 text-[#ffffffe0] text-[35px] whitespace-nowrap" data-node-id="I2024:16355;67:1270101;17:9093">
        <CountUp>44</CountUp>
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] min-w-full relative shrink-0 text-[#ffffffb8] text-[16px] w-[min-content]" data-node-id="I2024:16355;67:1270101;17:9101">
        people empowered
      </p>
    </div>
  );
}

function TextContainerDesktop1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I2024:16355;67:1270102;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[1.35] mb-[-3px] relative shrink-0 text-[#ffffffe0] text-[35px] whitespace-nowrap" data-node-id="I2024:16355;67:1270102;17:9093">
        <CountUp>70</CountUp>
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] min-w-full relative shrink-0 text-[#ffffffb8] text-[16px] w-[min-content]" data-node-id="I2024:16355;67:1270102;17:9101">
        sessions booked
      </p>
    </div>
  );
}

function TextContainerDesktop2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-center justify-center relative shrink-0 text-center w-full" data-name="Text Container" data-node-id="I2024:16355;67:1270103;17:9092">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[1.35] mb-[-3px] relative shrink-0 text-[#ffffffe0] text-[35px] whitespace-nowrap" data-node-id="I2024:16355;67:1270103;17:9093">
        <CountUp>4,438</CountUp>
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] min-w-full relative shrink-0 text-[#ffffffb8] text-[16px] w-[min-content]" data-node-id="I2024:16355;67:1270103;17:9101">
        minutes together
      </p>
    </div>
  );
}

function MetricsDesktop() {
  return (
    <div className="relative shrink-0 w-full z-[4]" data-name="Metrics" data-node-id="I2024:16355;67:1270100">
      <div className="flex flex-row justify-center size-full">
        <div className="content-start flex flex-wrap gap-[40px] items-start justify-center px-[48px] relative size-full">
          <div className="flex-[1_0_0] max-w-[216px] min-w-px relative" data-name="Metric" data-node-id="I2024:16355;67:1270101">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[6px] items-center justify-center max-w-[inherit] py-[8px] relative size-full">
                <div className="relative shrink-0 size-[40px]" data-name="Icon" data-node-id="I2024:16355;67:1270101;17:9091">
                  <div className="absolute inset-[8.36%_0.74%]" data-name="Union" data-node-id="I2024:16355;67:1270101;17:9091;131:3345">
                    <svg className="absolute block inset-0 size-full" fill="none" height="33.3125" preserveAspectRatio="none" viewBox="0 0 39.4062 33.3125" width="39.4062">
                      <path d="M14.7422 19.0625C18.5819 19.0625 22.1324 19.8401 24.7783 21.167C27.3357 22.4495 29.4844 24.4975 29.4844 27.2031V30.8125C29.4844 32.1932 28.3651 33.3125 26.9844 33.3125H2.5C1.11929 33.3125 0 32.1932 0 30.8125V27.2031C0 24.4975 2.14869 22.4495 4.70605 21.167C7.35198 19.8401 10.9025 19.0625 14.7422 19.0625ZM30.6396 19.0645C32.3054 19.0645 34.4436 20.0153 36.1064 21.333C37.7781 22.6577 39.4061 24.7032 39.4062 27.2031V30.8125C39.4061 32.193 38.2868 33.3125 36.9062 33.3125H32.0459V30.3125H36.4062V27.2031C36.4061 26.0359 35.6031 24.7623 34.2432 23.6846C32.8741 22.5997 31.379 22.0645 30.6396 22.0645V19.0645ZM14.7422 22.0625C11.2684 22.0625 8.19758 22.7721 6.05078 23.8486C3.8157 24.9695 3 26.2413 3 27.2031V30.3125H26.4844V27.2031C26.4844 26.2413 25.6687 24.9695 23.4336 23.8486C21.2868 22.7721 18.2159 22.0625 14.7422 22.0625ZM14.7422 0C19.2381 0 22.8828 3.64468 22.8828 8.14062C22.8828 12.6366 19.2381 16.2812 14.7422 16.2812C10.2462 16.2812 6.60156 12.6366 6.60156 8.14062C6.60156 3.64468 10.2462 0 14.7422 0ZM22.9453 0C27.4413 0 31.0859 3.64468 31.0859 8.14062C31.0859 12.6366 27.4413 16.2812 22.9453 16.2812V13.2812C25.7844 13.2812 28.0859 10.9797 28.0859 8.14062C28.0859 5.30154 25.7844 3 22.9453 3V0ZM14.7422 3C11.9031 3 9.60156 5.30154 9.60156 8.14062C9.60156 10.9797 11.9031 13.2812 14.7422 13.2812C17.5813 13.2812 19.8828 10.9797 19.8828 8.14062C19.8828 5.30154 17.5813 3 14.7422 3Z" fill="var(--session-color)" />
                    </svg>
                  </div>
                </div>
                <TextContainerDesktop />
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] max-w-[216px] min-w-px relative" data-name="Metric" data-node-id="I2024:16355;67:1270102">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[6px] items-center justify-center max-w-[inherit] py-[8px] relative size-full">
                <div className="relative shrink-0 size-[40px]" data-name="Icon" data-node-id="I2024:16355;67:1270102;17:9091">
                  <div className="absolute inset-[2.34%_10.27%_4.28%_10.27%]" data-name="Union" data-node-id="I2024:16355;67:1270102;17:9091;137:3521">
                    <svg className="absolute block inset-0 size-full" fill="none" height="37.3486" preserveAspectRatio="none" viewBox="0 0 31.7861 37.3486" width="31.7861">
                      <path d="M10.4844 4.56934H21.3018V0H24.3018V4.56934H29.2861C30.6668 4.56943 31.7861 5.68868 31.7861 7.06934V34.8486C31.7861 36.2293 30.6668 37.3485 29.2861 37.3486H2.5C1.11929 37.3486 0 36.2293 0 34.8486V7.06934C0 5.68862 1.11929 4.56934 2.5 4.56934H7.48438V0H10.4844V4.56934ZM3 34.3486H28.7861V15.7725H3V34.3486ZM22.4121 19.7109L15.7002 28.9297L14.8145 30.1465L13.6006 29.2568L9.7002 26.3975L11.4736 23.9775L14.1602 25.9463L19.9863 17.9453L22.4121 19.7109ZM3 12.7725H28.7861V7.56934H3V12.7725Z" fill="var(--session-color)" />
                    </svg>
                  </div>
                </div>
                <TextContainerDesktop1 />
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] max-w-[216px] min-w-px relative" data-name="Metric" data-node-id="I2024:16355;67:1270103">
            <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[6px] items-center justify-center max-w-[inherit] py-[8px] relative size-full">
                <div className="relative shrink-0 size-[40px]" data-name="Icon" data-node-id="I2024:16355;67:1270103;17:9091">
                  <div className="absolute inset-[7.65%_4.66%_4.62%_4.66%]" data-name="Union" data-node-id="I2024:16355;67:1270103;17:9091;130:10366">
                    <svg className="absolute block inset-0 size-full" fill="none" height="35.0918" preserveAspectRatio="none" viewBox="0 0 36.2695 35.0918" width="36.2695">
                      <path d="M36.2695 35.0918L33.9482 33.5732L26.333 28.5908H11.793V25.5908H27.2256L27.6006 25.8359L33.2695 29.5439V6.84277H36.2695V35.0918ZM26.0898 0C27.4704 0.000131934 28.5898 1.11937 28.5898 2.5V18.377C28.5898 19.7576 27.4704 20.8768 26.0898 20.877H9.07715L2.46484 26.4365L0 28.5088V2.5C0 1.11929 1.11929 0 2.5 0H26.0898ZM3 22.0664L7.56445 18.2295L7.9834 17.877H25.5898V3H3V22.0664Z" fill="var(--session-color)" />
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

function AuthorPictureDesktop() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[72px]" data-name="Author Picture" data-node-id="I2024:16355;87:148971;2065:16985;2019:17496">
      <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={imgAuthorPicture} />
    </div>
  );
}

function MenteeDetailsDesktop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16355;87:148971;2065:16985;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[var(--session-color)] text-[18px] w-full" data-node-id="I2024:16355;87:148971;2065:16985;2018:19384">
        Sónia Gomes 🇵🇹
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16355;87:148971;2065:16985;2018:19400">{`UX & Product Design Leader`}</p>
    </div>
  );
}

function MenteeDesktop() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16355;87:148971;2065:16985;2019:17539">
      <AuthorPictureDesktop />
      <MenteeDetailsDesktop />
    </div>
  );
}

function AuthorPictureDesktop1() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[72px]" data-name="Author Picture" data-node-id="I2024:16355;87:148971;2082:17038;2019:17496">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAuthorPicture1} />
    </div>
  );
}

function MenteeDetailsDesktop1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16355;87:148971;2082:17038;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[var(--session-color)] text-[18px] w-full" data-node-id="I2024:16355;87:148971;2082:17038;2018:19384">
        Owais Iqbal 🇵🇰
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16355;87:148971;2082:17038;2018:19400">
        Senior UX/UI Designer
      </p>
    </div>
  );
}

function MenteeDesktop1() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16355;87:148971;2082:17038;2019:17539">
      <AuthorPictureDesktop1 />
      <MenteeDetailsDesktop1 />
    </div>
  );
}

function AuthorPictureDesktop2() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[72px]" data-name="Author Picture" data-node-id="I2024:16355;87:148971;2141:8378;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[161.51%] left-[-25.81%] max-w-none top-[-14.23%] w-[157.23%]" src={imgAuthorPicture2} />
      </div>
    </div>
  );
}

function MenteeDetailsDesktop2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16355;87:148971;2141:8378;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[var(--session-color)] text-[18px] w-full whitespace-pre-wrap" data-node-id="I2024:16355;87:148971;2141:8378;2018:19384">{`Marta Fonseca  🇵🇹`}</p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16355;87:148971;2141:8378;2018:19400">
        Digital Product Designer
      </p>
    </div>
  );
}

function MenteeDesktop2() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16355;87:148971;2141:8378;2019:17539">
      <AuthorPictureDesktop2 />
      <MenteeDetailsDesktop2 />
    </div>
  );
}

function AuthorPictureDesktop3() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[72px]" data-name="Author Picture" data-node-id="I2024:16355;87:148971;2065:16993;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <ShashankPortrait />
      </div>
    </div>
  );
}

function MenteeDetailsDesktop3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16355;87:148971;2065:16993;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[var(--session-color)] text-[18px] w-full" data-node-id="I2024:16355;87:148971;2065:16993;2018:19384">
        Shashank Sharma 🇩🇪
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16355;87:148971;2065:16993;2018:19400">
        UX Student
      </p>
    </div>
  );
}

function MenteeDesktop3() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16355;87:148971;2065:16993;2019:17539">
      <AuthorPictureDesktop3 />
      <MenteeDetailsDesktop3 />
    </div>
  );
}

function AuthorPictureDesktop4() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[72px]" data-name="Author Picture" data-node-id="I2024:16355;87:149109;2082:17079;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[-8.13%] max-w-none size-[117.32%] top-[-11.33%]" src={imgAuthorPicture4} />
      </div>
    </div>
  );
}

function MenteeDetailsDesktop4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16355;87:149109;2082:17079;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[var(--session-color)] text-[18px] w-full" data-node-id="I2024:16355;87:149109;2082:17079;2018:19384">
        João Fonseca 🇵🇹
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16355;87:149109;2082:17079;2018:19400">
        Fine Arts Student
      </p>
    </div>
  );
}

function MenteeDesktop4() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16355;87:149109;2082:17079;2019:17539">
      <AuthorPictureDesktop4 />
      <MenteeDetailsDesktop4 />
    </div>
  );
}

function AuthorPictureDesktop5() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[72px]" data-name="Author Picture" data-node-id="I2024:16355;87:149109;2067:16809;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[-47.74%] max-w-none size-[195.48%] top-[-42.38%]" src={imgAuthorPicture5} />
      </div>
    </div>
  );
}

function MenteeDetailsDesktop5() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16355;87:149109;2067:16809;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[var(--session-color)] text-[18px] w-full" data-node-id="I2024:16355;87:149109;2067:16809;2018:19384">
        Devagya Sharma 🇮🇳
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16355;87:149109;2067:16809;2018:19400">
        Senior Product Designer
      </p>
    </div>
  );
}

function MenteeDesktop5() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16355;87:149109;2067:16809;2019:17539">
      <AuthorPictureDesktop5 />
      <MenteeDetailsDesktop5 />
    </div>
  );
}

function AuthorPictureDesktop6() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[72px]" data-name="Author Picture" data-node-id="I2024:16355;87:149109;2141:8333;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[109.89%] left-[-3.81%] max-w-none top-[-2.58%] w-[106.97%]" src={imgAuthorPicture6} />
      </div>
    </div>
  );
}

function MenteeDetailsDesktop6() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16355;87:149109;2141:8333;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[var(--session-color)] text-[18px] w-full" data-node-id="I2024:16355;87:149109;2141:8333;2018:19384">
        Ester Rafael 🇪🇸
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16355;87:149109;2141:8333;2018:19400">
        Product Designer
      </p>
    </div>
  );
}

function MenteeDesktop6() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16355;87:149109;2141:8333;2019:17539">
      <AuthorPictureDesktop6 />
      <MenteeDetailsDesktop6 />
    </div>
  );
}

function AuthorPictureDesktop7() {
  return (
    <div className="bg-[var(--session-color)] overflow-clip relative rounded-full shrink-0 size-[72px]" data-name="Author Picture" data-node-id="I2024:16355;87:149109;2141:8419;2019:17496">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[-52.8%] max-w-none size-[301.4%] top-[-6.46%]" src={imgAuthorPicture7} />
      </div>
    </div>
  );
}

function MenteeDetailsDesktop7() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Mentee Details" data-node-id="I2024:16355;87:149109;2141:8419;2018:19432">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[26px] relative shrink-0 text-[var(--session-color)] text-[18px] w-full" data-node-id="I2024:16355;87:149109;2141:8419;2018:19384">
        Igor Brito Lima 🇧🇷
      </p>
      <p className="font-['Manrope:Regular',sans-serif] font-[650] leading-[24px] opacity-64 relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16355;87:149109;2141:8419;2018:19400">
        UX Designer
      </p>
    </div>
  );
}

function MenteeDesktop7() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Mentee" data-node-id="I2024:16355;87:149109;2141:8419;2019:17539">
      <AuthorPictureDesktop7 />
      <MenteeDetailsDesktop7 />
    </div>
  );
}

function MarqueeDesktop() {
  return (
    <ProjectMarquee className="content-stretch flex flex-col gap-[32px] items-center py-[32px] relative shrink-0 w-full z-[3]" data-name="Marquee" data-node-id="I2024:16355;87:149163">
      <MarqueeRow direction="left" itemClassName="gap-[32px] pl-[32px]" data-name="MarqueeTestimonial 1" data-node-id="I2024:16355;87:148971">
        <Client who="andre" size="desktop" />
        <div className="bg-[var(--session-card)] max-w-[482px] relative rounded-lg shrink-0 w-[482px]" data-name="Sónia Gomes  🇵🇹" data-node-id="I2024:16355;87:148971;2065:16985">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[32px] relative size-full">
            <MenteeDesktop />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16355;87:148971;2065:16985;2018:19238">
              Rafael asked the right questions to help me understand myself better and what I enjoy doing, then gave me insights I could genuinely build on.
            </p>
          </div>
        </div>
        <Client who="pravin" size="desktop" />
        <div className="bg-[var(--session-card)] max-w-[482px] relative rounded-lg shrink-0 w-[482px]" data-name="Owais Iqbal 🇵🇰" data-node-id="I2024:16355;87:148971;2082:17038">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[32px] relative size-full">
            <MenteeDesktop1 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16355;87:148971;2082:17038;2018:19238">
              The session with Rafael was really insightful. He was calm, approachable, and genuinely invested in helping. His feedback was clear, practical, and tailored.
            </p>
          </div>
        </div>
        <div className="bg-[var(--session-card)] max-w-[482px] relative rounded-lg shrink-0 w-[482px]" data-name="Shashank Sharma  🇩🇪" data-node-id="I2024:16355;87:148971;2141:8378">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[32px] relative size-full">
            <MenteeDesktop2 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16355;87:148971;2141:8378;2018:19238">
              Rafa was exactly as advertised, a really friendly person and very invested in the world of product and design systems.
            </p>
          </div>
        </div>
        <Client who="glen" size="desktop" />
        <div className="bg-[var(--session-card)] max-w-[482px] relative rounded-lg shrink-0 w-[482px]" data-name="Shashank Sharma  🇩🇪" data-node-id="I2024:16355;87:148971;2065:16993">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[32px] relative size-full">
            <MenteeDesktop3 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16355;87:148971;2065:16993;2018:19238">
              Rafael reviewed my resume and portfolio ahead of time, then discussed my strengths and shortcomings with actionable feedback.
            </p>
          </div>
        </div>
      </MarqueeRow>
      <MarqueeRow direction="right" itemClassName="gap-[32px] pl-[32px]" data-name="MarqueeTestimonial 2" data-node-id="I2024:16355;87:149109">
        <Client who="pedro" size="desktop" />
        <div className="bg-[var(--session-card)] max-w-[482px] relative rounded-lg shrink-0 w-[482px]" data-name="João Fonseca 🇵🇹" data-node-id="I2024:16355;87:149109;2082:17079">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[32px] relative size-full">
            <MenteeDesktop4 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16355;87:149109;2082:17079;2018:19238">
              He was sharp, direct, and asked the right questions, the kind that make you think differently about problems you thought you already understood.
            </p>
          </div>
        </div>
        <Client who="nicolas" size="desktop" />
        <div className="bg-[var(--session-card)] max-w-[482px] relative rounded-lg shrink-0 w-[482px]" data-name="Devagya Sharma 🇮🇳" data-node-id="I2024:16355;87:149109;2067:16809">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[32px] relative size-full">
            <MenteeDesktop5 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16355;87:149109;2067:16809;2018:19238">{`His approach was thought-driven and inductive, helping me think through my positioning. Rafael is filled with positive energy, and he motivated me in several ways. `}</p>
          </div>
        </div>
        <div className="bg-[var(--session-card)] max-w-[482px] relative rounded-lg shrink-0 w-[482px]" data-name="Shashank Sharma  🇩🇪" data-node-id="I2024:16355;87:149109;2141:8333">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[32px] relative size-full">
            <MenteeDesktop6 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[24px] relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16355;87:149109;2141:8333;2018:19238">
              Rafael was very helpful and friendly. Having the perspective of an experienced freelance product designer was really valuable.
            </p>
          </div>
        </div>
        <Client who="donovan" size="desktop" />
        <div className="bg-[var(--session-card)] max-w-[482px] relative rounded-lg shrink-0 w-[482px]" data-name="Igor Brito Lima  🇧🇷" data-node-id="I2024:16355;87:149109;2141:8419">
          <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] p-[32px] relative size-full">
            <MenteeDesktop7 />
            <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-[550] leading-[0] relative shrink-0 text-[#ffffffe0] text-[16px] w-full" data-node-id="I2024:16355;87:149109;2141:8419;2018:19238">
              <span className="leading-[24px]">{`Outstanding session! Provided amazing insights into kickstarting a career in product design. `}</span>
              <span className="font-['Manrope:Bold',sans-serif] leading-[24px]">{`I left feeling highly motivated and energized. `}</span>
            </p>
          </div>
        </div>
      </MarqueeRow>
    </ProjectMarquee>
  );
}

function DetailOutcomesDesktop() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Detail Outcomes" data-node-id="2024:16355">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[48px] isolate items-center pb-[48px] relative size-full">
          <div className="relative shrink-0 w-full z-[5]" data-name="Section Header" data-node-id="I2024:16355;67:1270184">
            <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[64px] items-center justify-center pt-[160px] px-[48px] relative size-full">
                <HeaderDesktop />
                <div className="font-['Manrope:Regular',sans-serif] font-[550] leading-[0] max-w-[764px] relative shrink-0 text-[#ffffffe0] text-[18px] w-full whitespace-pre-wrap" data-node-id="I2024:16355;67:1270184;172:65781">
                  <p className="leading-[35px] mb-0">{`Founders and product teams bring me a new brand, a design system, or a product that has outgrown its design. Designers bring me a portfolio to review, career advice, or a freelance rate to sanity check. If it's something else entirely, that's fine too, I'm happy to listen and help however I can.`}</p>
                  <p className="leading-[35px] mb-0">​</p>
                  <p className="leading-[35px]">{`The first conversation is free. For mentoring, it's my way of giving back.`}</p>
                </div>
              </div>
            </div>
          </div>
          <MetricsDesktop />
          <MarqueeDesktop />
        </div>
      </div>
    </div>
  );
}

function DesktopDesktop() {
  return (
    <div className="bg-[var(--session-page)] content-stretch flex flex-col isolate items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-2024_16347" data-height="2641" data-name="Desktop" data-node-id="2024:16347" data-width="1680">
      <NavigationDesktop />
      <main id="main-content" className="content-stretch flex flex-col items-center outline-none shrink-0 w-full" tabIndex={-1}>
        <DetailHeaderDesktop />
        <CustomCalDesktop />
        <BookingContact />
        <DetailOutcomesDesktop />
      </main>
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

/** The page in the colour that the home page had when its button was pressed. */
function Desktop() {
  const [{ main, card, page }] = useState(sessionColors);
  return <div className="contents" style={{ "--session-color": main, "--session-card": card, "--session-page": page } as CSSProperties}><Layout /></div>;
}

export default Desktop;
