// src/pages/Clients/Clients.tsx
import type { FC } from "react";

import Title from "$components/Title/Title";
import ImageContent from "$components/images/ImageContent/ImageContent";

import { AXIS_LINKS } from "$constants/links";
import {
   CLIENT_LOGOS_BY_KEY,
   CLIENT_LOGOS,
   FEATURED_CLIENT_KEYS,
   CLIENT_URL,
} from "$constants/pages/clients";

import { ClientsListSection, ClientsLogosSection, CalloutWrapper } from "./Clients.styled";
import CompanyBlock from "$components/pages/CompanyBlock/CompanyBlock";
import { PageWrapper } from "$styles/constants/PageWrapper";
import LogoMarquee from "$components/pages/LogoMarquee/LogoMarquee";

const Clients: FC = () => {
   // All logos except the ones featured
   const nonFeaturedLogos = CLIENT_LOGOS.filter((logo) => !FEATURED_CLIENT_KEYS.includes(logo.key));

   return (
      <PageWrapper>
         <Title
            Header="Our Clients"
            Body="We have worked with a variety of clients from different industries. Here are some of the clients we have worked with"
         />

         {/* Main client highlight cards */}
         <ClientsListSection>
            <CompanyBlock
               title="Ark Renewable Energy"
               body="Ark, a hyper-growth startup in the renewable energy industry, serves residential and commercial clients, leveraging the EPC (Engineering, Procurement, and Construction) model in construction to facilitate greener home development"
               imageSrc={CLIENT_LOGOS_BY_KEY.ark.logoSrc}
               imageLink={CLIENT_LOGOS_BY_KEY.ark.website}
               altText={CLIENT_LOGOS_BY_KEY.ark.name}
            />

            <CompanyBlock
               title="Teck Resources"
               body="Teck is a leading Canadian resources company focusing on producing the metals essential for energy transition. Established in 1913, Teck leads the mining industry in sustainably extracting resources the world needs to enable development"
               imageSrc={CLIENT_LOGOS_BY_KEY.teck.logoSrc}
               imageLink={CLIENT_LOGOS_BY_KEY.teck.website}
               altText={CLIENT_LOGOS_BY_KEY.teck.name}
               imageWidth="12.5rem"
            />

            <CompanyBlock
               title="Recycling Council of British Columbia"
               body="RCBC is Canada's longest-serving recycling council dedicated to providing the most up-to-date recycling information to residents across BC, while leading research and policy advocacy for circular economy initiatives"
               imageSrc={CLIENT_LOGOS_BY_KEY.rcbc.logoSrc}
               imageLink={CLIENT_LOGOS_BY_KEY.rcbc.website}
               altText={CLIENT_LOGOS_BY_KEY.rcbc.name}
            />

            <CompanyBlock
               title="Civic Innovation Lab"
               body="Burnaby-based research institute partnership between Simon Fraser University (SFU) and the City of Burnaby, aimed at providing a permanent base to drive solutions that advance community engagement and well-being"
               imageSrc={CLIENT_LOGOS_BY_KEY.cil.logoSrc}
               imageLink={CLIENT_LOGOS_BY_KEY.cil.website}
               altText={CLIENT_LOGOS_BY_KEY.cil.name}
            />
         </ClientsListSection>

         {/* Logo grid - shows all OTHER clients */}
         <ClientsLogosSection>
            <h3>Clients We've Worked With</h3>
            <LogoMarquee clients={nonFeaturedLogos} speedSeconds={45} />
         </ClientsLogosSection>

         {/* CTA block */}
         <CalloutWrapper>
            <ImageContent
               Header="Want to Work with Us?"
               Body="Let's get in touch!"
               ButtonText="Contact Us"
               ImageSrc={CLIENT_URL.work_with_us}
               clickTo={`mailto:${AXIS_LINKS.EMAIL}`}
               AltText="The Axis Consulting Organization"
               loading="eager"
            />
         </CalloutWrapper>
      </PageWrapper>
   );
};

export default Clients;
