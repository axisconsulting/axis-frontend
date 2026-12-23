// About.styled.ts
import styled, { css } from "styled-components";
import { up } from "$styles/constants/breakpoints";
import {
   BgImage,
   CardInner,
   ImgFrame,
   OverlayProfile,
} from "$components/images/ImageCard/ImageCard.styled";

export const PageWrapper = styled.div`
   width: 90%;
   max-height: 100%;
   margin: 5% auto 0 auto;
   display: flex;
   flex-direction: column;
   gap: 5rem;

   & > div {
      width: 100%;
   }

   ${up("LARGE")} {
      width: 70%;
      gap: 6rem;
   }
`;

// About.styled.ts
export const ValuesRow = styled.div`
   display: flex;
   flex-direction: column;
   gap: 1rem;

   /* Make direct children flexible */
   & > * {
      flex: 1 1 100%;
      min-width: 0; /* prevent overflow from long text */
   }

   /* Taller cards on tablets so the photos aren't cropped through people's heads */
   ${up("MEDIUM")} {
      ${ImgFrame} {
         height: 34rem;
      }
   }

   ${up("LARGE")} {
      flex-direction: row;

      /* three equal columns on large screens */
      & > * {
         flex: 1 1 0;
      }
   }
`;

/* Hero cards with the Odyssey link directly below */
export const ValuesSection = styled.section`
   display: flex;
   flex-direction: column;
   gap: 1rem;
`;

export const TeamSection = styled.section`
   display: flex;
   flex-direction: column;
   align-items: center;
   gap: 3rem;
`;

export const TeamSectionHeaderRow = styled.div`
   width: 100%;
   display: flex;
   justify-content: center;

   h2 {
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: ${({ theme }) => theme.fontSizes.h2};
      color: ${({ theme }) => theme.tokens.fg};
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
              scroll-snap-type: x proximity;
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

/**
 * Cards are sized so a whole number of them fills the row (1 / 2 / 3 per view).
 * This keeps every row centered under its heading, with no card cut off at rest.
 */
export const CardsTrack = styled.div<{ $center?: boolean }>`
   --cards-per-view: 1;
   --cards-gap: 1rem;

   display: flex;
   flex-direction: row;
   gap: var(--cards-gap);
   width: 100%;
   padding-bottom: 1rem;

   /* Short rows are centered; long rows overflow and scroll horizontally */
   justify-content: ${({ $center }) => ($center ? "center" : "flex-start")};
   flex-wrap: ${({ $center }) => ($center ? "wrap" : "nowrap")};

   ${up("MEDIUM")} {
      --cards-per-view: 2;
   }

   ${up("LARGE")} {
      --cards-per-view: 3;
   }

   & > * {
      flex: 0 0
         calc((100% - (var(--cards-per-view) - 1) * var(--cards-gap)) / var(--cards-per-view));
      min-width: 0;
      scroll-snap-align: start;
   }

   /* Let the photo fill its card instead of using ImageCard's own widths */
   ${CardInner}, ${ImgFrame} {
      display: block;
      width: 100%;
   }

   ${BgImage} {
      width: 100%;
      object-fit: cover;
   }

   /* Never split a name in the middle of a word; shrink it to fit narrower cards */
   ${OverlayProfile} h2 {
      word-break: normal;
      overflow-wrap: break-word;
      hyphens: manual;

      ${up("LARGE")} {
         font-size: clamp(1.25rem, 3.85vw - 1.2rem, 2.25rem);
      }
   }
`;
