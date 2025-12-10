export interface GhostAuthor {
  id: string;
  name: string;
  slug: string;
  profile_image?: string;
}

export interface GhostTag {
  id: string;
  name: string;
  slug: string;
}

export interface GhostPost {
  id: string;
  uuid: string;
  title: string;
  slug: string;
  html: string;
  feature_image?: string;
  excerpt?: string;
  tags?: GhostTag[];
  authors?: GhostAuthor[];
  created_at: string;
  published_at: string;
  // Custom fields we might parse from content or Code Injection if needed, 
  // but for now we treat the feature_image as the quote card or background.
}

export interface GhostResponse {
  posts: GhostPost[];
  meta: {
    pagination: {
      page: number;
      limit: number;
      pages: number;
      total: number;
      next: number | null;
      prev: number | null;
    };
  };
}

export enum ViewMode {
  GRID = 'GRID',
  LIST = 'LIST',
}

export enum LanguageFilter {
  ALL = 'All',
  TELUGU = 'Telugu',
  HINDI = 'Hindi',
  TAMIL = 'Tamil',
  ENGLISH = 'English',
}

export interface GeneratedQuote {
  text: string;
  translation: string;
  language: string;
  imageUrl?: string;
}
