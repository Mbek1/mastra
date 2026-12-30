import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X, ArrowDownUp, ListFilter } from 'lucide-react';
import TenderCard from '../components/TenderCard';
import Badge from '../components/Badge';
import type { Tender } from '../types';

export default function TenderList({ tenders, savedIds, onSave }: { tenders: Tender[]; savedIds: string[]; onSave: (id: string) => void }) {
  const [query, setQuery] = useState('');
  const [sector, setSector] = useState('All sectors');
  const [category, setCategory] = useState('All categories');
  const [province, setProvince] = useState('All provinces');
  const [sort, setSort] = useState('closing');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filtered = useMemo(() => {
    const result = tenders.filter((tender) => {
      const q = query.trim().toLowerCase();
      const matchesQuery = !q || [tender.title, tender.organisation, tender.reference, tender.category, tender.location].some((v) => v.toLowerCase().includes(q));
      return matchesQuery && (sector === 'All sectors' || tender.sector === sector) && (category === 'All categories' || tender.category === category) && (province === 'All provinces' || tender.province === province);
    });
    return result.sort((a,b) => sort === 'closing' ? a.closesAt.localeCompare(b.closesAt) : b.publishedAt.localeCompare(a.publishedAt));
  }, [tenders, query, sector, category, province, sort]);
  const clearFilters = () => { setQuery(''); setSector('All sectors'); setCategory('All categories'); setProvince('All provinces'); };
  return <div className="page-stack"><div className="page-title-row"><div><p className="eyebrow green-eyebrow">TENDER DIRECTORY</p><h1>Find opportunities</h1><p className="page-subtitle">Search tenders from government, parastatal and private organisations.</p></div><Badge tone="amber">Sample listings</Badge></div>
    <div className="search-panel"><div className="search-input-wrap"><Search size={19} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by keyword, organisation or reference..." aria-label="Search tenders" /><kbd>⌕</kbd></div><button className="button button-outline filter-toggle" onClick={() => setFiltersOpen(!filtersOpen)}><SlidersHorizontal size={16} /> Filters</button></div>
    <div className={`filter-panel ${filtersOpen ? 'filter-panel-open' : ''}`}><label>Sector<select value={sector} onChange={(e) => setSector(e.target.value)}><option>All sectors</option><option>Government</option><option>Parastatal</option><option>Private sector</option></select></label><label>Category<select value={category} onChange={(e) => setCategory(e.target.value)}><option>All categories</option>{Array.from(new Set(tenders.map((t) => t.category))).map((c) => <option key={c}>{c}</option>)}</select></label><label>Province<select value={province} onChange={(e) => setProvince(e.target.value)}><option>All provinces</option>{Array.from(new Set(tenders.map((t) => t.province))).map((p) => <option key={p}>{p}</option>)}</select></label><button className="clear-filters" onClick={clearFilters}><X size={14} /> Clear filters</button></div>
    <div className="results-heading"><div><strong>{filtered.length} opportunities</strong><span> matching your search</span></div><label className="sort-control"><ArrowDownUp size={15} /><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="closing">Closing soonest</option><option value="newest">Recently published</option></select></label></div>
    {filtered.length ? <div className="tender-list">{filtered.map((tender) => <TenderCard key={tender.id} tender={tender} saved={savedIds.includes(tender.id)} onSave={() => onSave(tender.id)} />)}</div> : <div className="empty-state"><div className="empty-icon"><ListFilter size={24} /></div><h3>No tenders match those filters</h3><p>Try a different keyword or clear one or more filters.</p><button className="button button-outline" onClick={clearFilters}>Clear filters</button></div>}
    <p className="data-disclaimer">Demo environment: listings are illustrative and are not verified live notices. Confirm every opportunity with its original source before preparing or submitting a bid.</p>
  </div>;
}
