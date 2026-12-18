import campaignsJson from './campaigns.json';
import type { CampaignPageData } from '../types/campaign';

export const CAMPAIGNS: CampaignPageData[] = campaignsJson as CampaignPageData[];

export const CAMPAIGN_BY_SLUG: Record<string, CampaignPageData> = Object.fromEntries(
  CAMPAIGNS.map((c) => [c.slug, c])
);
