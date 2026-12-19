export type HubCategory =
  | 'Wildlife Safaris'
  | 'Luxury & Honeymoon'
  | 'Family & Group'
  | 'Kilimanjaro & Zanzibar';

export type HeroVariant =
  | 'editorial'
  | 'split-showcase'
  | 'centered-cinema'
  | 'compact-conversion';

export interface HeroStat {
  label: string;
  value: string;
}

export interface RouteStop {
  label: string;
  value: string;
}

export interface PackageCard {
  img: string;
  alt: string;
  title: string;
  category: string;
  price: string;
  per: string;
  route: RouteStop[];
}

export interface DestinationItem {
  img: string;
  alt: string;
  small: string;
  title: string;
}

export interface BenefitItem {
  num: string;
  title: string;
  desc: string;
}

export interface CampaignPageData {
  slug: string;
  hubCategory: HubCategory;
  shortLabel: string;
  title: string;
  description: string;
  canonical: string;
  heroBg: string;
  heroVariant?: HeroVariant;
  heroPosition?: string;
  heroBadge?: string;
  heroStats?: HeroStat[];
  heroEyebrow: string;
  heroH1Html: string;
  heroP: string;
  heroSignature: string[];
  heroPoints: string[];
  destSection: {
    kicker: string;
    heading: string;
    sub: string;
    items: DestinationItem[];
  };
  packagesSection: {
    kicker: string;
    heading: string;
    cards: PackageCard[];
  };
  whySection: {
    kicker: string;
    heading: string;
    sub: string;
    benefits: BenefitItem[];
  };
  enquirySection: {
    kicker: string;
    heading: string;
    sub: string;
    points: string[];
    defaultInterest: string;
  };
  faqItems?: FaqItem[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface StepItem {
  num: string;
  title: string;
  desc: string;
}

export interface TrustItem {
  icon: string;
  title: string;
  subtitle: string;
}
