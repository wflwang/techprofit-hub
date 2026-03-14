export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  membership: MembershipLevel;
  createdAt: Date;
  lastActive: Date;
}

export enum MembershipLevel {
  FREE = 'free',
  BASIC = 'basic',
  PRO = 'pro',
  ENTERPRISE = 'enterprise',
}

export interface TechArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: TechCategory;
  tags: string[];
  author: Author;
  publishedAt: Date;
  readTime: number; // in minutes
  views: number;
  likes: number;
  comments: number;
  isPremium: boolean;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface TechCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  articleCount: number;
}

export interface Author {
  id: string;
  name: string;
  bio: string;
  avatar: string;
  expertise: string[];
  articlesCount: number;
  followers: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: Author;
  price: number;
  currency: string;
  duration: string;
  lessons: number;
  students: number;
  rating: number;
  tags: string[];
  level: 'beginner' | 'intermediate' | 'advanced';
  thumbnail: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  priceMonthly: number;
  priceYearly: number;
  currency: string;
  features: string[];
  popular: boolean;
}

export interface RevenueStats {
  monthlyRevenue: number;
  monthlyGrowth: number;
  totalSubscribers: number;
  subscriberGrowth: number;
  topProducts: TopProduct[];
  revenueBySource: RevenueSource[];
}

export interface TopProduct {
  name: string;
  revenue: number;
  growth: number;
}

export interface RevenueSource {
  source: string;
  amount: number;
  percentage: number;
}

export interface AdUnit {
  id: string;
  name: string;
  type: 'banner' | 'sidebar' | 'in_content';
  platform: 'google' | 'mediavine' | 'ezoic';
  monthlyRevenue: number;
  clickRate: number;
}

export interface AffiliateProduct {
  id: string;
  name: string;
  description: string;
  commissionRate: number;
  category: string;
  monthlySales: number;
  commission: number;
  link: string;
}

export interface PaymentMethod {
  id: string;
  type: 'stripe' | 'paypal' | 'crypto';
  lastFour?: string;
  expiryDate?: string;
  isDefault: boolean;
}