export type Lang = "zh";

export interface LocalizedText {
  zh: string;
}

export interface SiteMeta {
  zh: { siteTitle: string; description: string; url: string };
}

export interface NavItem {
  id: string;
  zh: string;
  href: string;
}

export interface HeroContent {
  zh: {
    name: string;
    title: string;
    tagline: string;
    resumeLabel: string;
    contactLabel: string;
  };
}

export interface ProofItem {
  icon: string;
  numericValue?: number;
  zh: { label: string; value: string };
  subtitle?: LocalizedText;
}

export interface AboutParagraph {
  lead?: string;
  text: string;
}

export interface AboutContent {
  zh: {
    heading: string;
    headline: string;
    headlineAccent: string;
    paragraphs: string[];
    blocks?: AboutParagraph[];
  };
}

export interface ExperienceItem {
  slug: string;
  tags: string[];
  logo?: string;
  zh: {
    company: string;
    role: string;
    period: string;
    location: string;
    summary: string;
    bullets: string[];
    techStack?: string[];
  };
}

export interface ProjectItem {
  slug: string;
  tags: string[];
  featured: boolean;
  image?: string;
  video?: string;
  links?: { label: string; url: string }[];
  zh: {
    title: string;
    summary: string;
    problem: string;
    action: string;
    result: string;
    learnings: string;
    techStack: string[];
  };
}

export interface PublicationItem {
  slug: string;
  zh: {
    title: string;
    venue: string;
    date: string;
    authors: string;
    abstract: string;
    link?: string;
  };
}

export interface EducationItem {
  logo?: string;
  zh: {
    school: string;
    degree: string;
    period: string;
    location: string;
    highlights: string[];
  };
}

export interface LeadershipItem {
  zh: {
    role: string;
    organization: string;
    period: string;
    description: string;
  };
}

export interface InterestItem {
  icon: string;
  zh: { label: string; detail: string };
}

export interface ContactContent {
  zh: { heading: string; description: string };
  email: string;
  phone?: string;
  wechat?: string;
  links: { icon: string; label: string; url: string }[];
}

export interface SiteContent {
  meta: SiteMeta;
  nav: NavItem[];
  hero: HeroContent;
  proofStrip: ProofItem[];
  about: AboutContent;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  publications: PublicationItem[];
  education: EducationItem[];
  leadership: LeadershipItem[];
  interests: InterestItem[];
  contact: ContactContent;
}
