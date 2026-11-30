import { useState } from 'react';
import { FiPaperclip, FiDownload } from 'react-icons/fi';

const sizeText = (bytes) => (bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1)}MB` : `${Math.max(1, Math.round((bytes || 0) / 1024))}KB`);

/**
 * The "Attached documents" panel of a View drawer. `files`: [{ id, name, size, kind? }] (already normalised by the caller);
 * `download(file)` resolves with an error message or null. `kinds` maps a file kind to a small label.
 */
export function FileList({ title = 'Attached documents', files, download, kinds, empty = 'No documents attached.' }) {
  const [message, setMessage] = useState('');
  const [busyId, setBusyId] = useState('');

  const run = async (file) => {
    setBusyId(file.id);
    setMessage('');
    const problem = await download(file);
    setBusyId('');
    if (problem) setMessage(problem);
  };

  return (
    <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 10, padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ fontSize: '0.72rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>{title}</div>
      {files.length === 0 && <span style={{ fontSize: '0.84rem', color: '#94A3B8' }}>{empty}</span>}
      {files.map((file) => (
        <div key={file.id} style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#F8FAFC', borderRadius: 8, padding: '10px 14px', fontSize: '0.84rem', color: '#334155' }}>
          <FiPaperclip size={14} color="#64748B" />
          <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {file.name} ({sizeText(file.size)}){kinds && file.kind && kinds[file.kind] ? <span style={{ color: '#94A3B8' }}> • {kinds[file.kind]}</span> : null}
          </span>
          <button type="button" aria-label={`Download ${file.name}`} disabled={busyId === file.id} onClick={() => run(file)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#2563EB', display: 'flex' }}>
            <FiDownload size={16} />
          </button>
        </div>
      ))}
      {message && <span style={{ fontSize: '0.78rem', color: '#991B1B' }}>{message}</span>}
    </div>
  );
}

/** Header of a View drawer as designed: an icon beside the record's name, with the reference line under it. */
export function DrawerTitle({ icon, title, subtitle, tone = '#1D4ED8' }) {
  return (
    <span style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
      <span style={{ color: tone, display: 'flex', marginTop: 2 }}>{icon}</span>
      <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0F172A' }}>{title}</span>
        {subtitle && <span style={{ fontSize: '0.78rem', fontWeight: 400, color: '#94A3B8' }}>{subtitle}</span>}
      </span>
    </span>
  );
}

/** The grey full-width strip under the header: the status on the left, the record's actions on the right. */
export function DrawerStatusBar({ status, children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', background: '#F8FAFC', margin: '-24px -24px 0', padding: '14px 24px' }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.8rem', color: '#64748B' }}>{status ? <>Status: {status}</> : null}</span>
      <span style={{ display: 'inline-flex', gap: 8, flexWrap: 'wrap' }}>{children}</span>
    </div>
  );
}

/** The bordered two-column details card. */
export function DrawerDetails({ items }) {
  return (
    <div style={{ border: '1px solid #E2E8F0', borderRadius: 10, padding: 20, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px 24px' }}>
      {items.filter(Boolean).map(([label, value]) => (
        <div key={label} style={{ minWidth: 0 }}>
          <div style={{ fontSize: '0.7rem', color: '#64748B', textTransform: 'uppercase' }}>{label}</div>
          <div style={{ fontSize: '0.85rem', color: '#0F172A', marginTop: 4, wordBreak: 'break-word' }}>{value === '' || value == null ? '—' : value}</div>
        </div>
      ))}
    </div>
  );
}

