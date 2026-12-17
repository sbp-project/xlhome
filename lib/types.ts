export type Promo = {
  id: string;
  title: string;
  slug: string;
  subtitle: string | null;
  price_text: string;
  speed_text: string | null;
  description: string | null;
  banner_url: string | null;
  valid_until: string | null;
  is_active: boolean;
  is_featured: boolean;
  created_at: string;
};

export type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  thumbnail_url: string | null;
  meta_title: string | null;
  meta_description: string | null;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};
