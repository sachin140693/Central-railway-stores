import React from 'react';
import DocumentListPage from './DocumentListPage';
import { documentsApi } from '../../api';

const COLUMNS = [
  { key: 'referenceNumber', label: 'Ref No.' },
  { key: 'title', label: 'Title' },
  { key: 'subjectCategory', label: 'Subject' },
  { key: 'dateIssued', label: 'Date' },
  { key: 'issuingAuthority', label: 'Issuing Authority' },
];

export default function Circulars() {
  return (
    <DocumentListPage
      title="Circulars"
      subtitle="Department circulars — filter by subject or date range"
      pageTitle="Circulars"
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Documents' },
        { label: 'Circulars' },
      ]}
      columns={COLUMNS}
      fetchFn={documentsApi.getCirculars}
    />
  );
}
