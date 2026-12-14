import React from 'react';
import Icon from '../components/Icon.jsx';
import { Heading, Metric, Empty } from './Dashboard.jsx';
import { money, summary, tripTotals } from '../lib/data.js';
import { Donut } from './BudgetPage.jsx';
const regionColors = ['#137f79', '#74b7af', '#e3ad7c', '#9f9bd0', '#da8781', '#b5a58c', '#c2c9d0'];
export default function InsightsPage({ data, onGo }) {
  const s = summary(data);
  const regions = Object.entries(data.trips.reduce((a, t) => ({ ...a, [t.region]: (a[t.region] || 0) + 1 }), {})).sort((a, b) => b[1] - a[1]);
  const completeRate = s.total ? Math.round(s.visited / s.total * 100) : 0;
  const maxBudget = Math.max(...data.trips.map(t => t.budget), 1);
  return <div className="page-content">
    <div className="page-topline"><Heading eyebrow="YOLCULUĞUN RAKAMLARLA" title="Seyahat İstatistikleri" sub="Her rota bir hikâye, her rakam küçük bir hatıra." /></div>
    <div className="metrics-grid">
      <Metric icon="globe" label="Toplam destinasyon" value={s.total} secondary="Planlanan ve hayal edilen" tone="teal" />
      <Metric icon="checkCircle" label="Gezilen yer" value={s.visited} secondary="Tamamlanan seyahatler" tone="blue" />
      <Metric icon="target" label="Keşif oranı" value={`%${completeRate}`} secondary="Tamamlanan / toplam" tone="orange" />
      <Metric icon="calendar" label="Planlanan etkinlik" value={s.activities} secondary="Rotalardaki toplam etkinlik" tone="pink" />
    </div>
    <div className="insight-grid">
      <section className="panel insight-panel">
        <h3>Seyahat durumları</h3>
        <p>Seyahatlerini nasıl dağıttın?</p>
        <div className="status-bars">
          <div>
            <div className="status-bar-label">
              <span><i className="legend-dot teal" /> Planlandı</span>
              <strong>{s.planned}</strong>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{ width: `${s.total ? s.planned / s.total * 100 : 0}%` }} /></div>
          </div>
          <div>
            <div className="status-bar-label">
              <span><i className="legend-dot pink" /> Hayalimde</span>
              <strong>{s.dream}</strong>
            </div>
            <div className="progress-track"><div className="progress-fill pink-fill" style={{ width: `${s.total ? s.dream / s.total * 100 : 0}%` }} /></div>
          </div>
          <div>
            <div className="status-bar-label">
              <span><i className="legend-dot orange" /> Gidildi</span>
              <strong>{s.visited}</strong>
            </div>
            <div className="progress-track"><div className="progress-fill orange-fill" style={{ width: `${s.total ? s.visited / s.total * 100 : 0}%` }} /></div>
          </div>
        </div>
      </section>
      <section className="panel insight-panel">
        <h3>Hayallerin hangi kıtada?</h3>
        <p>Kayıtlı seyahatlerin coğrafi dağılımı.</p>
        {regions.length ? <div className="region-list">{regions.map(([name, num], i) => <div key={name}>
          <span>
            <i style={{ background: regionColors[i % regionColors.length] }} />
            {name}
          </span>
          <strong>{num} rota</strong>
          <div className="progress-track"><div className="progress-fill" style={{ background: regionColors[i % regionColors.length], width: `${num / s.total * 100}%` }} /></div>
        </div>)}</div> : <Empty title="Henüz veri yok" text="Seyahat ekleyerek başla." />}
      </section>
    </div>
    <section className="panel yearly-panel">
      <div className="expenses-header">
        <div>
          <h3>Bütçe karşılaştırması</h3>
          <p>Her destinasyon için planlanan ve harcanan tutarlar.</p>
        </div>
        <button className="text-link" onClick={() => onGo('budget')}>Bütçe detayları <Icon name="arrowRight" size={17} /></button>
      </div>
      {data.trips.length ? <div className="comparisons">
        {data.trips.map(t => {
          const tot = tripTotals(data, t.id);
          return <div className="comparison-row" key={t.id}>
            <div className="comparison-label">
              <strong>{t.city}</strong>
              <small>{t.country}</small>
            </div>
            <div className="comparison-bars">
              <div className="compare-planned" style={{ width: `${t.budget / maxBudget * 100}%` }} />
              <div className="compare-spent" style={{ width: `${tot.spent / maxBudget * 100}%` }} />
            </div>
            <span className="compare-value">{money(tot.spent)}</span>
          </div>;
        })}
        <div className="compare-legend">
          <span><i className="legend-dot teal" /> Planlanan</span>
          <span><i className="legend-dot orange" /> Harcanan</span>
        </div>
      </div> : <Empty title="Gösterilecek veri yok" text="İlk seyahatini ekleyerek başla." />}
    </section>
  </div>;
}
