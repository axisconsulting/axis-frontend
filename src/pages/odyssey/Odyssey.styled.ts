import styled from "styled-components";
import { up } from "$styles/constants/breakpoints";

export const HeaderWrapper = styled.section`
   width: 100%;
   display: flex;
   flex-direction: column;
   align-items: center;
   text-align: center;
   gap: 2rem;

   em {
      color: ${({ theme }) => theme.tokens.fgMuted};
   }
`;

export const InfoSection = styled.section`
   display: flex;
   flex-direction: column;
   align-items: center;
   text-align: center;
   gap: 1rem;

   h2 {
      margin: 0;
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: ${({ theme }) => theme.fontSizes.h2};
      color: ${({ theme }) => theme.palette.AXIS_BLUE};
   }

   p {
      margin: 0;
      max-width: 48rem;
      line-height: 1.6;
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

   ${up("LARGE")} {
      gap: 3rem;
   }
`;

export const CardGrid = styled.div<{ $columns: 2 | 3 }>`
   display: grid;
   grid-template-columns: 1fr;
   gap: 1rem;
   width: 100%;

   ${up("LARGE")} {
      grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
   }
`;

/* Fixed height so the page doesn't jump as quotes of different lengths rotate */
export const TestimonialWrapper = styled.div`
   width: 100%;
   height: 35rem;

   ${up("MEDIUM")} {
      height: 23.5rem;
   }
`;

export const CalloutWrapper = styled.div`
   width: 100%;
   overflow: hidden;
`;
