import { FiSearch, FiAlertCircle } from 'react-icons/fi';
import { Input } from '../../../components/ui/FormField';
import SharedRowMenu from '../../../components/ui/RowMenu';
import { STATUS_PILL } from './payrollUtils';

/** Kebab-menu for payroll tables — delegates to the shared portaled RowMenu. */
export function RowMenu({ options }) {
  const items = (options || []).map((o) => ({ label: o.label, icon: o.icon, color: o.color, onClick: o.onClick }));
  return <SharedRowMenu items={items} />;
}

export function SearchBox({ value, onChange, placeholder }) {
  return (
    <div className="table-toolbar-search">
      <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} style={{ paddingLeft: 36, width: '100%' }} />
      <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }}><FiSearch size={15} /></div>
    </div>
  );
}

export function TableSkeleton({ cols = 7, rows = 6 }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <tbody>
        {Array.from({ length: rows }).map((_, i) => (
          <tr key={i}>{Array.from({ length: cols }).map((__, j) => (
            <td key={j} style={{ padding: '12px 16px' }}><div style={{ height: 14, backgroundColor: '#E2E8F0', borderRadius: 4, width: j === 1 ? '75%' : '55%' }} /></td>
          ))}</tr>
        ))}
      </tbody>
    </table>
  );
}

export function LoadError({ message, onRetry }) {
  return (
    <div style={{ padding: 24, textAlign: 'center', color: '#991B1B', backgroundColor: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 8 }}>
      <div style={{ marginBottom: 12 }}>{message}</div>
      <button className="btn btn-secondary" onClick={onRetry}>Try again</button>
    </div>
  );
}

export function FormBanner({ message, tone = 'error' }) {
  if (!message) return null;
  const warn = tone === 'warn';
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', padding: '10px 12px', backgroundColor: warn ? '#FFFBEB' : '#FEF2F2', border: `1px solid ${warn ? '#FDE68A' : '#FECACA'}`, borderRadius: 8, color: warn ? '#92400E' : '#991B1B', fontSize: '0.8rem', lineHeight: 1.5 }}>
      <FiAlertCircle size={15} style={{ marginTop: 2, flexShrink: 0 }} /> <span>{message}</span>
    </div>
  );
}

export function Pill({ text, bg, color }) {
  return <span style={{ padding: '3px 10px', borderRadius: 12, fontSize: '0.75rem', fontWeight: 600, backgroundColor: bg, color, whiteSpace: 'nowrap' }}>{text}</span>;
}

export function StatusPill({ status }) {
  const s = STATUS_PILL[status] || { bg: '#F1F5F9', color: '#475569', label: status };
  return <Pill text={s.label} bg={s.bg} color={s.color} />;
}
