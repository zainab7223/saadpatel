export interface UserProfile {
  id: string;
  email: string;
  mobile_verified: boolean;
  credits: number;
  subscription_tier: 'free' | 'basic' | 'pro';
}

export interface VideoProject {
  id: string;
  title: string;
  status: 'draft' | 'generating' | 'completed';
  created_at: string;
  thumbnail?: string;
}

export interface ContentIdea {
  id: string;
  title: string;
  description: string;
  scheduled_date: string;
  type: 'video' | 'short';
}