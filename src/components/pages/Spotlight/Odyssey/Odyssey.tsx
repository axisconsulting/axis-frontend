import ImageContainer from "$components/images/ImageContainer/ImageContainer";
import ImageContent from "$components/images/ImageContent/ImageContent";
import Title from "$components/Title/Title";
import { ROUTES } from "$constants/routes";
import { CalloutWrapper, Container, SmallCardRow } from "./Odyssey.styled";

const IMAGES = {
   CARD_1: "generic/events/odyssey/odyssey_1.webp",
   CARD_2: "generic/events/odyssey/odyssey_2.webp",
   CARD_LARGE: "generic/events/odyssey/odyssey_3.webp",
} as const;

type OdysseyProps = {
   isLargeCardVisible?: boolean;
};

export default function Odyssey({ isLargeCardVisible }: OdysseyProps) {
   return (
      <Container>
         <Title Header="Odyssey Mentorship Program" />

         <SmallCardRow>
            <ImageContainer
               Header="Your Consulting Journey Starts Here"
               Body="Learn about consulting, project management, networking, and more with an experienced industry mentor."
               Image={IMAGES.CARD_1}
               loading="lazy"
            />
            <ImageContainer
               Header="Learn Pillars"
               Body={
                  <ul>
                     <li>Personalized Mentorship</li>
                     <li>Industry Fundamentals</li>
                     <li>Meaningful Networks</li>
                     <li>Career Readiness</li>
                  </ul>
               }
               Image={IMAGES.CARD_2}
               loading="lazy"
            />
         </SmallCardRow>

         {isLargeCardVisible && (
            <CalloutWrapper>
               <ImageContent
                  Header="Explore the Odyssey Program"
                  Body="See the program format, event dates, and what past mentees have to say"
                  ButtonText="Visit the Odyssey Page"
                  ImageSrc={IMAGES.CARD_LARGE}
                  AltText="Students working through a case at an Odyssey event"
                  clickTo={ROUTES.ODYSSEY}
               />
            </CalloutWrapper>
         )}
      </Container>
   );
}