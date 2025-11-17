export type Language = 'pt' | 'en' | 'es';

export type BlogCategory =
  | 'Inbound Marketing'
  | 'Outbound Marketing'
  | 'Redes Sociais'
  | 'SEO & Sites'
  | 'Atendimento & Chatbot'
  | 'Design & Branding';

export type AppRole = 'admin' | 'moderator' | 'user';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: BlogCategory;
  image_url: string | null;
  author: string;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  is_published: boolean;
  language: Language;
  author_id?: string | null;
}

export interface UserRole {
  id: string;
  user_id: string;
  role: AppRole;
  created_at: string;
}
