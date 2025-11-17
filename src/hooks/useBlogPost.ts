import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { BlogPost } from '@/types/blog';

export const useBlogPost = (slug: string) => {
  return useQuery({
    queryKey: ['blog-post', slug],
    queryFn: async () => {
      const { data: post, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .eq('is_published', true)
        .single();

      if (error) throw error;

      // Get related posts
      const { data: relatedPosts } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('category', post.category)
        .eq('is_published', true)
        .neq('id', post.id)
        .limit(3);

      return {
        post: post as BlogPost,
        relatedPosts: (relatedPosts as BlogPost[]) || [],
      };
    },
    enabled: !!slug,
  });
};
