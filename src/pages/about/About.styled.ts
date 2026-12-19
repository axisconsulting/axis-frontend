// About.styled.ts
import styled, { css } from "styled-components";
import { up } from "$styles/constants/breakpoints";


const SPACE = "#03050D";
const BODY_TEXT = "#D9DBE3";

const HEADING_GLOW = "0 0 22px rgba(255,255,255,.35), 0 0 48px rgba(90,130,255,.35)";

const CARD_HOVER_WASH =
   "linear-gradient(180deg, rgba(118,98,228,.6) 0%, rgba(118,98,228,.25) 18%, transparent 36%, transparent 60%, rgba(60,46,150,.45) 80%, rgba(28,20,86,.82) 100%)";
const CARD_HOVER_FILTER = "brightness(0.9)";

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.09'/%3E%3C/svg%3E")`;

const STARS = [
   "radial-gradient(1px 1px at 22px 38px, rgba(255,255,255,.5), transparent 60%)",
   "radial-gradient(1px 1px at 130px 92px, rgba(255,255,255,.3), transparent 60%)",
   "radial-gradient(1.5px 1.5px at 210px 160px, rgba(255,255,255,.45), transparent 60%)",
   "radial-gradient(1px 1px at 70px 230px, rgba(255,255,255,.35), transparent 60%)",
]
   .map((g) => `${g} 0 0 / 260px 260px repeat`)
   .join(", ");

const PAGE_BG = `${GRAIN}, ${STARS}, ${SPACE}`;

const speckle = (seed: number, rgb: [string, string, string], gain: number, cut: number) =>
   `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='s'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.6' numOctaves='3' seed='${seed}' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 ${rgb[0]} 0 0 0 0 ${rgb[1]} 0 0 0 0 ${rgb[2]} ${gain} 0 0 0 -${cut}'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23s)'/%3E%3C/svg%3E")`;

const ODYSSEY_SPECKLE = speckle(1, ["0.2", "0.34", "1"], 6, 2.6);
const ODYSSEY_HIGHLIGHT = speckle(7, ["0.58", "0.68", "1"], 10, 6.2);

const RING = {
   size: "min(calc(1.6 * (60vh + 22rem)), 176vw)",
   gap: 36,
   line: 1,
   alpha: 0.38,
   fade: 55,
};

const ringsAt = (centre: string) =>
   `repeating-radial-gradient(circle at ${centre}, transparent 0 ${RING.gap - RING.line}px, rgba(70,110,255,${RING.alpha}) ${RING.gap - RING.line}px ${RING.gap}px)`;

export const AboutRoot = styled.div`
   flex: none;
   display: flex;
   flex-direction: column;
   /* rings may spill across sections, but never past the page (no sideways scroll, nothing over the footer) */
   overflow: hidden;
   overflow: clip;
   width: calc(100% + 2rem);
   margin: -6rem -1rem 0;
   background: ${PAGE_BG};

   ${up("MEDIUM")} {
      width: calc(100% + 3rem);
      margin-inline: -1.5rem;
   }

   ${up("LARGE")} {
      width: calc(100% + 4rem);
      margin-inline: -2rem;
   }
`;

const ringLayer = (side: "left" | "right") => {
   const centre = side === "left" ? "0% 50%" : "100% 50%";
   const fade = `radial-gradient(ellipse 48% 48% at ${centre}, #000 ${RING.fade}%, transparent 100%)`;
   return css`
      content: "";
      position: absolute;
      top: 50%;
      ${side}: 0;
      height: ${RING.size};
      aspect-ratio: 1;
      transform: translateY(-50%);
      pointer-events: none;
      background: ${ringsAt(centre)};
      mask-image: ${fade};
      -webkit-mask-image: ${fade};
   `;
};

export const Band = styled.section<{ $rings?: "left" | "right" }>`
   position: relative;
   padding-block: 4.5rem;

   ${up("LARGE")} {
      padding-block: 7rem;
   }

   & > * {
      position: relative;
      z-index: 1;
   }

   ${({ $rings }) =>
      $rings &&
      css`
         &::before {
            ${ringLayer($rings)}
         }
      `}
`;

const CLOUD_SHAPE = [
   "radial-gradient(ellipse 34% 30% at 80% 34%, #000 0%, rgba(0,0,0,.75) 45%, transparent 85%)",
   "radial-gradient(ellipse 20% 18% at 64% 24%, rgba(0,0,0,.65) 0%, transparent 90%)",
].join(", ");

// Cloud is turned off for now (unused); exported so noUnusedLocals keeps it around for later.
export const odysseyCloud = css`
   content: "";
   position: absolute;
   inset: 6rem 0 0 0;
   pointer-events: none;
   background:
      ${ODYSSEY_HIGHLIGHT} 0 0 / 220px 220px repeat,
      ${ODYSSEY_SPECKLE} 0 0 / 220px 220px repeat,
      radial-gradient(ellipse 22% 20% at 76% 30%, rgba(90, 120, 255, 0.3), transparent 75%),
      radial-gradient(ellipse 34% 30% at 78% 34%, rgba(30, 60, 240, 0.55), transparent 85%);
   mask-image: ${CLOUD_SHAPE};
   -webkit-mask-image: ${CLOUD_SHAPE};
`;

// Cloud disabled for now. To bring it back, add this inside IntroBand:
//    &::after { ${odysseyCloud} }
export const IntroBand = styled(Band)`
   padding-top: calc(6rem + 4.5rem);

   ${up("LARGE")} {
      padding-top: calc(6rem + 7rem);
   }
`;

export const BandInner = styled.div<{ $intro?: boolean }>`
   width: 90%;
   margin: 0 auto;
   display: flex;
   flex-direction: column;
   gap: ${({ $intro }) => ($intro ? "3rem" : "0")};

   ${up("LARGE")} {
      width: 94%;
      max-width: 1440px;
      gap: ${({ $intro }) => ($intro ? "5rem" : "0")};
   }
`;

export const IntroTitle = styled.div`
   & > div {
      width: 100%;
   }

   h1 {
      color: #fff;
      text-shadow: ${HEADING_GLOW};
   }

   p {
      color: ${BODY_TEXT};
   }
`;

export const SelectedGroup = styled.div`
   display: flex;
   flex-direction: column;
   gap: 2rem;
`;

export const ChipBar = styled.nav`
   width: 100%;

   /* Phones: one horizontally scrollable row */
   overflow-x: auto;
   overscroll-behavior-x: contain;
   scrollbar-width: none;

   &::-webkit-scrollbar {
      display: none;
   }

   ${up("MEDIUM")} {
      overflow-x: visible;
   }
`;

export const ChipTrack = styled.ul`
   display: flex;
   gap: 0.5rem;
   width: max-content;
   margin: 0;
   padding: 0 0.5rem;
   list-style: none;

   /* Tablet and up: wrap onto as many centered lines as needed */
   ${up("MEDIUM")} {
      width: 100%;
      flex-wrap: wrap;
      justify-content: center;
      padding: 0;
   }
`;

export const Chip = styled.button<{ $active: boolean }>`
   display: inline-flex;
   align-items: center;
   min-height: 44px;
   padding: 0 1.1rem;
   border-radius: 99px;
   font-family: ${({ theme }) => theme.fonts.heading};
   font-size: ${({ theme }) => theme.fontSizes.small};
   font-weight: 500;
   white-space: nowrap;
   cursor: pointer;
   transition:
      background 0.2s ease,
      border-color 0.2s ease,
      color 0.2s ease,
      box-shadow 0.2s ease;

   ${({ $active }) =>
      $active
         ? css`
              background: rgba(255, 255, 255, 0.14);
              border: 1px solid rgba(255, 255, 255, 0.6);
              color: #fff;
              box-shadow: 0 0 12px rgba(255, 255, 255, 0.18);
           `
         : css`
              background: rgba(255, 255, 255, 0.03);
              border: 1px solid rgba(255, 255, 255, 0.22);
              color: #e4e6ee;

              &:hover {
                 background: rgba(255, 255, 255, 0.08);
                 color: #fff;
              }
           `}

   &:focus-visible {
      outline: 2px solid #fff;
      outline-offset: 2px;
   }
`;

const cardHoverWash = (radius: string) => css`
   && > div > div::after,
   && > div > a > div::after {
      content: "";
      position: absolute;
      inset: 0;
      z-index: 5;
      border-radius: ${radius};
      pointer-events: none;
      background: ${CARD_HOVER_WASH};
      opacity: 0;
      transition: opacity 0.5s ease-in-out;
   }

   && > div:hover > div::after,
   && > div:hover > a > div::after {
      opacity: 1;
   }

   && > div:hover img {
      filter: ${CARD_HOVER_FILTER};
      transform: none; /* no zoom on hover */
   }
`;

export const ValuesRow = styled.div`
   display: flex;
   flex-direction: column;
   gap: 1rem;

   /* Make direct children flexible */
   & > * {
      flex: 1 1 100%;
      min-width: 0; /* prevent overflow from long text */
   }

   ${up("LARGE")} {
      flex-direction: row;

      /* three equal columns on large screens */
      & > * {
         flex: 1 1 0;
      }
   }

   ${cardHoverWash("0.25rem")}
`;

export const TeamSection = styled.section<{ $selected?: boolean }>`
   display: flex;
   flex-direction: column;
   align-items: center;
   gap: 3rem;

   ${({ $selected }) =>
      $selected &&
      css`
         padding: 2rem 1rem 1rem;
         border-radius: 20px;
         border: 1px solid rgba(255, 255, 255, 0.14);
         background: rgba(3, 5, 13, 0.55);

         ${up("LARGE")} {
            padding: 2.5rem 2rem 1.5rem;
         }
      `}
`;

export const TeamSectionHeaderRow = styled.div`
   width: 100%;
   display: flex;
   justify-content: center;
   text-align: center;

   h2 {
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: ${({ theme }) => theme.fontSizes.h2};
      color: #fff;
      text-shadow: ${HEADING_GLOW};
      margin: 0;
   }
`;

export const TeamRowOuter = styled.div`
   width: 100%;
   display: flex;
`;

export const ScrollContainer = styled.div<{ $center?: boolean }>`
   width: 100%;

   ${({ $center }) =>
      $center
         ? css`
              /* For short rows: no scroll, just normal block flow */
              overflow-x: visible;
           `
         : css`
              /* For long rows: enable horizontal scroll */
              overflow-x: auto;
              -webkit-overflow-scrolling: touch;
           `}

   overscroll-behavior-x: contain;
   scrollbar-width: thin;
   scrollbar-color: ${({ theme }) => theme.tokens.border} transparent;

   &::-webkit-scrollbar {
      height: 6px;
   }

   &::-webkit-scrollbar-thumb {
      background: ${({ theme }) => theme.tokens.border};
      border-radius: 3px;
   }
`;

export const CardsTrack = styled.div<{ $center?: boolean }>`
   display: flex;
   flex-direction: row;
   gap: 1rem;
   padding-bottom: 1rem;

   ${({ $center }) =>
      $center
         ? css`
              width: 100%;
              justify-content: center;
              flex-wrap: wrap; /* optional: wrap on really tiny screens */
           `
         : css`
              width: max-content;
              margin: 0 auto;
              justify-content: flex-start;
              flex-wrap: nowrap;
           `}

   ${cardHoverWash("0.5rem")}
`;
