import React, { useMemo, useState } from 'react';
import Icon from '../components/Icon.jsx';
import TripCard from '../components/TripCard.jsx';
import { Empty, Heading } from './Dashboard.jsx';
import { tripSpent } from '../lib/data.js';
export default function TripsPage({ data, onAdd, onOpen, onEdit, onDelete, onFavorite }) {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState('soon');
  const [favs, setFavs] = useState(false);
  const items = useMemo(() => {
    const search = q.trim().toLocaleLowerCase('tr-TR');

    const filteredTrips = data.trips.filter(trip => {
      const tripText = `${trip.title} ${trip.city} ${trip.country}`.toLocaleLowerCase('tr-TR');
      const matchesSearch = tripText.includes(search);
      const matchesStatus = status === 'all' || trip.status === status;
      const matchesFavorites = !favs || trip.favorite;

      return matchesSearch && matchesStatus && matchesFavorites;
    });

    return filteredTrips.sort((first, second) => {
      if (sort === 'soon') return first.startDate.localeCompare(second.startDate);
      if (sort === 'latest') return second.createdAt.localeCompare(first.createdAt);
      if (sort === 'budget') return second.budget - first.budget;
      return first.title.localeCompare(second.title, 'tr');
    });
  }, [data.trips, q, status, sort, favs]);
  return <div className="page-content">
    <div className="page-topline">
      <Heading eyebrow="DÜNYA SENİ BEKLİYOR" title="Seyahatlerim" sub="Hayallerini, planlarını ve güzel anılarını burada biriktir." />
      <button className="btn btn-primary" onClick={onAdd}><Icon name="plus" size={18} /> Yeni seyahat</button>
    </div>
    <div className="toolbar">
      <div className="search-wrap">
        <Icon name="search" size={19} />
        <input aria-label="Seyahat ara" placeholder="Şehir, ülke veya seyahat ara..." value={q} onChange={e => setQ(e.target.value)} />
        {q && <button aria-label="Aramayı temizle" onClick={() => setQ('')}><Icon name="close" size={15} /></button>}
      </div>
      <div className="filter-tabs">
        <button className={status === 'all' ? 'selected' : ''} onClick={() => setStatus('all')}>Tümü</button>
        <button className={status === 'planned' ? 'selected' : ''} onClick={() => setStatus('planned')}>Planlandı</button>
        <button className={status === 'dream' ? 'selected' : ''} onClick={() => setStatus('dream')}>Hayalimde</button>
        <button className={status === 'visited' ? 'selected' : ''} onClick={() => setStatus('visited')}>Gidildi</button>
      </div>
      <button className={`filter-favorite ${favs ? 'active' : ''}`} title="Yalnızca favoriler" aria-label="Yalnızca favoriler" onClick={() => setFavs(s => !s)}><Icon name="heart" size={18} filled={favs} /></button>
      <select className="sort-select" aria-label="Sırala" value={sort} onChange={e => setSort(e.target.value)}>
        <option value="soon">Tarihe göre</option>
        <option value="latest">Son eklenen</option>
        <option value="budget">Bütçeye göre</option>
        <option value="alpha">A – Z</option>
      </select>
    </div>
    <div className="result-line"><strong>{items.length}</strong> seyahat görüntüleniyor <span className="result-tip">Bir kartı açarak detaylı rota ve bütçe yönetimine ulaşabilirsin.</span></div>
    {items.length ? <div className="trip-grid all-trips-grid">{items.map(t => <TripCard key={t.id}
      trip={t}
      spent={tripSpent(data.expenses, t.id)}
      onOpen={onOpen}
      onEdit={onEdit}
      onDelete={onDelete}
      onFavorite={onFavorite} />)}</div> : <Empty icon="search" title="Sonuç bulunamadı" text="Filtrelerini temizlemeyi deneyebilir veya yeni bir seyahat oluşturabilirsin." action={<div className="empty-actions">
        <button className="btn btn-ghost" onClick={() => {
          setQ('');
          setStatus('all');
          setFavs(false);
        }}>Filtreleri temizle</button>
        <button className="btn btn-primary" onClick={onAdd}>Yeni seyahat</button>
      </div>} />}
  </div>;
}
