export interface Influencer {
  id: string;
  name: string;
  handle: string;
  niche: string;
  avatarUrl?: string;
  avatarColor: string;
  location: string;
  followers: number;
  engagement: number;
  platforms: ('instagram' | 'tiktok' | 'youtube')[];
  costEstimation: number;
  topCountry: string;
  verified: boolean;
}

export interface BusinessPlan {
  title: string;
  commission: string;
  description: string;
  benefits: string[];
}
