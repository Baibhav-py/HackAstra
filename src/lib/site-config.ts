/**
 * Central public-site configuration.
 *
 * Registration and Bootcamp enrolment are not live yet. Flip `isOpen` and
 * provide the final route/URL when the registration workflow is approved.
 * Nothing else on the landing page needs to change when that happens.
 */
export const siteConfig = {
  name: "HACKASTRA",
  formalName: "HackAstra: VibeCoding Hackathon",
  description:
    "An opportunity for young creators to explore technology, experiment with ideas and turn imagination into something real.",
  year: 2026,
  contact: {
    label: "Reach out to the HACKASTRA team.",
    email: "baibhavdas14@gmail.com",
    phone: "9007592583",
  },
} as const;

export const registrationConfig = {
  isOpen: false,
  href: "/register",
  label: "REGISTER",
  closedLabel: "REGISTRATION OPENS SOON",
  note: "Registration is not open yet. Official details will be announced soon.",
} as const;

export const volunteerConfig = {
  isOpen: false,
  href: "/volunteer",
  label: "JOIN THE CREW",
  closedLabel: "CREW APPLICATIONS OPEN SOON",
  note: "Volunteer applications are not open yet.",
} as const;

export const bootcampConfig = {
  isOpen: false,
  closedLabel: "BOOTCAMP ENROLMENT OPENS SOON",
} as const;

export const surveyConfig = {
  isOpen: true,
  href: "https://forms.gle/PXZHoJQvY3HaHpRa8",
  label: "FILL SURVEY",
  note: "Share your feedback with the HACKASTRA team.",
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Hackathon", href: "#hackathon" },
  { label: "Eligibility", href: "#eligibility" },
  { label: "Bootcamp", href: "#bootcamp" },
  { label: "Volunteer", href: "#volunteer" },
  { label: "Rules", href: "/rules" },
  { label: "FAQ", href: "#faq" },
  { label: "Builder guide", href: "/builder-guide" },
  { label: "Judging", href: "/judging" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
] as const;
