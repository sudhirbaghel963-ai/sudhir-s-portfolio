import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Sparkles, CheckCircle2 } from 'lucide-react';
import { getBlogPostBySlug } from '../lib/supabaseClient';
import { ClosingCta } from '../components/home/ClosingCta';

export const BlogPostDetailPage = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      try {
        const data = await getBlogPostBySlug(slug);
        setPost(data);
      } catch (_e) {
        console.error('Failed to load blog post detail');
      } finally {
        setLoading(false);
      }
    };
    if (slug) fetchDetail();
  }, [slug]);

  if (loading) {
    return (
      <div className="container-custom py-24 text-center">
        <div className="spinner-gold mx-auto mb-4" style={{ width: '36px', height: '36px', border: '3px solid rgba(232, 184, 75, 0.2)', borderTopColor: '#E8B84B', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        <span className="font-display text-muted text-sm">Loading article...</span>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container-custom py-24 text-center max-w-xl mx-auto">
        <h1 className="font-display text-3xl font-bold text-white mb-3">Article Not Found</h1>
        <p className="text-secondary text-base mb-6">
          We couldn&apos;t find the article you were looking for. It may have been moved or unpublished.
        </p>
        <Link to="/blog" className="btn-pill-gold inline-flex items-center gap-2">
          <ArrowLeft size={16} />
          <span>Back to All Articles</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="blog-detail-page">
      {/* Back navigation */}
      <div className="container-custom pt-8 pb-4">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-secondary hover:text-gold transition-colors font-display">
          <ArrowLeft size={16} />
          <span>Back to Engineering Blog</span>
        </Link>
      </div>

      {/* Article Header */}
      <header className="container-custom max-w-4xl py-6 text-left">
        <div className="flex items-center gap-4 text-xs text-gold font-display font-semibold mb-4 flex-wrap">
          <span className="inline-flex items-center gap-1.5 bg-gold/15 px-3 py-1 rounded-full border border-gold/30">
            <Sparkles size={13} />
            <span>Technical Deep Dive</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-muted">
            <Calendar size={13} />
            <span>{new Date(post.created_at).toLocaleDateString()}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-muted">
            <User size={13} />
            <span>Sudhir Baghel · EpicStudio</span>
          </span>
        </div>

        <h1 className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6">
          {post.title}
        </h1>

        <p className="text-secondary text-lg md:text-xl leading-relaxed border-l-2 border-gold pl-4 font-normal">
          {post.excerpt}
        </p>
      </header>

      {/* Cover Image Banner */}
      <div className="container-custom max-w-5xl py-6">
        <div className="aspect-[21/9] rounded-2xl overflow-hidden border border-white/10 bg-neutral-900 shadow-2xl">
          <img
            src={post.cover_image_url}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Article Markdown Content Body */}
      <article className="container-custom max-w-3xl py-8 text-left">
        <div className="prose prose-invert max-w-none text-body text-base md:text-lg leading-relaxed flex flex-col gap-6">
          {post.content.split('\n').map((line, idx) => {
            if (line.startsWith('### ')) {
              return <h2 key={idx} className="font-display font-bold text-2xl text-white mt-8 mb-2 tracking-tight">{line.replace('### ', '')}</h2>;
            }
            if (line.startsWith('#### ')) {
              return <h3 key={idx} className="font-display font-semibold text-xl text-gold mt-6 mb-1">{line.replace('#### ', '')}</h3>;
            }
            if (line.startsWith('- ')) {
              return (
                <li key={idx} className="flex items-start gap-3 my-1.5 text-secondary">
                  <CheckCircle2 size={18} className="text-gold shrink-0 mt-1" />
                  <span>{line.replace('- **', '').replace('**:', ':').replace('- ', '')}</span>
                </li>
              );
            }
            if (!line.trim()) return null;
            return <p key={idx} className="text-secondary leading-relaxed">{line}</p>;
          })}
        </div>

        {/* Author Footer Card */}
        <div className="mt-16 p-8 rounded-2xl bg-surface border border-white/10 flex flex-col md:flex-row items-center gap-6 text-left">
          <img
            src="/hero-portrait.jpg"
            alt="Sudhir Baghel"
            className="w-20 h-20 rounded-full object-cover border-2 border-gold shrink-0 shadow-lg"
          />
          <div>
            <h3 className="font-display font-bold text-lg text-white">Written by Sudhir Baghel</h3>
            <p className="text-secondary text-sm leading-relaxed mt-1">
              B.Tech student in AI &amp; Machine Learning at TGPCET, Nagpur, and co-founder of EpicStudio. Passionate about building high-speed enterprise software and AI-assisted engineering tools.
            </p>
          </div>
        </div>
      </article>

      {/* Closing CTA */}
      <div className="mt-12">
        <ClosingCta />
      </div>
    </div>
  );
};
