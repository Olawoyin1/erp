import { useEffect, useState } from 'react';
import { FiCamera, FiFilter, FiSearch, FiUser, FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import Drawer from '../../../components/ui/Drawer';
import { Input, Textarea } from '../../../components/ui/FormField';
import { usePermission } from '../../../hooks/usePermission';
import { apiError } from '../../../services/apiHelpers';
import { projectService } from '../../../services/technical.service';
import { DataState, Field, FilterDrawer, FormBody, FormError, PrimaryButton, SecondaryButton } from '../../procurement/shared/ProcUi';
import { AttachField } from '../../procurement/shared/ProcExtras';
import { useDebouncedValue, useFetched } from '../shared/techHooks';
import { countFilters, fieldErrorsOf, formatDate } from '../shared/techUtils';

function UploadPhotoModal({ projectId, onClose, onSaved }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [files, setFiles] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [errors, setErrors] = useState({});

  const save = async () => {
    setError('');
    const next = {};
    if (!title.trim()) next.photoTitle = 'Enter a title for the photo';
    if (!files.length) next.file = 'Choose the photo to upload';
    setErrors(next);
    if (Object.keys(next).length) return;
    setBusy(true);
    const data = new FormData();
    data.append('file', files[0]);
    data.append('photoTitle', title.trim());
    if (description.trim()) data.append('detailedDescription', description.trim());
    try {
      await projectService.uploadImage(projectId, data);
      onSaved('Photo uploaded');
    } catch (err) {
      setError(apiError(err, 'The photo could not be uploaded'));
      setErrors(fieldErrorsOf(err?.response?.data?.error));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Drawer
      isOpen
      onClose={onClose}
      title="Upload Field Photo"
      subtitle="Store site photos for audit tracking"
      width="680px"
      footer={(
        <>
          <SecondaryButton onClick={onClose} disabled={busy}>Cancel</SecondaryButton>
          <PrimaryButton onClick={save} disabled={busy}>{busy ? 'Uploading…' : 'Upload Photo'}</PrimaryButton>
        </>
      )}
    >
      <FormBody onSubmit={(e) => e.preventDefault()}>
        <Field label="Photo title" required error={errors.photoTitle}><Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. EPC – Gas Processing Plant Upgrade" error={Boolean(errors.photoTitle)} /></Field>
        <Field label="Detailed description" error={errors.detailedDescription}><Textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What does the photo show?" /></Field>
        <Field label="Upload image" required error={errors.file}><AttachField files={files} onChange={setFiles} multiple={false} accept=".png,.jpg,.jpeg" hint="PNG, JPG, up to 50MB" disabled={busy} /></Field>
        <FormError message={error} />
      </FormBody>
    </Drawer>
  );
}

function Lightbox({ photos, index, onClose }) {
  const [current, setCurrent] = useState(index);
  const photo = photos[current];
  const hasPrev = current > 0;
  const hasNext = current < photos.length - 1;

  // Keyboard navigation
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev) setCurrent((i) => i - 1);
      if (e.key === 'ArrowRight' && hasNext) setCurrent((i) => i + 1);
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [hasPrev, hasNext, onClose]);

  // Prevent body scroll while lightbox is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 10000,
        backgroundColor: 'rgba(0,0,0,0.92)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
      }}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        style={{
          position: 'absolute', top: 20, right: 20,
          background: 'rgba(255,255,255,0.1)', border: 'none',
          borderRadius: '50%', width: 40, height: 40,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', color: '#fff', zIndex: 2,
        }}
      >
        <FiX size={20} />
      </button>

      {/* Counter */}
      <div style={{ position: 'absolute', top: 24, left: '50%', transform: 'translateX(-50%)', color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', letterSpacing: '0.08em' }}>
        {current + 1} / {photos.length}
      </div>

      {/* Prev */}
      {hasPrev && (
        <button
          onClick={(e) => { e.stopPropagation(); setCurrent((i) => i - 1); }}
          style={{
            position: 'absolute', left: 20, top: '50%', transform: 'translateY(-50%)',
            background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%',
            width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: '#fff', zIndex: 2,
          }}
        >
          <FiChevronLeft size={24} />
        </button>
      )}

      {/* Next */}
      {hasNext && (
        <button
          onClick={(e) => { e.stopPropagation(); setCurrent((i) => i + 1); }}
          style={{
            position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)',
            background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%',
            width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: '#fff', zIndex: 2,
          }}
        >
          <FiChevronRight size={24} />
        </button>
      )}

      {/* Image */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: '90vw', maxHeight: '90vh', gap: 16 }}
      >
        <img
          src={photo.url}
          alt={photo.photoTitle || photo.originalName}
          style={{
            maxWidth: '90vw',
            maxHeight: '70vh',
            objectFit: 'contain',
            borderRadius: 8,
            boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
          }}
        />

        {/* Caption */}
        <div style={{ textAlign: 'center', maxWidth: 560 }}>
          <div style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', marginBottom: 4 }}>
            {photo.photoTitle || photo.originalName}
          </div>
          {photo.detailedDescription && (
            <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.5, marginBottom: 8 }}>
              {photo.detailedDescription}
            </div>
          )}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 16, fontSize: '0.75rem', color: 'rgba(255,255,255,0.45)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <FiUser size={12} /> {photo.uploadedByName || '—'}
            </span>
            <span>{formatDate(photo.createdAt)}</span>
          </div>
        </div>
      </div>

      {/* Thumbnail strip */}
      {photos.length > 1 && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)',
            display: 'flex', gap: 8, maxWidth: '80vw', overflowX: 'auto',
            padding: '8px 4px',
          }}
        >
          {photos.map((p, i) => (
            <img
              key={p._id}
              src={p.url}
              alt={p.photoTitle || p.originalName}
              onClick={() => setCurrent(i)}
              style={{
                width: 56, height: 42, objectFit: 'cover', borderRadius: 4,
                cursor: 'pointer', flexShrink: 0,
                border: i === current ? '2px solid #fff' : '2px solid transparent',
                opacity: i === current ? 1 : 0.5,
                transition: 'opacity 0.15s, border-color 0.15s',
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ImagesTab({ project, refreshKey, showToast }) {
  const projectId = project._id;
  const canUpload = usePermission('technical.project.update') && project.status !== 'completed';
  const [searchText, setSearchText] = useState('');
  const q = useDebouncedValue(searchText.trim(), 400);
  const [filters, setFilters] = useState({ dateFrom: '', dateTo: '' });
  const [filterOpen, setFilterOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [localKey, setLocalKey] = useState(0);

  const images = useFetched(
    () => projectService.images(projectId, { ...(q ? { q } : {}), ...(filters.dateFrom ? { dateFrom: filters.dateFrom } : {}), ...(filters.dateTo ? { dateTo: filters.dateTo } : {}) }),
    `${projectId}|${q}|${filters.dateFrom}|${filters.dateTo}`,
    refreshKey + localKey,
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="card" style={{ padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ position: 'relative', width: 280, maxWidth: '100%' }}>
          <FiSearch size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
          <Input value={searchText} onChange={(e) => setSearchText(e.target.value)} placeholder="Search field snapshots..." style={{ paddingLeft: 36 }} />
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <SecondaryButton icon={<FiFilter size={15} />} onClick={() => setFilterOpen(true)}>Filter{countFilters(filters) ? ` (${countFilters(filters)})` : ''}</SecondaryButton>
          {canUpload && <PrimaryButton icon={<FiCamera size={15} />} onClick={() => setUploadOpen(true)}>Upload Photo</PrimaryButton>}
        </div>
      </div>

      <DataState loading={images.loading} error={images.error} empty={!images.data.length} emptyText="No field photos yet.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: 16 }}>
          {images.data.map((photo, idx) => (
            <div
              key={photo._id}
              className="card"
              style={{ overflow: 'hidden', padding: 0, cursor: photo.url ? 'pointer' : 'default' }}
              onClick={() => { if (photo.url) setLightboxIndex(idx); }}
            >
              {photo.url
                ? (
                  <div style={{ position: 'relative', overflow: 'hidden' }}>
                    <img
                      src={photo.url}
                      alt={photo.photoTitle || photo.originalName}
                      style={{ width: '100%', height: 150, objectFit: 'cover', display: 'block', transition: 'transform 0.2s' }}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.04)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
                    />
                    {/* Hover hint overlay */}
                    <div style={{
                      position: 'absolute', inset: 0,
                      background: 'linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 60%)',
                      opacity: 0,
                      transition: 'opacity 0.2s',
                      display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
                      paddingBottom: 10, fontSize: '0.72rem', color: '#fff', fontWeight: 600,
                      letterSpacing: '0.04em',
                    }}
                      onMouseEnter={(e) => { e.currentTarget.style.opacity = 1; }}
                      onMouseLeave={(e) => { e.currentTarget.style.opacity = 0; }}
                    >
                      Click to enlarge
                    </div>
                  </div>
                )
                : <div style={{ height: 150, background: '#F1F5F9' }} />}
              <div style={{ padding: 12 }}>
                <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#0F172A', marginBottom: 4 }}>{photo.photoTitle || photo.originalName}</div>
                {photo.detailedDescription && <div style={{ fontSize: '0.75rem', color: '#64748B', marginBottom: 8, lineHeight: 1.4 }}>{photo.detailedDescription}</div>}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#94A3B8', borderTop: '1px solid #F1F5F9', paddingTop: 8 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><FiUser size={12} /> {photo.uploadedByName || '—'}</span>
                  <span>{formatDate(photo.createdAt)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </DataState>

      <FilterDrawer
        isOpen={filterOpen}
        onClose={() => setFilterOpen(false)}
        title="Filter Photos"
        subtitle="Show photos uploaded in a date range."
        fields={[{ key: 'dateFrom', label: 'Uploaded from', type: 'date' }, { key: 'dateTo', label: 'Uploaded to', type: 'date' }]}
        values={filters}
        onApply={setFilters}
      />
      {uploadOpen && (
        <UploadPhotoModal
          projectId={projectId}
          onClose={() => setUploadOpen(false)}
          onSaved={(message) => { setUploadOpen(false); showToast(message, 'success'); setLocalKey((k) => k + 1); }}
        />
      )}
      {lightboxIndex !== null && images.data.length > 0 && (
        <Lightbox
          photos={images.data}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </div>
  );
}
