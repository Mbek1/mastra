import { ArrowRight, ClipboardList, FolderOpen, LockKeyhole } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Applications() {
  return <div className="page-stack"><div className="page-title-row"><div><p className="eyebrow green-eyebrow">BID MANAGEMENT</p><h1>My applications</h1><p className="page-subtitle">Organise preparation and keep track of your tender activity.</p></div></div><div className="feature-preview"><div className="feature-preview-icon"><ClipboardList size={24} /></div><BadgeText /><h2>Your application workspace is coming next</h2><p>In the next milestone, you will be able to create a private tracking record for each tender, manage preparation checklists, record how you submitted and follow updates.</p><div className="feature-points"><span><FolderOpen size={16} /> Document checklist</span><span><LockKeyhole size={16} /> Private to your organisation</span><span><ArrowRight size={16} /> Applicant-reported progress</span></div><Link to="/tenders" className="button button-primary">Find an opportunity <ArrowRight size={16} /></Link></div></div>;
}
function BadgeText() { return <span className="coming-label">MILESTONE 2</span>; }
