import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { getBlogPosts } from '../lib/supabaseClient';
import { ClosingCta } from '../components/home/ClosingCta';

export const BlogIndexPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const data = await getBlogPosts({ onlyPublished: true });
        setPosts(data || []);
      } catch (_e) {
        console.error('Failed to load blog posts');
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], staggerChildren: shouldReduceMotion ? 0 : 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <div className="blog-index-page">
      {/* Header Section */}
      <section className="page-header container-custom pt-12 pb-8">
        <div className="text-left">
          <div className="flex items-center gap-2 text-gold text-xs font-display uppercase tracking-widest font-semibold mb-3">
            <Sparkles size={15} />
            <span>Articles & Case Studies</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Engineering Insights &amp; Full-Stack Architecture
          </h1>
          <p className="text-secondary text-lg max-w-2xl leading-relaxed">
            Deep dives on AI-assisted rapid development, enterprise software scaling, and building high-performance digital products for Indian businesses.
          </p>
        </div>
      </section>

      {/* Blog Grid Section */}
      <section className="container-custom py-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {loading ? (
            <div className="col-span-3 py-16 text-center text-muted font-display text-lg">Loading published articles...</div>
          ) : posts.length === 0 ? (
            <div className="col-span-3 py-20 px-6 card-surface rounded-2xl border border-white/10 text-center flex flex-col items-center justify-center gap-3">
              <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-2">
                <Sparkles size={24} />
              </div>
              <h3 className="font-display font-bold text-xl text-white">No Published Articles Yet</h3>
              <p className="text-secondary text-sm max-w-md">
                We haven&apos;t published any blog posts or case studies just yet. Check back soon for deep dives on full-stack architecture and AI engineering!
              </p>
            </div>
          ) : (
            posts.map((post) => (
              <motion.div key={post.id} variants={cardVariants} className="h-full">
                <Link
                  to={`/blog/${post.slug}`}
                  className="blog-card card-surface card-interactive flex flex-col h-full overflow-hidden rounded-2xl border border-white/10 group"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900">
                    <img
                      src={post.cover_image_url}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0E] via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-3 left-4 flex items-center gap-1.5 text-xs text-gold font-display font-semibold bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-gold/30">
                      <Calendar size={12} />
                      <span>{new Date(post.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <h2 className="font-display font-bold text-xl text-white group-hover:text-gold transition-colors line-clamp-2">
                        {post.title}
                      </h2>
                      <p className="text-secondary text-sm leading-relaxed mt-3 line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-sm font-display font-semibold text-gold mt-2">
                      <span>Read Full Article</span>
                      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))
          )}
        </motion.div>
      </section>

      <div className="mt-12">
        <ClosingCta />
      </div>
    </div>
  );
};
