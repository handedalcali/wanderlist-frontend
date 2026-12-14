import React, { useEffect, useMemo, useState } from 'react';
import Icon from '../components/Icon.jsx';
import DestinationImage from '../components/DestinationImage.jsx';
import { formatDate, shortDate, daysForTrip } from '../lib/data.js';
import { Heading, Empty } from './Dashboard.jsx';
export function ActivityRows({ items, onEdit, onDelete, onToggle }) {
  return items.length ? items.map(a => <div className={`activity-row ${a.done ? 'done' : ''}`} key={a.id}>
    <button className="activity-check" title={a.done ? 'Tamamlanmadı olarak işaretle' : 'Tamamlandı olarak işaretle'} aria-label={`Etkinlik durumunu değiştir: ${a.title}`} onClick={() => onToggle(a.id)}><Icon name="check" size={14} /></button>
    <span className="activity-hour">{a.time}</span>
    <div className="activity-copy">
      <strong>{a.title}</strong>
      <span>
        <Icon name="pin" size={13} />
        {a.location || 'Konum belirtilmedi'}
        {a.notes && <em> · {a.notes}</em>}
      </span>
    </div>
    <div className="row-actions">
      <button title="Etkinliği düzenle" aria-label={`${a.title} düzenle`} onClick={() => onEdit(a)}><Icon name="edit" size={17} /></button>
      <button title="Etkinliği sil" aria-label={`${a.title} sil`} onClick={() => onDelete(a)}><Icon name="trash" size={17} /></button>
    </div>
  </div>) : <div className="no-day-plans">Henüz bu güne etkinlik eklenmedi.</div>;
}
export default function PlannerPage({ data, selectedTripId, onSelectTrip, onAddActivity, onEditActivity, onDeleteActivity, onToggleActivity }) {
  const [picked, setPicked] = useState(selectedTripId || data.trips[0]?.id || '');
  useEffect(() => {
    if (selectedTripId && data.trips.some(t => t.id === selectedTripId)) setPicked(selectedTripId);
  }, [selectedTripId]);
  useEffect(() => {
    if (!data.trips.some(t => t.id === picked)) setPicked(data.trips[0]?.id || '');
  }, [data.trips, picked]);
  const trip = data.trips.find(t => t.id === picked);
  const dates = trip ? daysForTrip(trip) : [];
  const [day, setDay] = useState('');
  useEffect(() => {
    if (dates.length && !dates.includes(day)) setDay(dates[0]);
  }, [picked, trip?.startDate, trip?.endDate]);
  const filtered = data.activities.filter(a => a.tripId === picked && a.date === day).sort((a, b) => a.time.localeCompare(b.time));
  const all = data.activities.filter(a => a.tripId === picked);
  const done = all.filter(a => a.done).length;
  return <div className="page-content">
    <div className="page-topline">
      <Heading eyebrow="HER GÜN YENİ BİR HİKÂYE" title="Rota Planlayıcı" sub="Gün gün program oluştur, hiçbir güzel anı kaçırma." />
      <button className="btn btn-primary" onClick={() => onAddActivity(picked)} disabled={!trip}><Icon name="plus" size={18} /> Etkinlik ekle</button>
    </div>
    {trip ? <>
      <div className="planner-header">
        <div className="planner-trip-thumb"><DestinationImage cover={trip.cover} alt={`${trip.city} manzarası`} /></div>
        <div className="planner-trip-name">
          <span>PLANLADIĞIN ROTA</span>
          <h3>{trip.title}</h3>
          <p><Icon name="pin" size={14} /> {trip.city}, {trip.country} <span className="dotsep">·</span> <Icon name="calendar" size={14} /> {formatDate(trip.startDate)} – {formatDate(trip.endDate)}</p>
        </div>
        <label className="planner-trip-select">
          <span>Seyahat değiştir</span>
          <select aria-label="Planlayıcı seyahati" value={picked} onChange={e => {
            setPicked(e.target.value);
            onSelectTrip(e.target.value);
          }}>{data.trips.map(t => <option value={t.id} key={t.id}>{t.title}</option>)}</select>
        </label>
      </div>
      <div className="planner-two-col">
        <section className="panel itinerary-panel">
          <div className="panel-inner-title">
            <div>
              <h3>Günlük gezi planı</h3>
              <p>Bir gün seçerek etkinliklerini düzenleyebilirsin.</p>
            </div>
            <span className="tiny-count">{all.length} etkinlik</span>
          </div>
          <div className="day-scroll">{dates.map((d, i) => <button key={d} className={`day-pill ${day === d ? 'active' : ''}`} onClick={() => setDay(d)}>
            <span>GÜN {i + 1}</span>
            <strong>{shortDate(d)}</strong>
            <i>{data.activities.filter(a => a.tripId === picked && a.date === d).length || '–'}</i>
          </button>)}</div>
          <div className="day-section-label">
            <Icon name="calendar" size={17} />
            {formatDate(day)}
            <span>{filtered.length} plan</span>
          </div>
          <div className="activity-list">
            {filtered.length ? (
              <ActivityRows
                items={filtered}
                onEdit={onEditActivity}
                onDelete={onDeleteActivity}
                onToggle={onToggleActivity}
              />
            ) : (
              <Empty
                icon="calendar"
                title="Bu gün henüz boş"
                text="Günün ilk aktivitesini planla."
                action={<button className="btn btn-soft" onClick={() => onAddActivity(picked, day)}>
                  <Icon name="plus" size={16} /> Etkinlik ekle
                </button>}
              />
            )}
          </div>
          <button className="outline-wide" onClick={() => onAddActivity(picked, day)}><Icon name="plus" size={17} /> Bu güne etkinlik ekle</button>
        </section>
        <aside className="planner-info-col">
          <div className="panel planner-progress">
            <div className="panel-heading">
              <span className="panel-mini-icon"><Icon name="target" size={19} /></span>
              <span>Planlama durumu</span>
            </div>
            <div className="ring-container"><div className="progress-ring" style={{ '--percentage': all.length ? Math.round(done / all.length * 100) : 0 }}><div>
              <strong>%{all.length ? Math.round(done / all.length * 100) : 0}</strong>
              <span>tamamlandı</span>
            </div></div></div>
            <div className="planner-counter">
              <span><i className="legend-dot teal" />Tamamlanan</span>
              <strong>{done}</strong>
            </div>
            <div className="planner-counter">
              <span><i className="legend-dot pale" />Bekleyen</span>
              <strong>{all.length - done}</strong>
            </div>
          </div>
          <div className="note-tip">
            <Icon name="sparkles" size={24} />
            <strong>Küçük bir ipucu</strong>
            <p>Etkinliklerin tarihlerini değiştirmek veya tamamlandı işaretlemek için her satırdaki kontrolleri kullan.</p>
          </div>
        </aside>
      </div>
    </> : <Empty title="Önce bir seyahat oluştur" text="Program hazırlamak için en az bir seyahatin olmalı." />}
  </div>;
}
