import React from 'react';
import Icon from '../components/Icon.jsx';
import TripCard from '../components/TripCard.jsx';
import { formatDate, money, summary, tripSpent, shortDate } from '../lib/data.js';

export function Heading({ eyebrow, title, sub, action }) {
  return <div className="section-heading">
    <div>
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
    {action}
  </div>;
}
export function Metric({ icon, label, value, secondary, tone = 'teal' }) {
  return <div className="metric-card">
    <div className={`metric-icon tone-${tone}`}><Icon name={icon} size={20} /></div>
    <div className="metric-label">{label}</div>
    <div className="metric-value">{value}</div>
    <div className="metric-secondary">{secondary}</div>
  </div>;
}
export function Empty({ icon = 'suitcase', title, text, action }) {
  return <div className="empty-state">
    <div className="empty-icon"><Icon name={icon} size={30} /></div>
    <h3>{title}</h3>
    <p>{text}</p>
    {action}
  </div>;
}
export default function Dashboard({ data, onAdd, onOpen, onEdit, onDelete, onFavorite, onGo, onAddActivity }) {
  const stats = summary(data);
  const upcoming = data.trips
    .filter(trip => trip.status === 'planned')
    .sort((first, second) => first.startDate.localeCompare(second.startDate));

  const dreamTrips = data.trips.filter(trip => trip.status === 'dream');
  const highlights = [...upcoming, ...dreamTrips].slice(0, 3);
  const next = upcoming[0] || data.trips[0];
  const progress = stats.budget > 0
    ? Math.min(100, Math.round((stats.spent / stats.budget) * 100))
    : 0;

  const nextActivities = next
    ? data.activities
        .filter(activity => activity.tripId === next.id)
        .sort((first, second) => (first.date + first.time).localeCompare(second.date + second.time))
        .slice(0, 3)
    : [];
  return <div className="page-content dashboard-page">
    <div className="welcome-row">
      <div>
        <p className="kicker">SENİN SEYAHAT KÖŞEN <span>✦</span></p>
        <h1>Yeni rotalara hazır mısın? <span className="heading-sun">☀</span></h1>
        <p>Hayal ettiğin yerler artık bir adım daha yakın.</p>
      </div>
      <button className="btn btn-primary top-add" onClick={onAdd}><Icon name="plus" size={19} /> Yeni seyahat</button>
    </div>
    <section className="hero-banner">
      <div className="hero-text">
        <span className="hero-kicker"><Icon name="sparkles" size={15} /> KEŞİF ZAMANI</span>
        <h2>Dünyada görülecek<br />çok <em>güzel yerler</em> var.</h2>
        <p>Hayalini kurduğun yolculuklar için ilk adım burada. Rotanı oluştur, anılarını biriktir.</p>
        <button className="hero-button" onClick={onAdd}>Haydi planlayalım <Icon name="arrowRight" size={18} /></button>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="hero-sun" />
        <div className="hero-cloud cloud-a" />
        <div className="hero-cloud cloud-b" />
        <div className="hero-mountain back" />
        <div className="hero-mountain front" />
        <div className="hero-hill" />
        <div className="hero-tent"><span /></div>
        <div className="hero-stars">✧</div>
      </div>
      <div className="hero-stamp">collect<br /><strong>moments</strong><span>✳</span></div>
    </section>
    <div className="metrics-grid">
      <Metric icon="globe" label="Toplam rota" value={stats.total.toString().padStart(2, '0')} secondary="Hayalini kurduğun tüm yerler" tone="teal" />
      <Metric icon="plane" label="Planlanan gezi" value={stats.planned.toString().padStart(2, '0')} secondary="Seni bekleyen maceralar" tone="blue" />
      <Metric icon="checkCircle"
        label="Tamamlanan"
        value={stats.visited.toString().padStart(2, '0')}
        secondary="Biriktirdiğin güzel anılar"
        tone="orange" />
      <Metric icon="heart" label="Hayalimdeki yerler" value={stats.dream.toString().padStart(2, '0')} secondary="Sıradaki keşifler" tone="pink" />
    </div>
    <div className="dashboard-lower">
      <div className="dashboard-main-col">
        <Heading eyebrow="KEŞFEDİLECEKLER" title="Sıradaki maceraların" sub="Yolculuk planlarını tek bir yerden yönet." action={<button className="text-link" onClick={() => onGo('trips')}>Tüm seyahatler <Icon name="arrowRight" size={16} /></button>} />
        {highlights.length ? <div className="trip-grid trip-dashboard-grid">{highlights.map(t => <TripCard key={t.id}
          trip={t}
          spent={tripSpent(data.expenses, t.id)}
          compact
          onOpen={onOpen}
          onEdit={onEdit}
          onDelete={onDelete}
          onFavorite={onFavorite} />)}</div> : <Empty title="Henüz seyahat eklenmedi" text="İlk seyahatini ekleyerek başlamaya ne dersin?" action={<button className="btn btn-primary" onClick={onAdd}>Seyahat ekle</button>} />}
      </div>
      <div className="dashboard-side-col">
        <div className="panel budget-panel">
          <div className="panel-heading">
            <span className="panel-mini-icon"><Icon name="wallet" size={18} /></span>
            <span>Bütçe görünümü</span>
            <button className="icon-button mini" onClick={() => onGo('budget')} title="Bütçeye git"><Icon name="arrowRight" size={17} /></button>
          </div>
          <div className="budget-big">{money(stats.spent)}</div>
          <p className="budget-caption">Toplam kayıtlı harcaman</p>
          <div className="progress-label">
            <span>Harcanan bütçe</span>
            <strong>%{progress}</strong>
          </div>
          <div className="progress-track"><div style={{ width: `${progress}%` }} className="progress-fill" /></div>
          <div className="budget-summary-row">
            <div>
              <small>Toplam plan</small>
              <strong>{money(stats.budget)}</strong>
            </div>
            <div>
              <small>Kalan</small>
              <strong>{money(stats.remaining)}</strong>
            </div>
          </div>
        </div>
        <div className="panel upcoming-panel">
          <div className="panel-heading">
            <span className="panel-mini-icon peach"><Icon name="calendar" size={18} /></span>
            <span>Sıradaki program</span>
            <button className="icon-button mini" onClick={() => onGo('planner')} title="Planlayıcıya git"><Icon name="arrowRight" size={17} /></button>
          </div>
          {nextActivities.length ? nextActivities.map(a => <div className="mini-activity" key={a.id}>
            <div className="mini-time">{a.time}</div>
            <div className="mini-line" />
            <div>
              <strong>{a.title}</strong>
              <span>{shortDate(a.date)} · {a.location || 'Konum belirtilmedi'}</span>
            </div>
          </div>) : <p className="subtle-copy">Henüz etkinlik yok. İlk programını oluştur!</p>}
          <button className="outline-wide" onClick={() => onAddActivity(next?.id)}><Icon name="plus" size={16} /> Etkinlik ekle</button>
        </div>
      </div>
    </div>
  </div>;
}
