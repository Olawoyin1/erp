import {
  FiEdit2, FiSend, FiCheck, FiX, FiDownload, FiUnlock, FiLock, FiUpload, FiArchive, FiRefreshCw, FiRepeat, FiTrash2,
} from 'react-icons/fi';

export const STATUS_LABEL = {
  draft: 'Draft',
  under_review: 'Under Review',
  approved: 'Approved',
  checked_out: 'Checked Out',
  archived: 'Archived',
};

export const MODULE_LABEL = {
  hr: 'Human Resources',
  administration: 'Administration',
  hse: 'HSE',
  procurement: 'Procurement',
  quality: 'Quality',
  technical: 'Technical',
  finance: 'Finance',
  businessdev: 'Business Development',
};

export const ACCESS_LABEL = { all_staff: 'All Staff', department: 'Department', assigned: 'Assigned Employees' };

export const ACCESS_OPTIONS = [
  { value: 'all_staff', label: 'All Staff' },
  { value: 'department', label: 'Department' },
];

/** HR documents are only ever visible to who they are assigned to (owner's rule); there is no "All Staff" or
 * "Department" choice for them. */
export const HR_ACCESS_OPTIONS = [{ value: 'assigned', label: 'Assigned Employees' }];

export const PERMISSION_FOR = {
  edit: 'core.document.update',
  submit: 'core.document.update',
  approve: 'core.document.approve',
  reject: 'core.document.reject',
  download: 'core.document.view',
  checkout: 'core.document.checkout',
  checkin: 'core.document.checkin',
  uploadVersion: 'core.document.update',
  archive: 'core.document.archive',
  restore: 'core.document.restore',
  replace: 'core.document.update',
  delete: 'core.document.delete',
};

const ACTION = {
  edit: { label: 'Edit File', icon: FiEdit2 },
  submit: { label: 'Submit for Review', icon: FiSend },
  approve: { label: 'Approve File', icon: FiCheck, color: '#10B981' },
  reject: { label: 'Reject File', icon: FiX, color: '#DC2626' },
  download: { label: 'Download File', icon: FiDownload },
  checkout: { label: 'Check-Out File', icon: FiUnlock },
  checkin: { label: 'Check-In File', icon: FiLock },
  uploadVersion: { label: 'Upload New Version', icon: FiUpload },
  archive: { label: 'Archive File', icon: FiArchive },
  restore: { label: 'Restore File', icon: FiRefreshCw },
  replace: { label: 'Replace Document', icon: FiRepeat },
  delete: { label: 'Delete File', icon: FiTrash2, color: '#DC2626' },
  requestCheckout: { label: 'Request Check-Out', icon: FiUnlock },
  grantCheckout: { label: 'Grant Check-Out', icon: FiCheck, color: '#10B981' },
  declineCheckout: { label: 'Decline Check-Out', icon: FiX, color: '#DC2626' },
  withdrawCheckout: { label: 'Withdraw Request', icon: FiX },
  retrieve: { label: 'Retrieve', icon: FiX, color: '#DC2626' },
};

/** The status shown for a document; an approved one waiting for check-out permission says so. */
export const statusText = (doc) => (doc.status === 'approved' && doc.checkoutRequestedBy ? 'Check-Out Requested' : STATUS_LABEL[doc.status] || doc.status);

/**
 * HR documents: the HR Head of Department (`hr.document.manage`) decides on them and grants check-outs; anyone else
 * who can see an approved one asks for permission, and works on it once it has been granted to them.
 */
function hrActionKeys(doc, can, userId) {
  const manager = can('hr.document.manage');
  const may = (key) => manager || can(PERMISSION_FOR[key]);
  const mine = isCheckedOutBy(doc, userId);
  const own = isUploader(doc, userId);
  const asked = idOf(doc.checkoutRequestedBy);
  switch (doc.status) {
    case 'draft': return [...['edit', 'submit'].filter((k) => own || may(k)), 'download'];
    case 'under_review': return [...['approve', 'reject'].filter(may), 'download'];
    case 'approved': {
      let checkout = [];
      if (manager) checkout = asked ? ['grantCheckout', 'declineCheckout'] : ['checkout'];
      else if (asked && asked === userId) checkout = ['withdrawCheckout'];
      else if (!asked) checkout = ['requestCheckout'];
      return ['download', ...checkout, ...['uploadVersion', 'archive'].filter(may)];
    }
    case 'checked_out': return ['download', ...['checkin', 'uploadVersion'].filter((k) => mine || may(k))];
    case 'archived': return [...['restore'].filter(may), 'download'];
    default: return ['download'];
  }
}

const idOf = (ref) => (ref && typeof ref === 'object' ? ref._id : ref);

export const isUploader = (doc, userId) => !!userId && idOf(doc.uploadedBy) === userId;
export const isCheckedOutBy = (doc, userId) => !!userId && idOf(doc.checkedOutBy) === userId;

/**
 * The actions a document offers, by variant and state, filtered by what the caller may do.
 * `can(permissionKey)` is the permission check; `userId` is the signed-in user.
 */
export function documentActions(doc, { variant, can, userId, deleteLabel }) {
  let keys;
  const label = (key) => ({ key, ...ACTION[key], label: key === 'delete' && deleteLabel ? deleteLabel : ACTION[key].label });
  if (variant === 'controlled' && doc.module === 'hr') return hrActionKeys(doc, can, userId).map(label);
  if (variant === 'controlled') {
    const mine = isCheckedOutBy(doc, userId);
    switch (doc.status) {
      case 'draft': keys = ['edit', 'submit', 'download']; break;
      case 'under_review': keys = ['approve', 'reject', 'download']; break;
      case 'approved': keys = ['download', 'checkout', 'uploadVersion', 'archive']; break;
      case 'checked_out': keys = mine ? ['download', 'checkin', 'uploadVersion'] : ['download']; break;
      case 'archived': keys = ['restore', 'download']; break;
      default: keys = ['download'];
    }
  } else if (variant === 'library') {
    keys = ['replace', 'download', 'delete'];
  } else if (variant === 'plain') {
    const mayRetrieve = can(`${doc.module}.document.manage`) || can('core.document.archive');
    return ['download', ...(mayRetrieve ? ['retrieve'] : [])].map(label);
  } else {
    keys = ['download'];
  }
  return keys.filter((key) => can(PERMISSION_FOR[key])).map(label);
}
