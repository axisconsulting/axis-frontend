import type { FC } from "react";
import { BsPaperclip } from "react-icons/bs";
import { IoIosCheckmarkCircleOutline, IoMdStarOutline } from "react-icons/io";
import { MdOutlineCoffee, MdOutlineHandshake, MdOutlineRecordVoiceOver } from "react-icons/md";

import Title from "$components/Title/Title";
import Button from "$components/Button/Button";
import Icon from "$components/icons/IconContainer/IconContainer";
import ImageCard from "$components/images/ImageCard/ImageCard";
import ImageContent from "$components/images/ImageContent/ImageContent";
import TestimonialsCarousel from "$components/testimonials/TestimonialsCarousel/TestimonialsCarousel";
import { PageWrapper } from "$styles/constants/PageWrapper";

import { CONFIG_STRINGS } from "$constants/config";
import { AXIS_LINKS, EVENT_LINKS } from "$constants/links";
import {
   ODYSSEY_BENEFITS,
   ODYSSEY_COHORT,
   ODYSSEY_EVENTS,
   ODYSSEY_NICE_TO_HAVES,
   ODYSSEY_REQUIREMENTS,
   ODYSSEY_TESTIMONIALS,
   ODYSSEY_URLS,
} from "$constants/pages/odyssey";

import {
   CalloutWrapper,
   CardGrid,
   HeaderWrapper,
   InfoSection,
   Section,
   TestimonialWrapper,
} from "./Odyssey.styled";

const EVENT_ICONS = [MdOutlineHandshake, BsPaperclip, MdOutlineRecordVoiceOver];

const Odyssey: FC = () => {
   // Empty when ODYSSEY_REGISTRATION_TOGGLE is off (see constants/config.ts)
   const isRegistrationOpen = Boolean(EVENT_LINKS.ODYSSEY);

   const now = new Date();
   const nextEventIndex = ODYSSEY_EVENTS.findIndex((event) => event.endsAt >= now);

   const isProgramOver = nextEventIndex === -1;

   const getEventStatus = (index: number) => {
      if (isProgramOver || index < nextEventIndex) return "Completed";
      return index === nextEventIndex ? "Up next" : "Upcoming";
   };

   return (
      <PageWrapper>
         <HeaderWrapper>
            <Title
               Header="Odyssey"
               Header2="Mentorship Program"
               Body="Learn about consulting, project management, networking, and more with an experienced industry mentor"
            />
            <Button
               clickTo={EVENT_LINKS.ODYSSEY}
               variant={isRegistrationOpen ? "primary" : "ghost"}
               disabled={!isRegistrationOpen}
               openInNewTab
               size="lg">
               {CONFIG_STRINGS.ODYSSEY_REGISTRATION_MSG}
            </Button>
            <em>
               {isRegistrationOpen
                  ? `Applications for the ${ODYSSEY_COHORT} cohort are open`
                  : `The ${ODYSSEY_COHORT} program ${isProgramOver ? "has wrapped up" : "is underway"}`}
            </em>
         </HeaderWrapper>

         <InfoSection>
            <h2>What is Odyssey?</h2>
            <p>
               Odyssey is Axis Consulting's mentorship program for SFU students who want to break
               into the consulting industry. Mentees are matched with industry mentors and build
               their skills through three in-person pillar events, supported by an asynchronous
               curriculum in between.
            </p>
         </InfoSection>

         <Section>
            <h2>What You Gain</h2>
            <CardGrid $columns={3}>
               {ODYSSEY_BENEFITS.map((benefit) => (
                  <ImageCard
                     key={benefit.header}
                     variant="feature"
                     header={benefit.header}
                     body={benefit.body}
                     img={benefit.img}
                     loading="lazy"
                  />
               ))}
            </CardGrid>
         </Section>

         <Section>
            <h2>Our Format</h2>
            <CardGrid $columns={2}>
               {ODYSSEY_EVENTS.map((event, index) => (
                  <Icon
                     key={event.title}
                     Icon={EVENT_ICONS[index] ?? BsPaperclip}
                     Text={event.title}
                     Subtext={`${event.dateLabel} | ${getEventStatus(index)}`}
                  />
               ))}
               <Icon
                  Icon={MdOutlineCoffee}
                  Text="Asynchronous Curriculum"
                  Subtext="Guidance for your trio to meet for coffee chats and build foundational skills leading up to pillar events"
               />
            </CardGrid>
         </Section>

         <Section>
            <h2>Who Are You?</h2>
            <CardGrid $columns={2}>
               {ODYSSEY_REQUIREMENTS.map((item) => (
                  <Icon key={item} Icon={IoIosCheckmarkCircleOutline} Text={item} sizePercent={80} />
               ))}
            </CardGrid>
         </Section>

         <Section>
            <h2>Nice to Have</h2>
            <CardGrid $columns={2}>
               {ODYSSEY_NICE_TO_HAVES.map((item) => (
                  <Icon key={item} Icon={IoMdStarOutline} Text={item} />
               ))}
            </CardGrid>
         </Section>

         <Section>
            <h2>Hear From Our Mentees</h2>
            <TestimonialWrapper>
               <TestimonialsCarousel
                  testimonials={ODYSSEY_TESTIMONIALS}
                  autoPlay
                  intervalMs={18000}
               />
            </TestimonialWrapper>
         </Section>

         <CalloutWrapper>
            <ImageContent
               Header="Interested in Odyssey?"
               Body="Join our mailing list to hear about future applications and events"
               ButtonText="Get Notified"
               ImageSrc={ODYSSEY_URLS.mailing_list_card}
               clickTo={AXIS_LINKS.MAILING_LIST}
               openInNewTab
               AltText="The Axis Consulting team group photo"
               loading="lazy"
            />
         </CalloutWrapper>
      </PageWrapper>
   );
};

export default Odyssey;
