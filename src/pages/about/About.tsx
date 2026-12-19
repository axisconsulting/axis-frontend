// src/components/About/About.tsx
import { useEffect, useMemo, useRef, useState } from "react";
import {
   AboutRoot,
   IntroBand,
   Band,
   BandInner,
   IntroTitle,
   ValuesRow,
   TeamSection,
   TeamSectionHeaderRow,
   TeamRowOuter,
   ScrollContainer,
   CardsTrack,
   SelectedGroup,
   ChipBar,
   ChipTrack,
   Chip,
} from "./About.styled";

import Title from "$components/Title/Title";
import ImageCard from "$components/images/ImageCard/ImageCard";

// Consulting teams handled in constants/pages/about.ts
import {
   MANAGING_DIRECTORS,
   DIRECTORS,
   CONSULTING_TEAM_LEADS,
   INTERNAL_TEAM,
   BUSINESS_DEVELOPMENT_TEAM,
   STRATEGY_TEAM,
   MARKETING_STRATEGY_TEAM,
   EVENTS_TEAM,
   DESIGN_TEAM,
   FINANCE_TEAM,
   WEB_DEV_TEAM,
   type Member,
} from "$constants/members";
import { FAKE_URL } from "$constants/utils";
import { TEAM_MEMBERS_URLS } from "$constants/image-utils/image-urls";
import { consultingTeams, featureBlocks } from "$constants/pages/about";

function TeamRow({
   people,
   teamTitle = "",
   teamSubtitle = "2026-2027", //* This should be updated each year manually */
   teamImgSrc = FAKE_URL,
   useFeaturedImg = false,
}: {
   people: Member[];
   teamTitle?: string;
   teamSubtitle?: string;
   teamImgSrc?: string;
   useFeaturedImg?: boolean; // optional prop to use featured image instead of default imgUrl
}) {
   // total cards that will render:
   const hasBanner = Boolean(teamTitle && teamSubtitle);
   const totalCards = (hasBanner ? 1 : 0) + people.length;

   // if fewer than 3 cards, center them instead of scroll & don't show banner
   const isLowCardCount = totalCards < 3;

   return (
      <TeamRowOuter>
         <ScrollContainer $center={isLowCardCount}>
            <CardsTrack $center={isLowCardCount}>
               {hasBanner && !isLowCardCount && (
                  <ImageCard
                     variant="bannerProfile"
                     title={teamTitle}
                     subtitle={teamSubtitle}
                     img={teamImgSrc}
                     size="team" // makes banner wider at lg
                     loading="lazy"
                  />
               )}

               {people.map((member, idx) => (
                  <ImageCard
                     key={idx}
                     variant="profile"
                     name={member.name}
                     position={member.role}
                     img={(useFeaturedImg && member.featuredImgUrl) || member.imgUrl || FAKE_URL}
                     //img={member.imgUrl ?? FAKE_URL}
                     clickTo={member.linkedin || undefined}
                     size="person"
                     loading="lazy"
                  />
               ))}
            </CardsTrack>
         </ScrollContainer>
      </TeamRowOuter>
   );
}

type TeamSectionData = {
   id: string;
   title: string;
   chipLabel: string;
   people: Member[];
   teamTitle?: string;
   teamImgSrc?: string;
   useFeaturedImg?: boolean;
};

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Every team section, in page order. The sticky chip bar is generated from this list.
const TEAM_SECTIONS: TeamSectionData[] = [
   {
      id: "managing-directors",
      title: "Managing Directors",
      chipLabel: "Managing Directors",
      people: MANAGING_DIRECTORS,
      teamTitle: "Managing Directors",
      teamImgSrc: TEAM_MEMBERS_URLS.managing_directors,
   },
   {
      id: "executive-team",
      title: "Executive Team",
      chipLabel: "Executive",
      people: DIRECTORS,
      useFeaturedImg: true,
      teamImgSrc: TEAM_MEMBERS_URLS.executive_team,
   },
   {
      id: "consulting-team-leads",
      title: "Consulting Team Leads",
      chipLabel: "Team Leads",
      people: CONSULTING_TEAM_LEADS,
      useFeaturedImg: true,
      teamImgSrc: TEAM_MEMBERS_URLS.consulting_team_leads,
   },
   ...consultingTeams.map((team) => ({
      id: slugify(team.name),
      title: team.name,
      chipLabel: team.name.replace(/^Team\s+/, ""),
      people: team.members,
      teamTitle: team.name,
      teamImgSrc: team.teamImgSrc,
   })),
   {
      id: "internal-team",
      title: "Internal Team",
      chipLabel: "Internal",
      people: INTERNAL_TEAM,
      teamTitle: "Internal Team",
      teamImgSrc: TEAM_MEMBERS_URLS.internal_team,
   },
   {
      id: "business-development",
      title: "Business Development Team",
      chipLabel: "Business Dev",
      people: BUSINESS_DEVELOPMENT_TEAM,
      teamTitle: "Business Development Team",
      teamImgSrc: TEAM_MEMBERS_URLS.business_development_team,
   },
   {
      id: "strategy",
      title: "Strategy Team",
      chipLabel: "Strategy",
      people: STRATEGY_TEAM,
      teamTitle: "Strategy Team",
      teamImgSrc: TEAM_MEMBERS_URLS.strategy_team,
   },
   {
      id: "marketing-strategy",
      title: "Marketing Strategy",
      chipLabel: "Marketing",
      people: MARKETING_STRATEGY_TEAM,
      teamTitle: "Marketing Strategy",
      teamImgSrc: TEAM_MEMBERS_URLS.marketing_strategy_team,
   },
   {
      id: "events",
      title: "Events",
      chipLabel: "Events",
      people: EVENTS_TEAM,
      teamTitle: "Events",
      teamImgSrc: TEAM_MEMBERS_URLS.events_team,
   },
   {
      id: "design",
      title: "Design",
      chipLabel: "Design",
      people: DESIGN_TEAM,
      teamTitle: "Design",
      teamImgSrc: TEAM_MEMBERS_URLS.marketing_design_team,
   },
   { 
      id: "finance", 
      title: "Finance", 
      chipLabel: "Finance", 
      people: FINANCE_TEAM, 
      teamTitle: "Finance",
   },
   {
      id: "web-development",
      title: "Web Development",
      chipLabel: "Web Dev",
      people: WEB_DEV_TEAM,
      teamTitle: "Web Development",
   },
];

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function TeamSectionBlock({ section, selected = false }: { section: TeamSectionData; selected?: boolean }) {
   return (
      <TeamSection id={section.id} $selected={selected}>
         <TeamSectionHeaderRow>
            <h2>{section.title}</h2>
         </TeamSectionHeaderRow>
         <TeamRow
            people={section.people}
            teamTitle={section.teamTitle}
            teamImgSrc={section.teamImgSrc}
            useFeaturedImg={section.useFeaturedImg}
         />
      </TeamSection>
   );
}

function TeamNav() {
   const barRef = useRef<HTMLElement>(null);
   const [active, setActive] = useState(TEAM_SECTIONS[0].id);

   const selected = TEAM_SECTIONS.find((s) => s.id === active)!;
   const rest = useMemo(() => TEAM_SECTIONS.filter((s) => s.id !== active), [active]);

   useEffect(() => {
      const bar = barRef.current;
      const chip = bar?.querySelector<HTMLElement>(`[data-section="${active}"]`);
      if (!bar || !chip) return;
      bar.scrollTo({
         left: chip.offsetLeft - (bar.clientWidth - chip.offsetWidth) / 2,
         behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
   }, [active]);

   return (
      <>
         <Band $rings="right">
            <BandInner>
               <SelectedGroup>
                  <ChipBar ref={barRef} aria-label="Team sections">
                     <ChipTrack>
                        {TEAM_SECTIONS.map(({ id, chipLabel }) => (
                           <li key={id}>
                              <Chip
                                 type="button"
                                 data-section={id}
                                 $active={active === id}
                                 aria-pressed={active === id}
                                 onClick={() => setActive(id)}
                              >
                                 {chipLabel}
                              </Chip>
                           </li>
                        ))}
                     </ChipTrack>
                  </ChipBar>
                  <TeamSectionBlock key={selected.id} section={selected} selected />
               </SelectedGroup>
            </BandInner>
         </Band>

         {/* rings keep alternating: intro left, selected team right, then left, right, ... */}
         {rest.map((section, i) => (
            <Band key={section.id} $rings={i % 2 === 0 ? "left" : "right"}>
               <BandInner>
                  <TeamSectionBlock section={section} />
               </BandInner>
            </Band>
         ))}
      </>
   );
}

export default function About() {
   return (
      <AboutRoot>
         <IntroBand $rings="left">
            <BandInner $intro>
               {/* Intro block */}
               <IntroTitle>
                  <Title
                     Header="Who We Are"
                     Body="Discover more about our values, mission and vision for Axis Consulting. Meet the current team and some of our 212 alumni since 2012"
                  />
               </IntroTitle>

               {/* Top hero cards: Values / Mission / Vision */}
               <ValuesRow>
                  {featureBlocks.map((block, i) => (
                     <ImageCard
                        key={i}
                        variant="feature"
                        header={block.header}
                        body={block.body}
                        img={block.img}
                        loading="lazy"
                     />
                  ))}
               </ValuesRow>
            </BandInner>
         </IntroBand>

         {/* Chip bar + team sections (selected team first) */}
         <TeamNav />
      </AboutRoot>
   );
}
