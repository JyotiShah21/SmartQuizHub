import React from 'react';

const classMap = {
  DRAFT: 'badge-draft',
  READY_FOR_REVIEW: 'badge-ready',
  UNDER_REVIEW: 'badge-review',
  APPROVED: 'badge-approved',
  REJECTED: 'badge-rejected',
};

const labelMap = {
  DRAFT: 'Draft',
  READY_FOR_REVIEW: 'Ready for Review',
  UNDER_REVIEW: 'Under Review',
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
};

export default function StatusBadge({ status }) {
  return (
    <span className={`badge ${classMap[status] || 'badge-draft'}`}>
      {labelMap[status] || status}
    </span>
  );
}
