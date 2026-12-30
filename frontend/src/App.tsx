import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import Dashboard from './pages/Dashboard';
import TenderList from './pages/TenderList';
import TenderDetail from './pages/TenderDetail';
import SavedTenders from './pages/SavedTenders';
import Applications from './pages/Applications';
import CompanyProfile from './pages/CompanyProfile';
import { sampleTenders } from './data/tenders';
import { getSavedTenderIds, saveTenderIds } from './lib/savedTenders';
import type { Tender } from './types';

export default function App() {
  const [savedIds, setSavedIds] = useState<string[]>(() => getSavedTenderIds());
  const [tenders] = useState<Tender[]>(sampleTenders);

  useEffect(() => saveTenderIds(savedIds), [savedIds]);

  const toggleSaved = (id: string) => {
    setSavedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Dashboard tenders={tenders} savedIds={savedIds} onSave={toggleSaved} />} />
        <Route path="tenders" element={<TenderList tenders={tenders} savedIds={savedIds} onSave={toggleSaved} />} />
        <Route path="tenders/:id" element={<TenderDetail tenders={tenders} savedIds={savedIds} onSave={toggleSaved} />} />
        <Route path="saved" element={<SavedTenders tenders={tenders} savedIds={savedIds} onSave={toggleSaved} />} />
        <Route path="applications" element={<Applications />} />
        <Route path="company" element={<CompanyProfile />} />
        <Route path="*" element={<div className="empty-state"><h2>Page not found</h2><p>The page you requested does not exist.</p></div>} />
      </Route>
    </Routes>
  );
}
