import type { TestimonialEntry } from "$constants/testimonials";

// Content for the Odyssey Mentorship Program page. Update this file for each new cohort.
export const ODYSSEY_COHORT = "2026/2027";

// R2-relative image paths
export const ODYSSEY_URLS = {
   career_card: "generic/events/odyssey/odyssey_1.webp",
   cohort_card: "generic/events/odyssey/odyssey_2.webp",
   mentorship_card: "generic/events/odyssey/odyssey_3.webp",
   mailing_list_card: "generic/org-wide-horizontal.webp",
} as const;

export const ODYSSEY_BENEFITS = [
   {
      header: "Career Focused Advice",
      body: "You will leave this program with a mentor-validated, firm catered resume, hiring insights, and valuable network connections",
      img: ODYSSEY_URLS.career_card,
   },
   {
      header: "A Selective, Small Cohort",
      body: "With a tighter cohort, each in-person event offers exclusive opportunities to network and engage with mentors across firms, encouraging stronger professional relationships",
      img: ODYSSEY_URLS.cohort_card,
   },
   {
      header: "Industry Guided Mentorship",
      body: "Consultants from various streams including strategy, technology, and HR provide professional insights that go beyond student experiences",
      img: ODYSSEY_URLS.mentorship_card,
   },
];

export type OdysseyEvent = {
   title: string;
   dateLabel: string;
   /** End of the event day in Vancouver time. Used to mark the event as completed. */
   endsAt: Date;
};

// Keep these in chronological order
export const ODYSSEY_EVENTS: OdysseyEvent[] = [
   {
      title: "Kick-off and Meeting your Mentor",
      dateLabel: "October 24, 2026",
      endsAt: new Date("2026-10-24T23:59:59-07:00"),
   },
   {
      title: "Casing & Deck Walkthrough",
      dateLabel: "January 9, 2027",
      endsAt: new Date("2027-01-09T23:59:59-08:00"),
   },
   {
      title: "Mock Interview Session",
      dateLabel: "February 6, 2027",
      endsAt: new Date("2027-02-06T23:59:59-08:00"),
   },
];

export const ODYSSEY_REQUIREMENTS = [
   "An SFU student currently between 2nd and 4th year",
   "Curious and driven to break into the consulting industry",
   "Proven to work independently, learn quickly, and take initiative",
   "Proven decision making and problem solving skills (e.g. case competitions, projects)",
];

export const ODYSSEY_NICE_TO_HAVES = [
   "Past experience in student organizations",
   "Relevant co-op, internship, or consulting experiences (paid or pro bono)",
];

export const ODYSSEY_TESTIMONIALS: TestimonialEntry[] = [
   {
      quote: "Consulting is all about being proactive. Whether it's connecting with your mentor or practicing cases, you need to be the one to take initiative to create results. Consulting is unique because every scenario is different, as is every case and client. This requires you to think ahead, come prepared, and learn how to ask important questions to be successful at identifying and solving problems. The Odyssey program has really put my critical thinking and communication abilities to the test.",
      author: "Tyler Tan",
      role: "2025/2026 Mentee",
   },
   {
      quote: "From our first discussion about MECE to doing practice cases in our workshops, this program equipped me with the fundamentals to get on the right track. Working with my mentor to break down cases and learning the fundamentals of consulting opened so many new perspectives and approaches to problem-solving for me.",
      author: "Tyler Tan",
      role: "2025/2026 Mentee",
   },
   {
      quote: "My biggest takeaway from Odyssey was gaining a clearer picture of the consulting industry and understanding how I could start building my own path toward a career in a field that can be difficult to navigate on your own.",
      author: "Tabatha Acosta Villasenor",
      role: "2025/2026 Mentee",
   },
   {
      quote: "The dedication mentors put into building meaningful relationships and genuinely supporting students impacted me the most. A highlight of my experience was an exclusive office tour at Accenture with three other mentees, where we learned firsthand about the recruiting process and company culture. We had the opportunity to practice cases alongside real consultants and managers, which made the experience incredibly valuable and memorable.",
      author: "Tabatha Acosta Villasenor",
      role: "2025/2026 Mentee",
   },
];
