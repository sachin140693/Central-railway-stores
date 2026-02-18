import React from 'react';
import DocumentListPage from './DocumentListPage';
import { documentsApi } from '../../api';

const COLUMNS = [
  { key: 'referenceNumber', label: 'Reference No.' },
  { key: 'title', label: 'Subject / Title' },
  { key: 'subjectCategory', label: 'Category' },
  { key: 'dateIssued', label: 'Date' },
  { key: 'issuingAuthority', label: 'Issued By' },
];

export default function RbInstructions() {
  return (
    <DocumentListPage
      title="Railway Board Instructions"
      subtitle="Instructions issued by the Railway Board"
      pageTitle="Railway Board Instructions"
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Documents' },
        { label: 'RB Instructions' },
      ]}
      columns={COLUMNS}
      fetchFn={documentsApi.getRbInstructions}
    />
  );
}
