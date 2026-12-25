# Portfolio migration review

The ten routes render the exported React pages with their source font aliases, breakpoint logic, images, and node IDs. The archive has no CMS collections or bindings. No backend or publishing changes were made.

| Route | Webpage | Desktop / laptop / tablet / mobile frame IDs |
| --- | --- | --- |
| `/` | `0:3` | `0:4` / `13:7477` / `14:8934` / `13:4462` |
| `/osm-the-art-of-engineering` | `17:16351` | `17:16352` / `17:16368` / `17:16384` / `17:16400` |
| `/eco-economia-online` | `51:94779` | `51:94780` / `51:94806` / `51:94832` / `51:94858` |
| `/smartspanner` | `59:589344` | `59:589345` / `59:589368` / `59:589391` / `59:589414` |
| `/cpr-portuguese-resuscitation-council` | `61:770189` | `61:770190` / `61:770221` / `61:770252` / `61:770283` |
| `/nebulae-software` | `118:316104` | `118:316105` / `118:316141` / `118:316177` / `118:316213` |
| `/slagen-and-zonen` | `139:3280` | `139:3281` / `139:3302` / `139:3323` / `139:3344` |
| `/wisecrop` | `172:163172` | `172:163173` / `172:163198` / `172:163223` / `172:163248` |
| `/design-system-toolkit` | `488:6401` | `488:6402` / `488:6431` / `488:6460` / `488:6489` |
| `/book-a-session` | `2024:16346` | `2024:16347` / `2024:16358` / `2024:16369` / `2024:16380` |

## Implemented and checked

- All 40 frames and 40 representative intermediate widths rendered as React static markup. All visible top-level node IDs and literal reference text were present in the markup. This checks content and breakpoint selection, not browser layout or computed fonts.
- The archive helper verified 227 images and reference files. All 166 asset URLs emitted by the exported site markup resolve to local files. Source font files, favicon, and social image are also packaged.
- All rendered internal link destinations resolve to source routes. GitHub, Netgocio, Waterdog, WidgiLabs, the analytics script, and the booking calendar returned HTTP 200. LinkedIn declined the automated request; its original URL is retained.
- Booking widget `2027:17541`, `2027:17546`, `2027:17551`, `2027:17556`: original scheduler embedded on all four frames, with a direct link as a fallback. No test booking was made.
- Case card group `13:7650`, secondary button group `75:76882`, tertiary button group `65:960080`, and color cycle `29:248528`: CSS hover, focus, and timed states are implemented. Browser behavior is unverified.
- Project gallery rows `87:148971` and `87:149109` use the shared `ProjectMarquee` component. The live ECO site specifies continuous opposite directions at 50 CSS pixels per second. All case studies now use the gallery, including Smartspanner and Nebulae Software, which use images already featured in their respective case studies. The booking page’s existing testimonial rows also use the component.
- Source files `codelayer/main.tsx` and `codelayer-2019-17024/svg-vpu9gfkjzs.ts` are preserved in `src/source-layers`. `codelayer-2198-12426/main.tsx` has been adapted from Sites’ property API to React props. Its four instances (`2198:12427`, `2198:12431`, `2198:12432`, `2198:12433`) stay hidden as in the source. The hidden Tokens to Ink plugin mockups (`488:7990`, `488:7992`, `488:7994`, `488:7995`) are not exposed as interactive controls.

## Blocked

A full visual comparison against the original browser rendering has not been performed. Native design images are references, not a browser fidelity check. Booking submission has not been tested end to end.

## Restored video media

The live portfolio supplied the original published MP4s for the 18 video IDs used in visible page frames. The Make app serves its own copies and first-frame posters from `public/videos`, with no playback dependency on the live domain. The 76 responsive placements match the resolved archive frames. Clips autoplay muted and inline, loop without player controls, pause out of view, and default to still posters for visitors who prefer reduced motion. A single page-wide pause action is shown on keyboard focus.

| Placement | Asset IDs |
| --- | --- |
| Homepage background | `d819a86ac372e3cbc4ac9cbf0a3d5dab8bb0d75e` |
| OSM | `67c4ad7df036675425efc8ebefdec6594431eeda`, `0553ebf1a74b1fe5ac6f34c2b8c63000297d726a`, `7c7b92ad9cd83e1a3876a736aa1f31660709f071`, `b15898048839cce2c1284779402702101f34e167` |
| ECO | `785346ca3cb8e9fd7b7aedb609a4af830685b641`, `91b05e0501b913080a2f3814573bdeb8d2048d7f` |
| Smartspanner | `df644304faebd220b61843f8952ab9331384bfbc`, `ed66e1bbc4308ecb0e02935301d0d932e261f5cd`, `3263ed4fa357f4f5630e06ba5f095c3ca62b170b` |
| CPR | `6a8e9e0b2e231dd71a9df0eeb8ca463c02937185`, `3e097a4d86b158ab9c35c1d92a3602e0ecac4174` |
| Slägen & Zonen | `ce544be50d7b28f65addd5fc46d4c7e88f9fb7be`, `d070e045dafa32cc51cdf47ed554b09f25b4d3b4` |
| Wisecrop | `433cc10b6691ffcb0a7642c0227e8946cf94d4fc` |
| Wisecrop and Design System Toolkit | `6d84bb5e76349628a9777c53ba4f0f1c15903b0b`, `704d13d12509701da54f057d3a229239c9c71294` |
| Shared media used across case studies | `4f301885c66cbe12e6c5f52435cce171488fa24b` |
