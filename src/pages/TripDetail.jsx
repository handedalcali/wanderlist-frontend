import React, { useState } from 'react';
import Icon from '../components/Icon.jsx';
import DestinationImage from '../components/DestinationImage.jsx';
import { ActivityRows } from './PlannerPage.jsx';
import { formatDate, money, tripTotals, daysBetween, daysForTrip } from '../lib/data.js';
import { STATUSES, EXPENSE_CATEGORIES } from '../interfaces/models.js';
import { Empty } from './Dashboard.jsx';
export default function TripDetail({ data, trip, onBack, onEdit, onDelete, onFavorite, onSetStatus, onAddActivity, onEditActivity, onDeleteActivity, onToggleActivity, onAddExpense, onEditExpense, onDeleteExpense }) {
  const [tab, setTab] = useState('plan');
  const totals = tripTotals(data, trip.id);
  const activities = data.activities.filter(a => a.tripId === trip.id).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const expenses = data.expenses.filter(e => e.tripId === trip.id).sort((a, b) => b.date.localeCompare(a.date));
  const dates = daysForTrip(trip).filter(d => activities.some(a => a.date === d));
  return <div className="page-content detail-page">
    <button className="back-link" onClick={onBack}><Icon name="arrowLeft" size={17} /> Tüm seyahatlere dön</button>
    <div className="detail-hero">
      <DestinationImage cover={trip.cover} alt={`${trip.city}, ${trip.country} manzarası`} loading="eager" />
      <div className="detail-gradient" />
      <div className="detail-info">
        <span className={`detail-chip status-${trip.status}`}>{STATUSES[trip.status]}</span>
        <div className="detail-location"><Icon name="pin" size={16} />{trip.city}, {trip.country}</div>
        <h1>{trip.title}</h1>
        <p><Icon name="calendar" size={17} />{formatDate(trip.startDate)} – {formatDate(trip.endDate)} <span>·</span> {daysBetween(trip.startDate, trip.endDate)} gün</p>
      </div>
      <div className="detail-hero-actions">
        <button aria-label="Favoriyi değiştir" className={`detail-round ${trip.favorite ? 'fav' : ''}`} onClick={() => onFavorite(trip.id)}><Icon name="heart" size={20} filled={trip.favorite} /></button>
        <button className="detail-round" aria-label="Seyahati düzenle" onClick={() => onEdit(trip)}><Icon name="edit" size={20} /></button>
        <button className="detail-round" aria-label="Seyahati sil" onClick={() => onDelete(trip)}><Icon name="trash" size={20} /></button>
      </div>
    </div>
    <div className="detail-meta">
      <div>
        <span>SEYAHAT DURUMU</span>
        <select aria-label="Seyahat durumu" value={trip.status} onChange={e => onSetStatus(trip.id, e.target.value)}>{Object.entries(STATUSES).map(([v, n]) => <option value={v} key={v}>{n}</option>)}</select>
      </div>
      <div>
        <span>TOPLAM BÜTÇE</span>
        <strong>{money(trip.budget)}</strong>
      </div>
      <div>
        <span>HARCANAN</span>
        <strong>{money(totals.spent)}</strong>
      </div>
      <div>
        <span>ETKİNLİKLER</span>
        <strong>{activities.length} plan</strong>
      </div>
    </div>
    <div className="detail-content">
      <div className="detail-left">
        <div className="detail-tabs">
          <button onClick={() => setTab('plan')} className={tab === 'plan' ? 'active' : ''}><Icon name="route" size={17} /> Gezi programı</button>
          <button onClick={() => setTab('expenses')} className={tab === 'expenses' ? 'active' : ''}><Icon name="wallet" size={17} /> Harcamalar</button>
          <button onClick={() => setTab('notes')} className={tab === 'notes' ? 'active' : ''}><Icon name="list" size={17} /> Seyahat notları</button>
        </div>
        {tab === 'plan' && <div className="panel detail-panel">
          <div className="panel-headline">
            <div>
              <h3>Gün gün planım</h3>
              <p>Her anı kendi ritminde planla.</p>
            </div>
            <button className="btn btn-soft" onClick={() => onAddActivity(trip.id)}><Icon name="plus" size={17} /> Etkinlik</button>
          </div>
          {dates.length ? dates.map((d, i) => <div className="detail-day" key={d}>
            <div className="detail-day-title">
              <span className="day-square">{i + 1}</span>
              <strong>{formatDate(d)}</strong>
              <small>{activities.filter(a => a.date === d).length} etkinlik</small>
            </div>
            <ActivityRows items={activities.filter(a => a.date === d)} onEdit={onEditActivity} onDelete={onDeleteActivity} onToggle={onToggleActivity} />
          </div>) : <Empty icon="calendar" title="Henüz etkinlik yok" text="Seyahatin için ilk etkinliği ekle." action={<button className="btn btn-soft" onClick={() => onAddActivity(trip.id)}>Etkinlik ekle</button>} />}
        </div>}
        {tab === 'expenses' && <div className="panel detail-panel">
          <div className="panel-headline">
            <div>
              <h3>Seyahat harcamaları</h3>
              <p>Bütçe kontrolü senin elinde.</p>
            </div>
            <button className="btn btn-soft" onClick={() => onAddExpense(trip.id)}><Icon name="plus" size={17} /> Harcama</button>
          </div>
          {expenses.length ? expenses.map(e => <div className="detail-expense" key={e.id}>
            <div className="expense-circle"><Icon name="wallet" size={18} /></div>
            <div className="expense-label">
              <strong>{e.title}</strong>
              <small>{EXPENSE_CATEGORIES[e.category]} · {formatDate(e.date)}</small>
            </div>
            <strong>{money(e.amount)}</strong>
            <button aria-label="Harcamayı düzenle" onClick={() => onEditExpense(e)}><Icon name="edit" size={17} /></button>
            <button aria-label="Harcamayı sil" onClick={() => onDeleteExpense(e)}><Icon name="trash" size={17} /></button>
          </div>) : <Empty icon="wallet" title="Harcama yok" text="İlk harcamayı ekleyerek bütçeni takip etmeye başla." action={<button className="btn btn-soft" onClick={() => onAddExpense(trip.id)}>Harcama ekle</button>} />}
        </div>}
        {tab === 'notes' && <div className="panel detail-panel notes-panel">
          <h3>Yolculuk notlarım</h3>
          <p>{trip.notes || 'Henüz not yazılmadı.'}</p>
          <button className="btn btn-soft" onClick={() => onEdit(trip)}><Icon name="edit" size={17} /> Notları düzenle</button>
        </div>}
      </div>
      <aside className="detail-right">
        <div className="panel detail-budget">
          <div className="panel-heading">
            <span className="panel-mini-icon"><Icon name="wallet" size={18} /></span>
            <span>Bütçe özeti</span>
          </div>
          <div className="detail-budget-amount">
            {money(totals.spent)}
            <small>harcandı</small>
          </div>
          <div className="progress-track"><div className={`progress-fill ${totals.percent > 100 ? 'over-budget' : ''}`} style={{ width: `${Math.min(100, totals.percent)}%` }} /></div>
          <div className="detail-budgets">
            <span>Toplam bütçe <strong>{money(totals.budget)}</strong></span>
            <span>Kalan <strong className={totals.remaining < 0 ? 'negative' : ''}>{money(totals.remaining)}</strong></span>
          </div>
        </div>
        <div className="note-tip">
          <Icon name="sparkles" size={23} />
          <strong>Bu hikâye senin.</strong>
          <p>En iyi yolculuklar, küçük bir hayalle başlar. Bir sonraki adımı bugün planla!</p>
        </div>
      </aside>
    </div>
  </div>;
}
