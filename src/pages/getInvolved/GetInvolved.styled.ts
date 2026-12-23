import styled from "styled-components";
import { up } from "$styles/constants/breakpoints";
import ImageContent from "$components/images/ImageContent/ImageContent";
import { BgVideo } from "$components/images/ImageContent/ImageContent.styled";

/* This banner's video has its own text in the middle, so dim it to keep ours readable */
export const JoinTeamBanner = styled(ImageContent)`
   ${BgVideo} {
      filter: brightness(0.1);
   }
`;

/* Fixed height so the page doesn't jump as quotes of different lengths rotate */
export const TestimonialWrapper = styled.div`
   width: 100%;
   height: 23.5rem;

   ${up("MEDIUM")} {
      height: 18.25rem;
   }
`;

export const Section = styled.section`
   width: 100%;
   display: flex;
   flex-direction: column;
   gap: 2rem;

   & > h2 {
      margin: 0;
      text-align: center;
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: ${({ theme }) => theme.fontSizes.h2};
   }
`;

export const GridSection = styled.section`
   display: grid;
   width: 100%;
   grid-template-columns: 1fr;
   gap: 0.8rem;

   ${up("LARGE")} {
      grid-template-columns: repeat(2, minmax(0, 1fr));
   }
`;

export const LinksGrid = styled.section`
   display: grid;
   width: 100%;
   grid-template-columns: 1fr;
   margin-top: 1rem;
   gap: 0.8rem;

   ${up("LARGE")} {
      grid-template-columns: repeat(2, minmax(0, 1fr));
   }
`;

// CTA Callout block wrapper
export const CalloutWrapper = styled.div`
   width: 100%;
   height: 100%;
   overflow: hidden;
`;
