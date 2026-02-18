import React from 'react';
import DocumentListPage from '../documents/DocumentListPage';
import { documentsApi } from '../../api';

const COLUMNS = [
  { key: 'title', label: 'Meeting Subject' },
  { key: 'referenceNumber', label: 'Ref No.' },
  { key: 'subjectCategory', label: 'Category' },
  { key: 'dateIssued', label: 'Meeting Date' },
  { key: 'issuingAuthority', label: 'Chaired By' },
];

export default function MeetingMinutes() {
  return (
    <DocumentListPage
      title="Minutes of Meetings"
      subtitle="Chronological record of department meeting minutes"
      pageTitle="Minutes of Meetings"
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Meetings & Inspections' },
        { label: 'Minutes of Meetings' },
      ]}
      columns={COLUMNS}
      fetchFn={documentsApi.getMeetingMinutes}
    />
  );
}
