import React from 'react';
import DocumentListPage from './DocumentListPage';
import { documentsApi } from '../../api';

const COLUMNS = [
  { key: 'referenceNumber', label: 'JPO No.' },
  { key: 'title', label: 'Subject' },
  { key: 'subjectCategory', label: 'Category' },
  { key: 'dateIssued', label: 'Date' },
  { key: 'issuingAuthority', label: 'Participating Orgs' },
];

export default function Jpos() {
  return (
    <DocumentListPage
      title="JPOs — Joint Procurement Orders"
      subtitle="Joint Procurement Orders issued by the department"
      pageTitle="JPOs"
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Documents' },
        { label: 'JPOs' },
      ]}
      columns={COLUMNS}
      fetchFn={documentsApi.getJpos}
    />
  );
}
