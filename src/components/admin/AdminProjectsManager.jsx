import React, { useState, useEffect } from 'react';
import { PlusCircle, Edit3, Trash2, CheckCircle, XCircle, Upload, Eye, AlertCircle, Check } from 'lucide-react';
import { getProjects, saveProjectsCache, supabase, isLiveSupabase } from '../../lib/supabaseClient';

export const AdminProjectsManager = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [actionStatus, setActionStatus] = useState({ type: '', msg: '' });

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('E-commerce');
  const [tag, setTag] = useState('');
  const [description, setDescription] = useState('');
  const [detailContent, setDetailContent] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);
  const [editorTab, setEditorTab] = useState('write');

  const fetchAll = async () => {
    setLoading(true);
    const data = await getProjects();
    setProjects(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const openAddModal = () => {
    setEditingProject(null);
    setTitle('');
    setCategory('E-commerce');
    setTag('E-commerce Platform');
    setDescription('');
    setDetailContent('### Project Overview\nWrite a compelling overview of what this project accomplished.\n\n### Key Features\n- **Feature 1**: Description of key technical achievement.\n- **Feature 2**: Description of performance or UI metric.');
    setThumbnailUrl('/project-kharwade.png');
    setIsFeatured(false);
    setEditorTab('write');
    setModalOpen(true);
  };

  const openEditModal = (proj) => {
    setEditingProject(proj);
    setTitle(proj.title || '');
    setCategory(proj.category || 'E-commerce');
    setTag(proj.tag || '');
    setDescription(proj.description || '');
    setDetailContent(proj.detail_content || '');
    setThumbnailUrl(proj.thumbnail_url || '');
    setIsFeatured(!!proj.is_featured);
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
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
        const filePath = `projects/${fileName}`;

        const { error: uploadErr } = await supabase.storage
          .from('media')
          .upload(filePath, file);

        if (!uploadErr) {
          const { data: publicUrlData } = supabase.storage
            .from('media')
            .getPublicUrl(filePath);
          if (publicUrlData?.publicUrl) {
            setThumbnailUrl(publicUrlData.publicUrl);
            setUploadingImg(false);
            return;
          }
        }
      } catch (_e) {}
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setThumbnailUrl(reader.result);
      setUploadingImg(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const payload = {
      title,
      category,
      tag,
      description,
      thumbnail_url: thumbnailUrl || '/project-kharwade.png',
      detail_content: detailContent,
      is_featured: isFeatured,
      created_at: editingProject ? editingProject.created_at : new Date().toISOString()
    };

    let updatedList = [...projects];

    if (editingProject) {
      if (isLiveSupabase) {
        try {
          await supabase.from('projects').update(payload).eq('id', editingProject.id);
        } catch (_e) {}
      }
      updatedList = updatedList.map(p => p.id === editingProject.id ? { ...payload, id: editingProject.id } : p);
      setActionStatus({ type: 'success', msg: `Project "${title}" updated successfully.` });
    } else {
      const newId = `proj_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      const fullNewObj = { ...payload, id: newId };
      if (isLiveSupabase) {
        try {
          const { data } = await supabase.from('projects').insert([fullNewObj]).select();
          if (data && data[0]) fullNewObj.id = data[0].id;
        } catch (_e) {}
      }
      updatedList = [fullNewObj, ...updatedList];
      setActionStatus({ type: 'success', msg: `Project "${title}" created and published live!` });
    }

    setProjects(updatedList);
    saveProjectsCache(updatedList);
    setModalOpen(false);
    setTimeout(() => setActionStatus({ type: '', msg: '' }), 4000);
  };

  const handleDelete = async (id) => {
    const target = projects.find(p => p.id === id);
    if (isLiveSupabase) {
      try {
        const { error } = await supabase.from('projects').delete().eq('id', id);
        if (error) {
          console.error('Supabase delete error:', error);
          setActionStatus({ type: 'error', msg: `Database error: ${error.message}` });
          setTimeout(() => setActionStatus({ type: '', msg: '' }), 5000);
          return;
        }
      } catch (err) {
        console.error('Supabase delete exception:', err);
        setActionStatus({ type: 'error', msg: `Exception deleting project from database.` });
        setTimeout(() => setActionStatus({ type: '', msg: '' }), 5000);
        return;
      }
    }
    const filtered = projects.filter(p => p.id !== id);
    setProjects(filtered);
    saveProjectsCache(filtered);
    setDeleteConfirmId(null);
    setActionStatus({ type: 'success', msg: `Project "${target?.title || 'Selected'}" deleted.` });
    setTimeout(() => setActionStatus({ type: '', msg: '' }), 4000);
  };

  return (
    <div className="admin-projects-manager">
      {/* Header & Add Button */}
      <div className="admin-box-header" style={{ marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 700, color: '#FFFFFF' }}>Portfolio Projects Management</h1>
          <p style={{ color: '#A3A3AD', fontSize: '0.9rem', marginTop: '4px' }}>
            Create, edit, or remove work showcased on the Homepage and Portfolio page.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="btn-pill-gold"
          style={{ padding: '12px 22px', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
        >
          <PlusCircle size={18} />
          <span>Add New Project</span>
        </button>
      </div>

      {/* Action Notification */}
      {actionStatus.msg && (
        <div style={{ padding: '16px', borderRadius: '12px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem', fontFamily: 'var(--font-display)', backgroundColor: actionStatus.type === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)', border: actionStatus.type === 'success' ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid rgba(239, 68, 68, 0.4)', color: actionStatus.type === 'success' ? '#34D399' : '#F87171' }}>
          <Check size={18} />
          <span>{actionStatus.msg}</span>
        </div>
      )}

      {/* Projects Table Box */}
      <div className="admin-box" style={{ padding: 0 }}>
        <div className="admin-table-container" style={{ border: 'none' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Project Title &amp; Tag</th>
                <th>Category</th>
                <th>Homepage Featured</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={4} style={{ padding: '36px', textAlign: 'center', color: '#8E8E99' }}>Loading projects...</td>
                </tr>
              ) : projects.length === 0 ? (
                <tr>
                  <td colSpan={4} style={{ padding: '36px', textAlign: 'center', color: '#8E8E99' }}>No projects found. Click &quot;Add New Project&quot; to begin.</td>
                </tr>
              ) : (
                projects.map((proj) => (
                  <tr key={proj.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                        <img src={proj.thumbnail_url} alt="" style={{ width: '52px', height: '52px', borderRadius: '10px', objectFit: 'cover', backgroundColor: '#1C1D24', border: '1px solid rgba(255,255,255,0.1)' }} />
                        <div>
                          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', color: '#FFFFFF' }}>{proj.title}</div>
                          <div style={{ fontSize: '0.8rem', color: '#E8B84B', fontFamily: 'var(--font-display)', marginTop: '2px' }}>{proj.tag}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ color: '#A3A3AD', fontFamily: 'var(--font-display)', fontSize: '0.88rem' }}>{proj.category}</td>
                    <td>
                      {proj.is_featured ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '9999px', fontSize: '0.75rem', fontFamily: 'var(--font-display)', fontWeight: 600, backgroundColor: 'rgba(232, 184, 75, 0.18)', color: '#E8B84B', border: '1px solid rgba(232, 184, 75, 0.35)' }}>
                          <CheckCircle size={14} />
                          <span>Featured</span>
                        </span>
                      ) : (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '9999px', fontSize: '0.75rem', fontFamily: 'var(--font-display)', fontWeight: 600, backgroundColor: 'rgba(255, 255, 255, 0.05)', color: '#8E8E99', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                          <XCircle size={14} />
                          <span>Standard</span>
                        </span>
                      )}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
                        <button
                          onClick={() => openEditModal(proj)}
                          style={{ padding: '8px', borderRadius: '8px', backgroundColor: 'rgba(255, 255, 255, 0.06)', color: '#A3A3AD', transition: 'color 0.2s' }}
                          title="Edit Project"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(proj.id)}
                          style={{ padding: '8px', borderRadius: '8px', backgroundColor: 'rgba(239, 68, 68, 0.12)', color: '#F87171', transition: 'color 0.2s' }}
                          title="Delete Project"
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
              Are you sure you want to delete this project? It will be removed immediately from the Homepage and Portfolio page.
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
                Yes, Delete Project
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
                {editingProject ? 'Edit Portfolio Project' : 'Add New Portfolio Project'}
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
                  <label className="admin-label">Project Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kharwade Jewellers"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="admin-input"
                  />
                </div>

                <div>
                  <label className="admin-label">Category Filter *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="admin-select"
                  >
                    <option value="E-commerce">E-commerce</option>
                    <option value="Enterprise Software">Enterprise Software</option>
                    <option value="Hospitality">Hospitality</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                <div>
                  <label className="admin-label">Tagline / Subtitle *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. E-commerce Platform"
                    value={tag}
                    onChange={(e) => setTag(e.target.value)}
                    className="admin-input"
                  />
                </div>

                <div>
                  <label className="admin-label">Thumbnail Image Upload</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <label style={{ cursor: 'pointer', padding: '12px 16px', borderRadius: '10px', backgroundColor: 'rgba(255, 255, 255, 0.05)', border: '1px solid #2A2A33', fontSize: '0.8rem', color: '#A3A3AD', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap' }}>
                      <Upload size={16} style={{ color: '#E8B84B' }} />
                      <span>{uploadingImg ? 'Uploading...' : 'Choose File'}</span>
                      <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
                    </label>
                    <input
                      type="text"
                      placeholder="Or enter URL (/project-kharwade.png)"
                      value={thumbnailUrl}
                      onChange={(e) => setThumbnailUrl(e.target.value)}
                      className="admin-input"
                      style={{ fontSize: '0.8rem' }}
                    />
                  </div>
                </div>
              </div>

              {thumbnailUrl && (
                <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: '#15151B', border: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <img src={thumbnailUrl} alt="Thumbnail Preview" style={{ width: '64px', height: '64px', borderRadius: '8px', objectFit: 'cover', backgroundColor: '#1C1D24', border: '1px solid rgba(255,255,255,0.1)' }} />
                  <span style={{ fontSize: '0.8rem', color: '#8E8E99', fontFamily: 'monospace' }}>{thumbnailUrl}</span>
                </div>
              )}

              <div>
                <label className="admin-label">Short Description (Card Summary) *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="A concise summary of the project shown on the card..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="admin-textarea"
                />
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <label className="admin-label" style={{ margin: 0 }}>Detail Content (Markdown / Rich Text) *</label>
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
                    rows={6}
                    placeholder="### Project Overview&#10;Explain background...&#10;&#10;### Key Features&#10;- Feature 1&#10;- Feature 2"
                    value={detailContent}
                    onChange={(e) => setDetailContent(e.target.value)}
                    className="admin-textarea"
                    style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}
                  />
                ) : (
                  <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#0E0F14', border: '1px solid #2A2A33', minHeight: '140px', maxHeight: '220px', overflowY: 'auto', fontSize: '0.9rem', color: '#A3A3AD' }}>
                    {detailContent.split('\n').map((line, idx) => {
                      if (line.startsWith('### ')) return <h4 key={idx} style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#FFFFFF', fontSize: '1.05rem', margin: '12px 0 4px' }}>{line.replace('### ', '')}</h4>;
                      if (line.startsWith('- ')) return <li key={idx} style={{ marginLeft: '16px', listStyleType: 'disc', color: '#A3A3AD', fontSize: '0.85rem', margin: '4px 0' }}>{line.replace('- ', '')}</li>;
                      return <p key={idx} style={{ fontSize: '0.85rem', lineHeight: 1.6, margin: '4px 0' }}>{line}</p>;
                    })}
                  </div>
                )}
              </div>

              <div style={{ padding: '16px', borderRadius: '12px', backgroundColor: '#15151B', border: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.95rem', color: '#FFFFFF' }}>Featured on Homepage</div>
                  <div style={{ fontSize: '0.8rem', color: '#8E8E99', marginTop: '2px' }}>When enabled, this project appears in the 3-card Featured Projects grid on the home page.</div>
                </div>
                <label style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
                  />
                  <div style={{ width: '48px', height: '26px', backgroundColor: isFeatured ? '#E8B84B' : '#2A2A33', borderRadius: '9999px', transition: 'background-color 0.2s', position: 'relative' }}>
                    <div style={{ width: '20px', height: '20px', backgroundColor: '#FFFFFF', borderRadius: '50%', position: 'absolute', top: '3px', left: isFeatured ? '25px' : '3px', transition: 'left 0.2s' }} />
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
                  <span>{editingProject ? 'Save Changes' : 'Publish Project Live'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
