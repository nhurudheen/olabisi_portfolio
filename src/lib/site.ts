export const CONTACT_EMAIL = "olabisi.olaigbe@gidira.com";

export const SITE_NAME = "Olabisi Olaigbe, ACA";
export const SITE_ROLE = "AI Governance & Assurance Professional · Business Consultant";
export const SITE_DESCRIPTION =
  "AI governance and assurance professional, chartered accountant (ACA) and founder of ROGE. I build things people can trust.";

export const SOCIAL = {
  linkedin: "https://www.linkedin.com/in/olabisi-olaigbe",
  instagram: "https://www.instagram.com/olabisiolaigbe",
  facebook: "https://web.facebook.com/people/Olabisi-Olaigbe/61584993629911/",
  gidira: "https://gidira.com/",
  // Still to supply. Leave empty to hide the link until it is ready.
  bigCareerNetwork: "",
  rogeInstagram: "",
  rogeLinkedin: "",
};

export const CONTACT_SUBJECTS = [
  "ROGE workshop or ROGE Check",
  "Business consulting",
  "Career support",
  "Speaking",
  "Something else",
] as const;

export type ContactSubject = (typeof CONTACT_SUBJECTS)[number];

export const ROGE_SUBJECT: ContactSubject = "ROGE workshop or ROGE Check";

export const ROGE_DISCLAIMER =
  "ROGE is an independent practice and is not affiliated with any employer of its founder. Its services are advisory: they are not legal advice, a formal audit opinion or a certification, and they do not guarantee compliance.";

export const CATEGORY_LABELS: Record<string, string> = {
  business: "Business",
  career: "Career",
  faith: "Faith",
};
