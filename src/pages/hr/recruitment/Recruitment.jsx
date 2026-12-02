import { useState } from 'react';
import Toast, { useToast } from '../../../components/ui/Toast';
import { useAnyPermission } from '../../../hooks/usePermission';
import { TabBar } from '../../procurement/shared/ProcUi';
import JobPostingsTab from './JobPostingsTab';
import CandidatesTab from './CandidatesTab';

export default function Recruitment() {
  const canSeeJobs = useAnyPermission('hr.jobposting.view');
  const canSeeCandidates = useAnyPermission('hr.candidate.view');
  const [chosenTab, setChosenTab] = useState('');
  const { toast, showToast, hideToast } = useToast();

  const tabs = [
    ...(canSeeJobs ? [{ id: 'jobPostings', label: 'Job Postings' }] : []),
    ...(canSeeCandidates ? [{ id: 'candidates', label: 'Candidates' }] : []),
  ];
  const activeTab = tabs.some((t) => t.id === chosenTab) ? chosenTab : tabs[0]?.id;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {toast && <Toast message={toast.message} type={toast.type} onClose={hideToast} />}

      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0F172A', margin: 0 }}>Recruitment</h1>
        <p style={{ color: '#64748B', fontSize: '0.85rem', margin: '2px 0 0 0' }}>
          Oversee recruitment activities, job postings, and candidate selection workflows
        </p>
      </div>

      <TabBar tabs={tabs} active={activeTab} onChange={setChosenTab} />

      {activeTab === 'jobPostings' && <JobPostingsTab showToast={showToast} />}
      {activeTab === 'candidates' && <CandidatesTab showToast={showToast} />}
      {!activeTab && <div style={{ padding: 24, color: '#94A3B8', textAlign: 'center' }}>You do not have access to job postings or candidates.</div>}
    </div>
  );
}
