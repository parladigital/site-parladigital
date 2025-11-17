import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBlogPost } from '@/hooks/useBlogPost';
import { BlogContent } from '@/components/blog/BlogContent';
import { RelatedPosts } from '@/components/blog/RelatedPosts';
import { fadeIn } from '@/lib/animations';
import { ArrowLeft, Calendar, User, Share2, Facebook, Linkedin, Twitter } from 'lucide-react';
import { format } from 'date-fns';
import { Loader2 } from 'lucide-react';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useLanguage();
  const { data, isLoading } = useBlogPost(slug || '');

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!data?.post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">{t('blog.notFound')}</h1>
          <Button asChild>
            <Link to="/blog">{t('blog.backToBlog')}</Link>
          </Button>
        </div>
      </div>
    );
  }

  const { post, relatedPosts } = data;
  const shareUrl = window.location.href;
  const shareTitle = post.title;

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="py-6 px-4 border-b">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span>{post.category}</span>
          </div>
        </div>
      </div>

      <article className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div initial="hidden" animate="visible" variants={fadeIn}>
            {/* Header */}
            <div className="mb-8">
              <Link to="/blog">
                <Button variant="ghost" size="sm" className="mb-4">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  {t('blog.backToBlog')}
                </Button>
              </Link>
              <Badge className="mb-4">{post.category}</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{post.author}</span>
                </div>
                {post.published_at && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{format(new Date(post.published_at), 'dd/MM/yyyy')}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Featured Image */}
            {post.image_url && (
              <div className="aspect-video rounded-2xl overflow-hidden mb-12">
                <img
                  src={post.image_url}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Content */}
            <BlogContent content={post.content} />

            {/* Share Buttons */}
            <div className="mt-12 pt-8 border-t">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Share2 className="h-5 w-5" />
                {t('blog.sharePost')}
              </h3>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                >
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Facebook className="h-4 w-4 mr-2" />
                    Facebook
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                >
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="h-4 w-4 mr-2" />
                    LinkedIn
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                >
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Twitter className="h-4 w-4 mr-2" />
                    Twitter
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                >
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(shareTitle + ' ' + shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </Button>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-16 p-8 bg-muted/50 rounded-2xl text-center">
              <h3 className="text-2xl font-bold mb-4">{t('blog.cta.title')}</h3>
              <p className="text-muted-foreground mb-6">{t('blog.cta.subtitle')}</p>
              <Button asChild size="lg">
                <Link to="/contato">{t('common.contact')}</Link>
              </Button>
            </div>
          </motion.div>

          {/* Related Posts */}
          <RelatedPosts posts={relatedPosts} />
        </div>
      </article>
    </div>
  );
}
