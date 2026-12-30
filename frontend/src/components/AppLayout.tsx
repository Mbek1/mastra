import { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Bell, Building2, ChevronDown, CircleHelp, LayoutDashboard, ListFilter, Menu, Search, Settings2, Bookmark, ClipboardList, X } from 'lucide-react';

const navItems = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/tenders', label: 'Find tenders', icon: Search },
  { to: '/saved', label: 'Saved tenders', icon: Bookmark },
  { to: '/applications', label: 'My applications', icon: ClipboardList },
];

export default function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const pageTitle = location.pathname.startsWith('/tenders/') ? 'Tender details' : navItems.find((item) => item.to === location.pathname)?.label ?? 'Company profile';

  return (
    <div className="app-shell">
      {menuOpen && <button className="mobile-scrim" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand-row">
          <div className="brand-mark">M</div>
          <div><strong>mastra</strong><span>OPPORTUNITY NETWORK</span></div>
          <button className="mobile-close icon-button" onClick={() => setMenuOpen(false)} aria-label="Close navigation"><X size={18} /></button>
        </div>
        <div className="workspace-switcher">
          <div className="workspace-icon"><Building2 size={17} /></div>
          <div className="workspace-copy"><strong>My workspace</strong><span>Personal account</span></div>
          <ChevronDown size={15} className="muted-icon" />
        </div>
        <p className="nav-caption">WORKSPACE</p>
        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
              {label === 'Saved tenders' && <span className="nav-dot" />}
            </NavLink>
          ))}
        </nav>
        <p className="nav-caption nav-caption-bottom">ACCOUNT</p>
        <nav className="main-nav">
          <NavLink to="/company" onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><Building2 size={18} /><span>Company profile</span></NavLink>
          <button className="nav-link nav-link-disabled" type="button" disabled title="Coming in a later milestone"><CircleHelp size={18} /><span>Help & support</span><small>Soon</small></button>
          <button className="nav-link nav-link-disabled" type="button" disabled title="Coming in a later milestone"><Settings2 size={18} /><span>Settings</span><small>Soon</small></button>
        </nav>
        <div className="sidebar-bottom">
          <div className="upgrade-card"><div className="upgrade-icon"><ListFilter size={16} /></div><strong>Find your next opportunity</strong><p>Build your company profile to make tender matching more useful.</p><NavLink to="/company">Complete profile <span>→</span></NavLink></div>
          <div className="user-mini"><div className="avatar">TM</div><div><strong>Thabo Malama</strong><span>Personal account</span></div><ChevronDown size={15} /></div>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu icon-button" aria-label="Open navigation" onClick={() => setMenuOpen(true)}><Menu size={21} /></button>
          <div className="breadcrumbs"><span>Workspace</span><b>/</b><strong>{pageTitle}</strong></div>
          <div className="topbar-actions"><button className="header-search" type="button" onClick={() => navigate('/tenders')} aria-label="Search tenders"><Search size={16} /><span>Search tenders</span><kbd>↵</kbd></button><div className="icon-button notification-button" role="img" aria-label="Notifications are coming soon" title="Notifications coming soon"><Bell size={18} /><i /></div><div className="avatar avatar-small">TM</div></div>
        </header>
        <div className="page-content"><Outlet /></div>
        <footer className="app-footer"><span>© 2026 Mastra Technologies</span><span>Made for opportunity in Zambia <b>·</b> <a href="mailto:support@mastra.example">Contact support</a></span></footer>
      </main>
    </div>
  );
}
