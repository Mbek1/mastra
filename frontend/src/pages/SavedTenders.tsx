import { Bookmark, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import TenderCard from '../components/TenderCard';
import type { Tender } from '../types';

export default function SavedTenders({ tenders, savedIds, onSave }: { tenders: Tender[]; savedIds: string[]; onSave: (id: string) => void }) {
  const saved = tenders.filter((tender) => savedIds.includes(tender.id));
  return <div className="page-stack"><div className="page-title-row"><div><p className="eyebrow green-eyebrow">YOUR SHORTLIST</p><h1>Saved tenders</h1><p className="page-subtitle">Keep interesting opportunities together while you review them.</p></div></div>{saved.length ? <div className="tender-list">{saved.map((tender) => <TenderCard key={tender.id} tender={tender} saved onSave={() => onSave(tender.id)} />)}</div> : <div className="empty-state"><div className="empty-icon"><Bookmark size={24} /></div><h3>Your shortlist is empty</h3><p>Save tenders you want to review later. They will appear here on this device.</p><Link to="/tenders" className="button button-primary"><Search size={16} /> Browse opportunities</Link></div>}</div>;
}
