// footer.styled.ts
import styled from "styled-components";
import { Link } from "react-router-dom";
import { up } from "$styles/constants/breakpoints";

export const Wrapper = styled.footer`
   margin-top: 5rem;
   padding: 3rem 0 2rem;
   border-top: 1px solid ${({ theme }) => theme.tokens.border};
   display: flex;
   flex-direction: column;
   gap: 3rem;

   ${up("LARGE")} {
      flex-direction: row;
      justify-content: space-between;
      align-items: flex-start;
      gap: 4rem;
   }
`;

/* ---------- Left: logo, blurb, CTA, socials, legal ---------- */

export const Brand = styled.div`
   display: flex;
   flex-direction: column;
   align-items: flex-start;
   gap: 1.25rem;

   ${up("LARGE")} {
      max-width: 40%;
   }
`;

export const LogoLink = styled(Link)`
   display: flex;
   align-items: center;
   gap: 0.75rem;
   text-decoration: none;
   font-family: ${({ theme }) => theme.fonts.heading};
   font-size: ${({ theme }) => theme.fontSizes.h2};
   font-weight: 700;
   line-height: 1;
`;

export const LogoMark = styled.img`
   height: 1.4em;
   width: auto;
`;

export const LogoAccent = styled.span`
   color: ${({ theme }) => theme.colors.accent};
   transition: color 0.3s ease-in-out;

   ${LogoLink}:hover &, ${LogoLink}:focus-visible & {
      color: ${({ theme }) => theme.colors.text};
   }
`;

export const LogoText = styled.span`
   color: ${({ theme }) => theme.colors.text};
   transition: color 0.3s ease-in-out;

   ${LogoLink}:hover &, ${LogoLink}:focus-visible & {
      color: ${({ theme }) => theme.colors.accent};
   }
`;

export const Blurb = styled.p`
   margin: 0;
   max-width: 32rem;
   line-height: 1.6;
   font-size: ${({ theme }) => theme.fontSizes.small};
   color: ${({ theme }) => theme.tokens.fgMuted};
`;

export const Socials = styled.div`
   display: flex;
   gap: 0.75rem;
`;

export const SocialLink = styled.a`
   display: inline-flex;
   align-items: center;
   justify-content: center;
   width: 2.5rem;
   height: 2.5rem;
   border-radius: 50%;
   background: ${({ theme }) => theme.tokens.surfaceHover};
   color: ${({ theme }) => theme.tokens.fg};
   transition: background 0.25s ease, color 0.25s ease, transform 0.2s ease;

   &:hover,
   &:focus-visible {
      background: ${({ theme }) => theme.tokens.link};
      color: ${({ theme }) => theme.tokens.fg};
      transform: translateY(-2px);
   }

   svg {
      width: 1.15rem;
      height: 1.15rem;
   }
`;

export const Legal = styled.div`
   display: flex;
   flex-direction: column;
   gap: 0.25rem;

   p {
      margin: 0;
      font-size: ${({ theme }) => theme.fontSizes.small};
      color: ${({ theme }) => theme.tokens.footerText};
   }
`;

/* ---------- Right: link columns ---------- */

export const LinkColumns = styled.nav`
   display: grid;
   grid-template-columns: repeat(2, minmax(0, 1fr));
   gap: 2.5rem 2rem;

   ${up("MEDIUM")} {
      grid-template-columns: repeat(3, minmax(0, 1fr));
   }

   ${up("LARGE")} {
      grid-template-columns: repeat(3, minmax(9rem, auto));
      gap: 4rem;
   }
`;

export const LinkGroup = styled.div`
   display: flex;
   flex-direction: column;
   gap: 0.75rem;

   h6 {
      margin: 0 0 0.25rem;
      font-weight: 700;
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: ${({ theme }) => theme.fontSizes.body};
      color: ${({ theme }) => theme.tokens.link};
   }

   a {
      font-size: ${({ theme }) => theme.fontSizes.small};
      color: ${({ theme }) => theme.tokens.fg};
      transition: color 0.3s ease-in-out;

      &:hover,
      &:focus-visible {
         color: ${({ theme }) => theme.tokens.linkHover};
      }
   }
`;
