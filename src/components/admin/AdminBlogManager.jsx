import React, { useState, useEffect } from 'react';
import { PlusCircle, Edit3, Trash2, CheckCircle, XCircle, Upload, Eye, Calendar, AlertCircle, Check } from 'lucide-react';
import { getBlogPosts, saveBlogCache, supabase, isLiveSupabase } from '../../lib/supabaseClient';

export const AdminBlogManager = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [actionStatus, setActionStatus] = useState({ type: '', msg: '' });

  // Form State
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [coverImageUrl, setCoverImageUrl] = useState('');
  const [published, setPublished] = useState(true);
  const [uploadingImg, setUploadingImg] = useState(false);
  const [editorTab, setEditorTab] = useState('write');

  const fetchAll = async () => {
    setLoading(true);
    const data = await getBlogPosts({ onlyPublished: false });
    setPosts(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleTitleChange = (val) => {
    setTitle(val);
    if (!editingPost) {
      const generated = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      setSlug(generated);
    }
  };

  const openAddModal = () => {
    setEditingPost(null);
    setTitle('');
    setSlug('');
    setExcerpt('');
    setContent('### Introduction\nWrite the introduction for your engineering article.\n\n### Architectural Insights\n- Key lesson learned from high-speed production deployment.');
    setCoverImageUrl('/workspace-setup.png');
    setPublished(true);
    setEditorTab('write');
    setModalOpen(true);
  };

  const openEditModal = (post) => {
    setEditingPost(post);
    setTitle(post.title || '');
    setSlug(post.slug || '');
    setExcerpt(post.excerpt || '');
    setContent(post.content || '');
    setCoverImageUrl(post.cover_image_url || '');
    setPublished(!!post.published);
    setEditorTab('write');
    setModalOpen(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImg(true);

    if (isLiveSupabase) {
      try {
        const fileExt = file.name.split('.').pop();
        const fileName = `blog_${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
        const filePath = `blog/${fileName}`;

        const { error: uploadErr } = await supabase.storage
          .from('media')
          .upload(filePath, file);

        if (!uploadErr) {
          const { data: publicUrlData } = supabase.storage
            .from('media')
            .getPublicUrl(filePath);
          if (publicUrlData?.publicUrl) {
            setCoverImageUrl(publicUrlData.publicUrl);
            setUploadingImg(false);
            return;
          }
        }
      } catch (_e) {}
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setCoverImageUrl(reader.result);
      setUploadingImg(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !slug.trim() || !excerpt.trim() || !content.trim()) return;

    const payload = {
      title,
      slug,
      excerpt,
      content,
      cover_image_url: coverImageUrl || '/workspace-setup.png',
      published,
      updated_at: new Date().toISOString(),
      created_at: editingPost ? editingPost.created_at : new Date().toISOString()
    };

    let updatedList = [...posts];

    if (editingPost) {
      if (isLiveSupabase) {
        try {
          await supabase.from('blog_posts').update(payload).eq('id', editingPost.id);
        } catch (_e) {}
      }
      updatedList = updatedList.map(p => p.id === editingPost.id ? { ...payload, id: editingPost.id } : p);
      setActionStatus({ type: 'success', msg: `Article "${title}" updated successfully.` });
    } else {
      const newId = `blog_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      const fullNewObj = { ...payload, id: newId };
      if (isLiveSupabase) {
        try {
          const { data } = await supabase.from('blog_posts').insert([fullNewObj]).select();
          if (data && data[0]) fullNewObj.id = data[0].id;
        } catch (_e) {}
      }
      updatedList = [fullNewObj, ...updatedList];
      setActionStatus({ type: 'success', msg: `Article "${title}" ${published ? 'published live!' : 'saved as draft.'}` });
    }

    setPosts(updatedList);
    saveBlogCache(updatedList);
    setModalOpen(false);
    setTimeout(() => setActionStatus({ type: '', msg: '' }), 4000);
  };

  const handleDelete = async (id) => {
    const target = posts.find(p => p.id === id);
    if (isLiveSupabase) {
      try {
        const { error } = await supabase.from('blog_posts').delete().eq('id', id);
        if (error) {
          console.error('Supabase delete error:', error);
          setActionStatus({ type: 'error', msg: `Database error: ${error.message}` });
          setTimeout(() => setActionStatus({ type: '', msg: '' }), 5000);
          return;
        }
      } catch (err) {
        console.error('Supabase delete exception:', err);
        setActionStatus({ type: 'error', msg: `Exception deleting article from database.` });
        setTimeout(() => setActionStatus({ type: '', msg: '' }), 5000);
        return;
      }
    }
    const filtered = posts.filter(p => p.id !== id);
    setPosts(filtered);
    saveBlogCache(filtered);
    setDeleteConfirmId(null);
    setActionStatus({ type: 'success', msg: `Article "${target?.title || 'Selected'}" deleted.` });
    setTimeout(() => setActionStatus({ type: '', msg: '' }), 4000);
  };

  return (
    <div className="admin-blog-manager">
      {/* Header & Add Button */}
      <div className="admin-box-header" style={{ marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 700, color: '#FFFFFF' }}>Blog &amp; Case Studies Management</h1>
          <p style={{ color: '#A3A3AD', fontSize: '0.9rem', marginTop: '4px' }}>
            Write technical articles and case studies. Published articles appear instantly on the /blog page.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="btn-pill-gold"
          style={{ padding: '12px 22px', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
        >
          <PlusCircle size={18} />
          <span>Add New Article</span>
        </button>
      </div>

      {/* Action Notification */}
      {actionStatus.msg && (
        <div style={{ padding: '16px', borderRadius: '12px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem', fontFamily: 'var(--font-display)', backgroundColor: actionStatus.type === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)', border: actionStatus.type === 'success' ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid rgba(239, 68, 68, 0.4)', color: actionStatus.type === 'success' ? '#34D399' : '#F87171' }}>
          <Check size={18} />
          <span>{actionStatus.msg}</span>
        </div>
      )}

      {/* Blog Posts Table Box */}
      <div className="admin-box" style={{ padding: 0 }}>
        <div className="admin-table-container" style={{ border: 'none' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Article Title &amp; Excerpt</th>
                <th>Slug</th>
                <th>Status</th>
                <th>Date</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} style={{ padding: '36px', textAlign: 'center', color: '#8E8E99' }}>Loading articles...</td>
                </tr>
              ) : posts.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ padding: '36px', textAlign: 'center', color: '#8E8E99' }}>No articles found. Click &quot;Add New Article&quot; to begin.</td>
                </tr>
              ) : (
                posts.map((post) => (
                  <tr key={post.id}>
                    <td style={{ maxWidth: '340px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                        <img src={post.cover_image_url} alt="" style={{ width: '52px', height: '52px', borderRadius: '10px', objectFit: 'cover', backgroundColor: '#1C1D24', border: '1px solid rgba(255,255,255,0.1)' }} />
                        <div style={{ overflow: 'hidden' }}>
                          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', color: '#FFFFFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{post.title}</div>
                          <div style={{ fontSize: '0.8rem', color: '#A3A3AD', marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{post.excerpt}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ color: '#8E8E99', fontFamily: 'monospace', fontSize: '0.82rem' }}>/{post.slug}</td>
                    <td>
                      {post.published ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '9999px', fontSize: '0.75rem', fontFamily: 'var(--font-display)', fontWeight: 600, backgroundColor: 'rgba(16, 185, 129, 0.18)', color: '#34D399', border: '1px solid rgba(16, 185, 129, 0.35)' }}>
                          <CheckCircle size={14} />
                          <span>Published</span>
                        </span>
                      ) : (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '9999px', fontSize: '0.75rem', fontFamily: 'var(--font-display)', fontWeight: 600, backgroundColor: 'rgba(255, 255, 255, 0.05)', color: '#8E8E99', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                          <XCircle size={14} />
                          <span>Draft</span>
                        </span>
                      )}
                    </td>
                    <td style={{ color: '#8E8E99', fontSize: '0.82rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Calendar size={14} />
                        <span>{new Date(post.created_at).toLocaleDateString()}</span>
                      </div>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
                        <button
                          onClick={() => openEditModal(post)}
                          style={{ padding: '8px', borderRadius: '8px', backgroundColor: 'rgba(255, 255, 255, 0.06)', color: '#A3A3AD', transition: 'color 0.2s' }}
                          title="Edit Article"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(post.id)}
                          style={{ padding: '8px', borderRadius: '8px', backgroundColor: 'rgba(239, 68, 68, 0.12)', color: '#F87171', transition: 'color 0.2s' }}
                          title="Delete Article"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="admin-modal-backdrop">
          <div className="admin-modal-card" style={{ maxWidth: '440px', borderColor: 'rgba(239, 68, 68, 0.4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#F87171', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', marginBottom: '12px' }}>
              <AlertCircle size={24} />
              <span>Confirm Deletion</span>
            </div>
            <p style={{ color: '#A3A3AD', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '24px' }}>
              Are you sure you want to delete this blog post? It will be removed immediately from the public blog section.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '12px' }}>
              <button
                onClick={() => setDeleteConfirmId(null)}
                style={{ padding: '10px 18px', borderRadius: '10px', backgroundColor: 'rgba(255, 255, 255, 0.1)', color: '#FFFFFF', fontSize: '0.85rem', fontFamily: 'var(--font-display)' }}
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                style={{ padding: '10px 18px', borderRadius: '10px', backgroundColor: '#EF4444', color: '#FFFFFF', fontSize: '0.85rem', fontFamily: 'var(--font-display)', fontWeight: 600 }}
              >
                Yes, Delete Article
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="admin-modal-backdrop">
          <div className="admin-modal-card">
            <div className="admin-box-header" style={{ marginBottom: '24px' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.35rem', color: '#FFFFFF' }}>
                {editingPost ? 'Edit Blog Article' : 'Write New Blog Article'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                style={{ padding: '6px', borderRadius: '8px', backgroundColor: 'rgba(255, 255, 255, 0.05)', color: '#8E8E99' }}
              >
                <XCircle size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                <div>
                  <label className="admin-label">Article Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Architecting Enterprise AI Systems"
                    value={title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    className="admin-input"
                  />
                </div>

                <div>
                  <label className="admin-label">URL Slug * (Auto-generated)</label>
                  <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#0E0F14', border: '1px solid #2A2A33', borderRadius: '10px', overflow: 'hidden' }}>
                    <span style={{ paddingLeft: '14px', color: '#8E8E99', fontSize: '0.85rem', fontFamily: 'monospace', userSelect: 'none' }}>/blog/</span>
                    <input
                      type="text"
                      required
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                      style={{ width: '100%', backgroundColor: 'transparent', border: 'none', padding: '12px 14px 12px 2px', color: '#FFFFFF', fontFamily: 'monospace', fontSize: '0.85rem', outline: 'none' }}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="admin-label">Cover Image Upload</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <label style={{ cursor: 'pointer', padding: '12px 16px', borderRadius: '10px', backgroundColor: 'rgba(255, 255, 255, 0.05)', border: '1px solid #2A2A33', fontSize: '0.8rem', color: '#A3A3AD', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap' }}>
                    <Upload size={16} style={{ color: '#E8B84B' }} />
                    <span>{uploadingImg ? 'Uploading...' : 'Choose Image'}</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
                  </label>
                  <input
                    type="text"
                    placeholder="Or enter URL (/workspace-setup.png)"
                    value={coverImageUrl}
                    onChange={(e) => setCoverImageUrl(e.target.value)}
                    className="admin-input"
                    style={{ fontSize: '0.8rem' }}
                  />
                </div>
              </div>

              {coverImageUrl && (
                <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: '#15151B', border: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <img src={coverImageUrl} alt="Cover Preview" style={{ width: '64px', height: '64px', borderRadius: '8px', objectFit: 'cover', backgroundColor: '#1C1D24', border: '1px solid rgba(255,255,255,0.1)' }} />
                  <span style={{ fontSize: '0.8rem', color: '#8E8E99', fontFamily: 'monospace' }}>{coverImageUrl}</span>
                </div>
              )}

              <div>
                <label className="admin-label">Short Excerpt (Article Card Preview) *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="A concise 1-2 sentence preview of the article content..."
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="admin-textarea"
                />
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <label className="admin-label" style={{ margin: 0 }}>Full Content (Markdown / Rich Text) *</label>
                  <div style={{ display: 'flex', borderRadius: '8px', backgroundColor: '#15151B', border: '1px solid #2A2A33', padding: '2px', fontSize: '0.78rem' }}>
                    <button
                      type="button"
                      onClick={() => setEditorTab('write')}
                      style={{ padding: '4px 12px', borderRadius: '6px', fontFamily: 'var(--font-display)', backgroundColor: editorTab === 'write' ? '#E8B84B' : 'transparent', color: editorTab === 'write' ? '#0A0A0D' : '#A3A3AD', fontWeight: editorTab === 'write' ? 700 : 400 }}
                    >
                      Write Markdown
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditorTab('preview')}
                      style={{ padding: '4px 12px', borderRadius: '6px', fontFamily: 'var(--font-display)', backgroundColor: editorTab === 'preview' ? '#E8B84B' : 'transparent', color: editorTab === 'preview' ? '#0A0A0D' : '#A3A3AD', fontWeight: editorTab === 'preview' ? 700 : 400, display: 'flex', alignItems: 'center', gap: '4px' }}
                    >
                      <Eye size={14} />
                      <span>Live Preview</span>
                    </button>
                  </div>
                </div>

                {editorTab === 'write' ? (
                  <textarea
                    required
                    rows={8}
                    placeholder="### Section Heading&#10;Write your deep dive technical article here using markdown formatting..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="admin-textarea"
                    style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}
                  />
                ) : (
                  <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#0E0F14', border: '1px solid #2A2A33', minHeight: '160px', maxHeight: '260px', overflowY: 'auto', fontSize: '0.9rem', color: '#A3A3AD' }}>
                    {content.split('\n').map((line, idx) => {
                      if (line.startsWith('### ')) return <h4 key={idx} style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#FFFFFF', fontSize: '1.05rem', margin: '12px 0 4px' }}>{line.replace('### ', '')}</h4>;
                      if (line.startsWith('- ')) return <li key={idx} style={{ marginLeft: '16px', listStyleType: 'disc', color: '#A3A3AD', fontSize: '0.85rem', margin: '4px 0' }}>{line.replace('- ', '')}</li>;
                      return <p key={idx} style={{ fontSize: '0.85rem', lineHeight: 1.6, margin: '4px 0' }}>{line}</p>;
                    })}
                  </div>
                )}
              </div>

              <div style={{ padding: '16px', borderRadius: '12px', backgroundColor: '#15151B', border: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.95rem', color: '#FFFFFF' }}>Publish Article Live</div>
                  <div style={{ fontSize: '0.8rem', color: '#8E8E99', marginTop: '2px' }}>When enabled, the article immediately becomes publicly visible on /blog and dynamic detail pages.</div>
                </div>
                <label style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={published}
                    onChange={(e) => setPublished(e.target.checked)}
                    style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
                  />
                  <div style={{ width: '48px', height: '26px', backgroundColor: published ? '#10B981' : '#2A2A33', borderRadius: '9999px', transition: 'background-color 0.2s', position: 'relative' }}>
                    <div style={{ width: '20px', height: '20px', backgroundColor: '#FFFFFF', borderRadius: '50%', position: 'absolute', top: '3px', left: published ? '25px' : '3px', transition: 'left 0.2s' }} />
                  </div>
                </label>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '12px', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  style={{ padding: '12px 20px', borderRadius: '10px', backgroundColor: 'rgba(255, 255, 255, 0.1)', color: '#FFFFFF', fontSize: '0.9rem', fontFamily: 'var(--font-display)' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploadingImg}
                  className="btn-pill-gold"
                  style={{ padding: '12px 26px', fontSize: '0.9rem' }}
                >
                  <span>{editingPost ? 'Save Article' : (published ? 'Publish Article Live' : 'Save as Draft')}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
