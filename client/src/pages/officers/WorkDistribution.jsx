import React from 'react';
import DocumentListPage from '../documents/DocumentListPage';
import { documentsApi } from '../../api';

const COLUMNS = [
  { key: 'title', label: 'Section / Unit' },
  { key: 'referenceNumber', label: 'Order No.' },
  { key: 'issuingAuthority', label: 'Issued By' },
  { key: 'dateIssued', label: 'Effective Date' },
];

export default function WorkDistribution() {
  return (
    <DocumentListPage
      title="Work Distribution"
      subtitle="Section-wise and officer-wise work distribution orders"
      pageTitle="Work Distribution"
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Officers' },
        { label: 'Work Distribution' },
      ]}
      columns={COLUMNS}
      fetchFn={documentsApi.getWorkDistribution}
    />
  );
}
