// Footer.tsx
import { FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";

import Button from "$components/Button/Button";
import Hyperlink from "$components/Hyperlink/Hyperlink";
import {
   Wrapper,
   Brand,
   LogoLink,
   LogoAccent,
   LogoText,
   Blurb,
   Socials,
   SocialLink,
   Legal,
   LinkColumns,
   LinkGroup,
} from "./Footer.styled";

import { ROUTES } from "$constants/routes";
import { AXIS_LINKS, SOCIAL_LINKS } from "$constants/links";
import { currentYear } from "$constants/utils";

export default function Footer() {
   return (
      <Wrapper>
         <Brand>
            <LogoLink to={ROUTES.HOME} aria-label="Axis Consulting home">
               <span>
                  <LogoAccent>Axis</LogoAccent>
                  <LogoText> Consulting</LogoText>
               </span>
            </LogoLink>

            <Blurb>
               Axis Consulting is a student-led pro-bono consultancy at Simon Fraser University,
               helping organizations grow while developing the next generation of consultants.
            </Blurb>

            <div>
               <Button clickTo={AXIS_LINKS.MAILING_LIST} openInNewTab size="sm">
                  Get Notified
               </Button>
            </div>

            <Socials aria-label="Social media links">
               <SocialLink
                  href={SOCIAL_LINKS.INSTAGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram">
                  <FaInstagram />
               </SocialLink>
               <SocialLink
                  href={SOCIAL_LINKS.LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn">
                  <FaLinkedinIn />
               </SocialLink>
               <SocialLink href={`mailto:${AXIS_LINKS.EMAIL}`} aria-label="Email" title="Email">
                  <MdOutlineMailOutline />
               </SocialLink>
            </Socials>

            <Legal>
               <p>Copyright © {currentYear} Axis Consulting. All rights reserved.</p>
               <p>8888 University Drive, Burnaby, BC V5A 1S6</p>
            </Legal>
         </Brand>

         <LinkColumns aria-label="Footer navigation">
            <LinkGroup>
               <h6>Discover</h6>
               <Hyperlink text="About" clickTo={ROUTES.ABOUT} />
               <Hyperlink text="Clients" clickTo={ROUTES.CLIENTS} />
               <Hyperlink text="Sponsors" clickTo={ROUTES.SPONSORS} />
            </LinkGroup>

            <LinkGroup>
               <h6>Learn More</h6>
               <Hyperlink text="Resources" clickTo={ROUTES.RESOURCES} />
               {/* <Hyperlink text="Revolve" clickTo={ROUTES.REVOLVE_EVENT} /> */}
               <Hyperlink text="Impact Report" clickTo={AXIS_LINKS.IMPACT_REPORT} />
            </LinkGroup>

            <LinkGroup>
               <h6>Get Involved</h6>
               <Hyperlink text="Join Our Team" clickTo={ROUTES.GET_INVOLVED} />
               <Hyperlink text="Mailing List" clickTo={AXIS_LINKS.MAILING_LIST} />
               <Hyperlink text="Contact Us" mailto={AXIS_LINKS.EMAIL} />
            </LinkGroup>
         </LinkColumns>
      </Wrapper>
   );
}
