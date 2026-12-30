import { ArrowRight, ArrowUpRight, CalendarClock, CheckCircle2, Clock3, FileSearch, Plus, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import TenderCard from '../components/TenderCard';
import Badge from '../components/Badge';
import type { Tender } from '../types';

export default function Dashboard({ tenders, savedIds, onSave }: { tenders: Tender[]; savedIds: string[]; onSave: (id: string) => void }) {
  const featured = tenders.slice(0, 2);
  const closingSoon = tenders.filter((tender) => tender.status === 'Closing soon').length;
  return (
    <div className="page-stack">
      <div className="welcome-row"><div><p className="eyebrow green-eyebrow">WEDNESDAY, 30 DECEMBER 2026</p><h1>Good afternoon, Thabo <span>✦</span></h1><p className="page-subtitle">Here’s what’s happening across your opportunities.</p></div><Link to="/tenders" className="button button-primary"><Plus size={17} /> Explore tenders</Link></div>
      <div className="notice-banner"><div className="notice-icon"><FileSearch size={18} /></div><div><strong>Welcome to the Mastra preview</strong><p>These are sample tender records for demonstration. Always verify a live notice with its issuing organisation before acting.</p></div><Badge tone="amber">Preview data</Badge></div>
      <section className="stats-grid" aria-label="Tender overview">
        <div className="stat-card"><div className="stat-top"><span>Open opportunities</span><div className="stat-icon stat-green"><FileSearch size={17} /></div></div><strong>{tenders.length.toString().padStart(2, '0')}</strong><div className="stat-foot"><span className="stat-note">Across all sectors</span><span className="stat-trend"><TrendingUp size={13} /> Discover</span></div></div>
        <div className="stat-card"><div className="stat-top"><span>Closing soon</span><div className="stat-icon stat-amber"><CalendarClock size={17} /></div></div><strong>{closingSoon.toString().padStart(2, '0')}</strong><div className="stat-foot"><span className="stat-note">Within 14 days</span><span className="stat-trend amber-text"><Clock3 size={13} /> Review dates</span></div></div>
        <div className="stat-card"><div className="stat-top"><span>Saved tenders</span><div className="stat-icon stat-blue"><CheckCircle2 size={17} /></div></div><strong>{savedIds.length.toString().padStart(2, '0')}</strong><div className="stat-foot"><span className="stat-note">In your shortlist</span><Link to="/saved" className="stat-link">View saved <ArrowUpRight size={13} /></Link></div></div>
        <div className="stat-card"><div className="stat-top"><span>Applications</span><div className="stat-icon stat-purple"><FileSearch size={17} /></div></div><strong>00</strong><div className="stat-foot"><span className="stat-note">Tracked by you</span><span className="stat-note">Not connected yet</span></div></div>
      </section>
      <section className="section-block"><div className="section-heading"><div><p className="eyebrow">CURATED FOR DISCOVERY</p><h2>Opportunities to explore</h2><p className="section-subtitle">A first look at opportunities across Zambia’s sectors.</p></div><Link className="text-link" to="/tenders">View all tenders <ArrowRight size={16} /></Link></div><div className="tender-grid">{featured.map((tender) => <TenderCard key={tender.id} tender={tender} saved={savedIds.includes(tender.id)} onSave={() => onSave(tender.id)} />)}</div></section>
      <section className="lower-grid"><div className="panel-card"><div className="panel-heading"><div><p className="eyebrow">YOUR WORKFLOW</p><h2>Application workspace</h2></div><Badge tone="neutral">Coming next</Badge></div><div className="empty-panel"><div className="empty-icon"><ClipboardIcon /></div><strong>Keep every bid organised</strong><p>Save an opportunity, then track your preparation, submission method and outcome in one place.</p><Link to="/applications" className="text-link">Explore application tracking <ArrowRight size={15} /></Link></div></div><div className="panel-card deadline-panel"><div className="panel-heading"><div><p className="eyebrow">DEADLINE WATCH</p><h2>Upcoming closing dates</h2></div><CalendarClock size={19} className="subtle-icon" /></div>{tenders.slice().sort((a,b) => a.closesAt.localeCompare(b.closesAt)).slice(0,3).map((tender) => <div className="deadline-row" key={tender.id}><div className="deadline-date"><strong>{new Date(tender.closesAt).getDate().toString().padStart(2,'0')}</strong><span>{new Date(tender.closesAt).toLocaleString('en', { month: 'short' })}</span></div><div className="deadline-copy"><strong>{tender.title}</strong><span>{tender.organisation}</span></div><Link to={`/tenders/${tender.id}`} aria-label={`View ${tender.title}`}><ArrowUpRight size={16} /></Link></div>)}</div></section>
    </div>
  );
}

function ClipboardIcon() { return <FileSearch size={22} />; }
