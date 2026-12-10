import type { DistinctionsSectionConfig } from "@/types/models";

export const DEFAULT_DISTINCTIONS_SECTION: DistinctionsSectionConfig = {
  enabled: true,
  eyebrow: "VERIFIED DISTINCTIONS",
  titlePrimary: "Verified",
  titleAccent: "Distinctions",
  description:
    "University awards and professional certifications that recognize my skills and work.",
  sectionIcon: "trophy",
  decorativeVisual: {
    enabled: false,
    trophyAssetUrl: "/images/distinctions/trophy-distinction-art.svg",
    certificateAssetUrl: "/images/distinctions/certificate-distinction-art.svg",
    position: "top-right",
    mobileVisibility: "hide",
    opacityPreset: "medium",
    accentVariant: "gold",
  },
  metrics: {
    ranksLabel: "University Ranks",
    ranksSubtext: "Prompt Engineering",
    certificationsLabel: "Certifications",
    certificationsSubtext: "NxtWave & More",
    verifiedLabel: "Verified",
    verifiedSubtext: "Authentic Credentials",
  },
  cta: {
    enabled: true,
    text: "View Honors & Certifications",
    destination: "/certifications",
  },
};
