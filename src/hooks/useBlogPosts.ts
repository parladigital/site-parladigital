import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { BlogPost } from '@/types/blog';
import { useLanguage } from '@/contexts/LanguageContext';

interface UseBlogPostsOptions {
  category?: string;
  searchTerm?: string;
  page?: number;
  perPage?: number;
}

export const useBlogPosts = ({ category, searchTerm, page = 1, perPage = 9 }: UseBlogPostsOptions = {}) => {
  const { language } = useLanguage();

  return useQuery({
    queryKey: ['blog-posts', category, searchTerm, page, language],
    queryFn: async () => {
      let query = supabase
        .from('blog_posts')
        .select('*', { count: 'exact' })
        .eq('is_published', true)
        .eq('language', language)
        .order('published_at', { ascending: false });

      if (category) {
        query = query.eq('category', category);
      }

      if (searchTerm) {
        query = query.or(`title.ilike.%${searchTerm}%,excerpt.ilike.%${searchTerm}%`);
      }

      const start = (page - 1) * perPage;
      const end = start + perPage - 1;
      query = query.range(start, end);

      const { data, error, count } = await query;

      if (error) throw error;

      return {
        posts: (data as BlogPost[]) || [],
        totalCount: count || 0,
        totalPages: Math.ceil((count || 0) / perPage),
      };
    },
  });
};
