import React, { useEffect, useState } from 'react';
import Modal from './Modal.jsx';
import Icon from './Icon.jsx';
import { COVERS, EXPENSE_CATEGORIES, STATUSES } from '../interfaces/models.js';
import { makeId, validateTrip, validateActivity, validateExpense } from '../lib/data.js';

const field = (label, children, optional = false) => <label className="form-field">
  <span>
    {label}
    {optional && <em> · İsteğe bağlı</em>}
  </span>
  {children}
</label>;
const today = () => new Date().toISOString().slice(0, 10);

export function TripForm({ initial, onClose, onSave }) {
  const [form, setForm] = useState(initial ? { ...initial } : { title: '', city: '', country: '', region: 'Avrupa', startDate: '2027-04-12', endDate: '2027-04-17', status: 'planned', budget: 15000, notes: '', cover: 'cappadocia', favorite: false });
  const [error, setError] = useState('');
  const set = (k, v) => {
    setForm(a => ({ ...a, [k]: v }));
    setError('');
  };
  const submit = e => {
    e.preventDefault();
    const err = validateTrip(form);
    if (err) {
      setError(err);
      return;
    }
    onSave({ ...form, id: initial?.id || makeId('trip'), title: form.title.trim(), city: form.city.trim(), country: form.country.trim(), budget: Number(form.budget), createdAt: initial?.createdAt || today() });
  };
  return <Modal title={initial ? 'Seyahati düzenle' : 'Yeni seyahat oluştur'} subtitle="Yeni bir anı biriktirmek için ilk adımı at." onClose={onClose} wide><form className="editor-form" onSubmit={submit}>
    <div className="form-grid">
      {field('Seyahat adı *', <input required autoFocus maxLength="90" placeholder="Örn. Paris" value={form.title} onChange={e => set('title', e.target.value)} />)}
      {field('Durum', <select value={form.status} onChange={e => set('status', e.target.value)}>{Object.entries(STATUSES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>)}
      {field('Şehir *', <input required maxLength="70" placeholder="Örn. Roma" value={form.city} onChange={e => set('city', e.target.value)} />)}
      {field('Ülke *', <input required maxLength="70" placeholder="Örn. İtalya" value={form.country} onChange={e => set('country', e.target.value)} />)}
      {field('Başlangıç tarihi *', <input type="date" required value={form.startDate} onChange={e => set('startDate', e.target.value)} />)}
      {field('Bitiş tarihi *', <input type="date" required value={form.endDate} onChange={e => set('endDate', e.target.value)} />)}
      {field('Planlanan bütçe (₺)', <input type="number" min="0" step="1" value={form.budget} onChange={e => set('budget', e.target.value)} />)}
      {field('Bölge', <select value={form.region} onChange={e => set('region', e.target.value)}>{['Avrupa', 'Asya', 'Afrika', 'Kuzey Amerika', 'Güney Amerika', 'Okyanusya', 'Diğer'].map(x => <option key={x} value={x}>{x}</option>)}</select>)}
      {field('Kapak görseli', <select value={form.cover} onChange={e => set('cover', e.target.value)}>{!COVERS.some(c => c.value === form.cover) && <option value={form.cover}>Eski kapak görseli</option>}{COVERS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}</select>)}
      <div className="form-field checkbox-field">
        <span>Favoriler</span>
        <label className="checkbox-label"><input type="checkbox" checked={!!form.favorite} onChange={e => set('favorite', e.target.checked)} /> Favorilerime ekle</label>
      </div>
      <div className="full-col">{field('Seyahat notları', <textarea maxLength="500"
        rows="3"
        placeholder="Bu yolculuk için aklındaki her şey..."
        value={form.notes}
        onChange={e => set('notes', e.target.value)} />, true)}</div>
    </div>
    {error && <p className="form-error" role="alert">
      <Icon name="alert" size={16} />
      {error}
    </p>}
    <div className="form-actions">
      <button type="button" className="btn btn-ghost" onClick={onClose}>Vazgeç</button>
      <button type="submit" className="btn btn-primary">
        <Icon name="check" size={18} />
        {initial ? 'Değişiklikleri kaydet' : 'Seyahati ekle'}
      </button>
    </div>
  </form></Modal>;
}

export function ActivityForm({ initial, trips, selectedTrip, defaultDate, onClose, onSave }) {
  const [form, setForm] = useState(initial ? { ...initial } : { title: '', tripId: selectedTrip || trips[0]?.id || '', date: defaultDate || '', time: '09:00', location: '', notes: '', done: false });
  const [error, setError] = useState('');
  const trip = trips.find(t => t.id === form.tripId);
  useEffect(() => {
    if (trip && (!form.date || form.date < trip.startDate || form.date > trip.endDate)) setForm(f => ({ ...f, date: trip.startDate }));
  }, [form.tripId, trip?.startDate, trip?.endDate]);
  const set = (k, v) => {
    setForm(a => ({ ...a, [k]: v }));
    setError('');
  };
  const submit = e => {
    e.preventDefault();
    const err = validateActivity(form, { trips });
    if (err) {
      setError(err);
      return;
    }
    onSave({ ...form, id: initial?.id || makeId('activity'), title: form.title.trim(), location: form.location.trim(), notes: form.notes.trim() });
  };
  return <Modal title={initial ? 'Etkinliği düzenle' : 'Rotana etkinlik ekle'} subtitle="Seyahat programını adım adım oluştur." onClose={onClose}><form className="editor-form" onSubmit={submit}>
    {field('Seyahat', <select required value={form.tripId} onChange={e => set('tripId', e.target.value)}>{trips.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}</select>)}
    {field('Etkinlik adı *', <input required
      autoFocus
      maxLength="100"
      placeholder="Örn. Şehir merkezi yürüyüşü"
      value={form.title}
      onChange={e => set('title', e.target.value)} />)}
    <div className="form-grid">
      {field('Tarih', <input required type="date" min={trip?.startDate} max={trip?.endDate} value={form.date} onChange={e => set('date', e.target.value)} />)}
      {field('Saat', <input type="time" required value={form.time} onChange={e => set('time', e.target.value)} />)}
    </div>
    {field('Konum', <input maxLength="100" placeholder="Örn. Tarihi yarımada" value={form.location} onChange={e => set('location', e.target.value)} />, true)}
    {field('Notlar', <textarea maxLength="500"
      rows="3"
      placeholder="Bilet, rezervasyon veya hatırlatma..."
      value={form.notes}
      onChange={e => set('notes', e.target.value)} />, true)}
    <label className="checkbox-label"><input type="checkbox" checked={form.done} onChange={e => set('done', e.target.checked)} /> Etkinlik tamamlandı</label>
    {error && <p className="form-error" role="alert">
      <Icon name="alert" size={16} />
      {error}
    </p>}
    <div className="form-actions">
      <button type="button" className="btn btn-ghost" onClick={onClose}>Vazgeç</button>
      <button type="submit" className="btn btn-primary">
        <Icon name="check" size={18} />
        {initial ? 'Kaydet' : 'Etkinlik ekle'}
      </button>
    </div>
  </form></Modal>;
}

export function ExpenseForm({ initial, trips, selectedTrip, onClose, onSave }) {
  const [form, setForm] = useState(initial ? { ...initial } : { tripId: selectedTrip || trips[0]?.id || '', title: '', amount: '', category: 'food', date: today() });
  const [error, setError] = useState('');
  const set = (k, v) => {
    setForm(a => ({ ...a, [k]: v }));
    setError('');
  };
  const submit = e => {
    e.preventDefault();
    const err = validateExpense(form, { trips });
    if (err) {
      setError(err);
      return;
    }
    onSave({ ...form, id: initial?.id || makeId('expense'), title: form.title.trim(), amount: Number(form.amount) });
  };
  return <Modal title={initial ? 'Harcamayı düzenle' : 'Yeni harcama ekle'} subtitle="Bütçenin kontrolü sende." onClose={onClose}><form className="editor-form" onSubmit={submit}>
    {field('Seyahat', <select required value={form.tripId} onChange={e => set('tripId', e.target.value)}>{trips.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}</select>)}
    {field('Harcama açıklaması *', <input required autoFocus maxLength="100" placeholder="Örn. Müze bileti" value={form.title} onChange={e => set('title', e.target.value)} />)}
    <div className="form-grid">
      {field('Tutar (₺) *', <input required type="number" min="1" step="0.01" placeholder="Örn. 750" value={form.amount} onChange={e => set('amount', e.target.value)} />)}
      {field('Kategori', <select value={form.category} onChange={e => set('category', e.target.value)}>{Object.entries(EXPENSE_CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>)}
    </div>
    {field('Harcama tarihi', <input type="date" required value={form.date} onChange={e => set('date', e.target.value)} />)}
    {error && <p className="form-error" role="alert">
      <Icon name="alert" size={16} />
      {error}
    </p>}
    <div className="form-actions">
      <button type="button" className="btn btn-ghost" onClick={onClose}>Vazgeç</button>
      <button type="submit" className="btn btn-primary">
        <Icon name="check" size={18} />
        {initial ? 'Kaydet' : 'Harcamayı ekle'}
      </button>
    </div>
  </form></Modal>;
}

export function ConfirmDialog({ entityName, onClose, onConfirm, description }) {
  return <Modal title="Silme işlemini onayla" subtitle="Bu işlem geri alınamaz." onClose={onClose}><div className="delete-dialog">
    <div className="delete-graphic"><Icon name="trash" size={28} /></div>
    <p><strong>{entityName}</strong> kaydını silmek istediğine emin misin?</p>
    {description && <small>{description}</small>}
    <div className="form-actions">
      <button className="btn btn-ghost" onClick={onClose}>İptal</button>
      <button className="btn btn-danger" onClick={onConfirm}><Icon name="trash" size={17} /> Evet, sil</button>
    </div>
  </div></Modal>;
}
