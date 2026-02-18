import React from 'react';
import DocumentListPage from './DocumentListPage';
import { documentsApi } from '../../api';

const COLUMNS = [
  { key: 'referenceNumber', label: 'Instruction No.' },
  { key: 'title', label: 'Title' },
  { key: 'subjectCategory', label: 'Subject' },
  { key: 'dateIssued', label: 'Date' },
];

export default function StoresInstructions() {
  return (
    <DocumentListPage
      title="Stores Instructions"
      subtitle="Indexed list of stores instruction documents"
      pageTitle="Stores Instructions"
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Documents' },
        { label: 'Stores Instructions' },
      ]}
      columns={COLUMNS}
      fetchFn={documentsApi.getStoresInstructions}
    />
  );
}
