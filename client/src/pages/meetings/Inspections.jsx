import React from 'react';
import DocumentListPage from '../documents/DocumentListPage';
import { documentsApi } from '../../api';

const COLUMNS = [
  { key: 'title', label: 'Inspection Title' },
  { key: 'referenceNumber', label: 'Ref No.' },
  { key: 'subjectCategory', label: 'Type' },
  { key: 'issuingAuthority', label: 'Location' },
  { key: 'dateIssued', label: 'Date' },
];

export default function Inspections() {
  return (
    <DocumentListPage
      title="Inspections"
      subtitle="Reports and findings from departmental inspections"
      pageTitle="Inspections"
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Meetings & Inspections' },
        { label: 'Inspections' },
      ]}
      columns={COLUMNS}
      fetchFn={documentsApi.getInspections}
    />
  );
}
