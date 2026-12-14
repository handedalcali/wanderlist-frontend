import React, { useMemo, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { Heading, Metric, Empty } from './Dashboard.jsx';
import { money, summary, tripTotals, formatDate } from '../lib/data.js';
import { EXPENSE_CATEGORIES } from '../interfaces/models.js';
const categories = { transport: '#5ba2a1', stay: '#dcaa78', food: '#9e8dcb', activity: '#e68f83', other: '#c5b9a9' };
export function Donut({ parts, center, caption }) {
  const total = parts.reduce((s, p) => s + p.value, 0);
  let p = 0;
  const gradient = total > 0 ? parts.map(item => {
    const start = p;
    p += (item.value / total) * 100;
    return `${categories[item.key] || '#d0c9be'} ${start}% ${p}%`;
  }).join(', ') : '#e9edeb 0 100%';
  return <div className="donut" style={{ background: `conic-gradient(${gradient})` }}><div className="donut-hole">
    <strong>{center}</strong>
    <span>{caption}</span>
  </div></div>;
}
export default function BudgetPage({ data, onAddExpense, onEditExpense, onDeleteExpense, onGoTrip }) {
  const [picked, setPicked] = useState('all');
  const [category, setCategory] = useState('all');
  const s = summary(data);
  const trips = picked === 'all' ? data.trips : data.trips.filter(t => t.id === picked);
  const expenses = useMemo(() => {
    return data.expenses
      .filter(expense => {
        const matchesTrip = picked === 'all' || expense.tripId === picked;
        const matchesCategory = category === 'all' || expense.category === category;
        return matchesTrip && matchesCategory;
      })
      .sort((first, second) => second.date.localeCompare(first.date));
  }, [data.expenses, picked, category]);

  const cats = Object.keys(EXPENSE_CATEGORIES)
    .map(key => {
      const categoryExpenses = data.expenses.filter(expense =>
        (picked === 'all' || expense.tripId === picked) && expense.category === key
      );
      const total = categoryExpenses.reduce((sum, expense) => sum + Number(expense.amount), 0);
      return { key, value: total };
    })
    .filter(category => category.value > 0);
  const totalCats = cats.reduce((s, e) => s + e.value, 0);
  const selectedTotals = picked === 'all' ? s : tripTotals(data, picked);
  return <div className="page-content">
    <div className="page-topline">
      <Heading eyebrow="KONTROL SENDE" title="Bütçe Takibi" sub="Harcamalarını yönet, rotana ayırdığın bütçeyi takip et." />
      <button className="btn btn-primary" onClick={() => onAddExpense(picked === 'all' ? undefined : picked)} disabled={!data.trips.length}><Icon name="plus" size={18} /> Harcama ekle</button>
    </div>
    <div className="budget-filter-row">
      <label className="select-with-label">
        <span>Seyahat seç</span>
        <select value={picked} onChange={e => setPicked(e.target.value)}>
          <option value="all">Tüm seyahatler</option>
          {data.trips.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
        </select>
      </label>
      <span className="inline-help"><Icon name="info" size={16} /> Tutarlar örnektir; otomatik kur dönüşümü yapılmaz.</span>
    </div>
    <div className="metrics-grid budget-metrics">
      <Metric icon="wallet" tone="teal" label="Toplam planlanan" value={money(selectedTotals.budget)} secondary="Seyahat bütçeleri toplamı" />
      <Metric icon="trending" tone="orange" label="Toplam harcanan" value={money(selectedTotals.spent)} secondary="Kaydedilmiş harcamalar" />
      <Metric icon="target"
        tone="blue"
        label="Kalan bütçe"
        value={money(selectedTotals.remaining)}
        secondary={selectedTotals.remaining < 0 ? 'Bütçe sınırı aşıldı' : 'Planlanan eksi harcanan'} />
    </div>
    <div className="budget-main-grid">
      <section className="panel category-panel">
        <div className="panel-heading">
          <span className="panel-mini-icon"><Icon name="chart" size={19} /></span>
          <span>Harcama dağılımı</span>
        </div>
        <div className="category-chart">
          <Donut parts={cats} center={money(totalCats)} caption="toplam harcama" />
          <div className="category-legend">{Object.entries(EXPENSE_CATEGORIES).map(([key, value]) => {
            const v = cats.find(x => x.key === key)?.value || 0;
            return <div key={key}>
              <span>
                <i style={{ background: categories[key] }} />
                {value}
              </span>
              <strong>{money(v)}</strong>
            </div>;
          })}</div>
        </div>
      </section>
      <section className="panel tripbudget-panel">
        <div className="panel-heading">
          <span className="panel-mini-icon peach"><Icon name="suitcase" size={18} /></span>
          <span>Seyahate göre bütçe</span>
        </div>
        {trips.length ? trips.map(t => {
          const tot = tripTotals(data, t.id);
          return <button className="trip-budget-row" key={t.id} onClick={() => onGoTrip(t.id)}>
            <div className="budget-trip-title">
              <strong>{t.title}</strong>
              <span>{money(tot.spent)} / {money(tot.budget)}</span>
            </div>
            <div className="progress-track"><div className={`progress-fill ${tot.percent > 100 ? 'over-budget' : ''}`} style={{ width: `${Math.min(100, tot.percent)}%` }} /></div>
          </button>;
        }) : <p className="subtle-copy">Henüz seyahat bulunmuyor.</p>}
      </section>
    </div>
    <section className="panel expenses-panel">
      <div className="expenses-header">
        <div>
          <h3>Harcama geçmişi</h3>
          <p>Eklediğin tüm harcamaları burada görebilirsin.</p>
        </div>
        <select aria-label="Harcama türüne göre filtrele" value={category} onChange={e => setCategory(e.target.value)}>
          <option value="all">Tüm kategoriler</option>
          {Object.entries(EXPENSE_CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>
      {expenses.length ? <div className="table-scroll"><table className="expenses-table">
        <thead><tr>
          <th>Harcama</th>
          <th>Seyahat</th>
          <th>Kategori</th>
          <th>Tarih</th>
          <th className="text-right">Tutar</th>
          <th className="text-right">İşlemler</th>
        </tr></thead>
        <tbody>{expenses.map(e => <tr key={e.id}>
          <td><strong>{e.title}</strong></td>
          <td>{data.trips.find(t => t.id === e.tripId)?.title || 'Silinmiş seyahat'}</td>
          <td><span className="category-tag">
            <i style={{ background: categories[e.category] }} />
            {EXPENSE_CATEGORIES[e.category]}
          </span></td>
          <td>{formatDate(e.date)}</td>
          <td className="text-right"><strong>{money(e.amount)}</strong></td>
          <td className="text-right"><div className="table-actions">
            <button aria-label={`${e.title} harcamasını düzenle`} onClick={() => onEditExpense(e)} title="Düzenle"><Icon name="edit" size={17} /></button>
            <button aria-label={`${e.title} harcamasını sil`} onClick={() => onDeleteExpense(e)} title="Sil"><Icon name="trash" size={17} /></button>
          </div></td>
        </tr>)}</tbody>
      </table></div> : <Empty icon="wallet" title="Harcama bulunamadı" text="Bir harcama ekleyebilir veya filtreleri değiştirebilirsin." action={<button className="btn btn-soft" onClick={() => onAddExpense(picked === 'all' ? undefined : picked)}>Harcama ekle</button>} />}
    </section>
  </div>;
}
