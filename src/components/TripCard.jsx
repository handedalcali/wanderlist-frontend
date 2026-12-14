import React from 'react';
import Icon from './Icon.jsx';
import DestinationImage from './DestinationImage.jsx';
import { STATUSES } from '../interfaces/models.js';
import { daysBetween, shortDate, money } from '../lib/data.js';
export default function TripCard({ trip, spent, onOpen, onEdit, onDelete, onFavorite, compact = false }) {
  return <article className={`trip-card ${compact ? 'trip-compact' : ''}`}>
    <button className="trip-click" aria-label={`${trip.title} ayrıntılarını aç`} onClick={() => onOpen(trip.id)}>
      <DestinationImage className="trip-image" cover={trip.cover} alt={`${trip.city}, ${trip.country} manzarası`} />
    </button>
    <div className="image-vignette" />
    <div className={`trip-status status-${trip.status}`}>
      {trip.status === 'visited' ? <Icon name="check" size={12} /> : null}
      {STATUSES[trip.status]}
    </div>
    <button className={`favorite-button ${trip.favorite ? 'is-favorite' : ''}`} aria-label={trip.favorite ? 'Favorilerden çıkar' : 'Favorilere ekle'} title={trip.favorite ? 'Favorilerden çıkar' : 'Favorilere ekle'} onClick={() => onFavorite(trip.id)}><Icon name="heart" size={19} filled={trip.favorite} /></button>
    <div className="trip-content">
      <div className="trip-place"><Icon name="pin" size={14} /> {trip.city}, {trip.country}</div>
      <button className="trip-title-button" onClick={() => onOpen(trip.id)}><h3>{trip.title}</h3></button>
      <div className="trip-date"><Icon name="calendar" size={15} />{shortDate(trip.startDate)} – {shortDate(trip.endDate)} <span className="trip-duration">· {daysBetween(trip.startDate, trip.endDate)} gün</span></div>
      <div className="trip-foot">
        <div>
          <small>Planlanan bütçe</small>
          <strong>{money(trip.budget)}</strong>
        </div>
        <div className="trip-card-actions">
          <button title="Düzenle" aria-label={`${trip.title} düzenle`} onClick={() => onEdit(trip)}><Icon name="edit" size={17} /></button>
          <button title="Sil" aria-label={`${trip.title} sil`} onClick={() => onDelete(trip)}><Icon name="trash" size={17} /></button>
        </div>
      </div>
    </div>
  </article>;
}
