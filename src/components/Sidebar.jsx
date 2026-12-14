import React from 'react';
import Icon from './Icon.jsx';
const NAV = [['dashboard', 'home', 'Genel Bakış'], ['trips', 'suitcase', 'Seyahatlerim'], ['planner', 'route', 'Rota Planlayıcı'], ['budget', 'wallet', 'Bütçe Takibi'], ['insights', 'chart', 'İstatistikler']];
export default function Sidebar({ active, onNavigate, mobileOpen, onClose, data, onAdd }) {
  const completed = data.trips.filter(t => t.status === 'visited').length;
  const total = data.trips.length;
  return <>
    {mobileOpen && <button aria-label="Menüyü kapat" className="mobile-overlay" onClick={onClose} />}
    <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="brand"
        onClick={() => onNavigate('dashboard')}
        role="button"
        tabIndex="0"
        onKeyDown={e => e.key === 'Enter' && onNavigate('dashboard')}>
        <div className="brand-mark"><Icon name="compass" size={24} /></div>
        <div>
          <div className="brand-name">wander<span>list.</span></div>
          <span className="brand-tagline">Keşfet. Planla. Hatırla.</span>
        </div>
        <button className="sidebar-close" aria-label="Menüyü kapat" onClick={onClose}><Icon name="close" size={20} /></button>
      </div>
      <div className="sidebar-group-title">ÇALIŞMA ALANIN</div>
      <nav className="side-nav" aria-label="Ana menü">{NAV.map(([key, icon, label]) => <button type="button" key={key} className={`nav-link ${active === key ? 'active' : ''}`} onClick={() => onNavigate(key)}>
        <Icon name={icon} size={19} />
        <span>{label}</span>
        {active === key && <span className="nav-active-dot" />}
      </button>)}</nav>
      <div className="sidebar-group-title second">DİĞER</div>
      <nav className="side-nav"><button type="button" className={`nav-link ${active === 'settings' ? 'active' : ''}`} onClick={() => onNavigate('settings')}>
        <Icon name="settings" size={19} />
        <span>Ayarlar & Veriler</span>
      </button></nav>
      <div className="sidebar-spacer" />
      <div className="side-promo">
        <span className="promo-icon"><Icon name="sparkles" size={20} /></span>
        <strong>Hayallerine bir adım daha yakın!</strong>
        <p>Her yeni rota, anlatacak başka bir hikâye.</p>
        <button onClick={onAdd}>Yeni seyahat <Icon name="arrowRight" size={16} /></button>
      </div>
      <div className="sidebar-bottom">
        <div className="profile-avatar">W</div>
        <div>
          <strong>Gezgin profili</strong>
          <span>{total} seyahat · {completed} tamamlandı</span>
        </div>
        <Icon name="chevronRight" size={17} />
      </div>
    </aside>
  </>;
}
