import { ArrowUpRight, CalendarDays, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Tender } from '../types';
import { formatDate } from '../lib/format';
import Badge from './Badge';
import SaveButton from './SaveButton';

export default function TenderCard({ tender, saved, onSave }: { tender: Tender; saved: boolean; onSave: () => void }) {
  return (
    <article className="tender-card">
      <div className="tender-card-top">
        <div className="tender-labels">
          <Badge tone={tender.sector === 'Government' ? 'blue' : tender.sector === 'Parastatal' ? 'green' : 'neutral'}>{tender.sector}</Badge>
          <Badge tone={tender.status === 'Closing soon' ? 'amber' : 'green'}>{tender.status}</Badge>
          <span className="demo-chip">Sample</span>
        </div>
        <SaveButton saved={saved} onClick={onSave} />
      </div>
      <div className="tender-card-content">
        <p className="eyebrow">{tender.reference} <span>·</span> {tender.category}</p>
        <h3><Link to={`/tenders/${tender.id}`}>{tender.title}</Link></h3>
        <p className="organisation-name">{tender.organisation}</p>
        <p className="tender-summary">{tender.summary}</p>
      </div>
      <div className="tender-card-footer">
        <span><MapPin size={14} />{tender.location}</span>
        <span><CalendarDays size={14} />Closes {formatDate(tender.closesAt)}</span>
        <Link className="text-link" to={`/tenders/${tender.id}`}>View details <ArrowUpRight size={15} /></Link>
      </div>
    </article>
  );
}
