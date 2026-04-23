import type { InvitationConfig, SectionId, SectionsConfig } from "@/lib/schemas";

import { HeroSection } from "@/components/sections/hero-section";
import { CountdownSection } from "@/components/sections/countdown-section";
import { OpeningSection } from "@/components/sections/opening-section";
import { ScheduleSection } from "@/components/sections/schedule-section";
import { LocationSection } from "@/components/sections/location-section";
import { DressCodeSection } from "@/components/sections/dress-code-section";
import { OurStorySection } from "@/components/sections/our-story-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { FaqSection } from "@/components/sections/faq-section";
import { RsvpSection } from "@/components/sections/rsvp-section";
import { GuestbookSection } from "@/components/sections/guestbook-section";
import { DigitalEnvelopeSection } from "@/components/sections/digital-envelope-section";

export function SectionRenderer({
  invitation,
  sections,
}: {
  invitation: InvitationConfig;
  sections: SectionsConfig;
}) {
  return (
    <>
      {sections.order.map((sectionId) => {
        if (!sections.enabled[sectionId]) return null;
        return (
          <SectionById
            key={sectionId}
            sectionId={sectionId}
            invitation={invitation}
          />
        );
      })}
    </>
  );
}

function SectionById({
  sectionId,
  invitation,
}: {
  sectionId: SectionId;
  invitation: InvitationConfig;
}) {
  switch (sectionId) {
    case "hero":
      return <HeroSection invitation={invitation} />;
    case "countdown":
      return <CountdownSection invitation={invitation} />;
    case "opening":
      return <OpeningSection invitation={invitation} />;
    case "schedule":
      return <ScheduleSection invitation={invitation} />;
    case "location":
      return <LocationSection invitation={invitation} />;
    case "dressCode":
      return <DressCodeSection invitation={invitation} />;
    case "ourStory":
      return <OurStorySection invitation={invitation} />;
    case "gallery":
      return <GallerySection invitation={invitation} />;
    case "rsvp":
      return <RsvpSection invitation={invitation} />;
    case "guestbook":
      return <GuestbookSection invitation={invitation} />;
    case "digitalEnvelope":
      return <DigitalEnvelopeSection invitation={invitation} />;
    case "faq":
      return <FaqSection invitation={invitation} />;
    default:
      return null;
  }
}

