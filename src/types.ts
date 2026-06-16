export type TabType = 'home' | 'admissions' | 'courses' | 'community' | 'profile' | 'donations';

export interface UtilityItem {
  id: string;
  name: string;
  iconName: string;
}

export interface CourseItem {
  id: string;
  title: string;
  description: string;
  iconName?: string;
  duration?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  imageUrl?: string;
}
