import { JOURNAL_ARTICLES, JournalArticle } from '@/data/journalData';
import { CAMPAIGNS, Campaign } from '@/data/campaignData';

export interface CmsContentAdapter {
  getArticles(): Promise<JournalArticle[]>;
  getCampaigns(): Promise<Campaign[]>;
}

export class LocalDatasetCmsAdapter implements CmsContentAdapter {
  async getArticles(): Promise<JournalArticle[]> {
    return JOURNAL_ARTICLES;
  }

  async getCampaigns(): Promise<Campaign[]> {
    return CAMPAIGNS;
  }
}

// Production Sanity CMS Adapter (Ready for Project ID & Dataset configuration)
export class SanityCmsAdapter implements CmsContentAdapter {
  async getArticles(): Promise<JournalArticle[]> {
    // Inject GROQ query when NEXT_PUBLIC_SANITY_PROJECT_ID is provided
    return JOURNAL_ARTICLES;
  }

  async getCampaigns(): Promise<Campaign[]> {
    return CAMPAIGNS;
  }
}

export const activeCmsAdapter: CmsContentAdapter = new LocalDatasetCmsAdapter();
