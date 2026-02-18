import React from 'react';
import DocumentListPage from '../documents/DocumentListPage';
import { documentsApi } from '../../api';

const COLUMNS = [
  { key: 'title', label: 'Officer / Subject' },
  { key: 'referenceNumber', label: 'Order No.' },
  { key: 'issuingAuthority', label: 'From → To' },
  { key: 'dateIssued', label: 'Order Date' },
];

export default function TransferOrders() {
  return (
    <DocumentListPage
      title="Posting & Transfer Orders"
      subtitle="Orders related to officer postings and transfers"
      pageTitle="Transfer Orders"
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Officers' },
        { label: 'Transfer Orders' },
      ]}
      columns={COLUMNS}
      fetchFn={documentsApi.getTransferOrders}
    />
  );
}
