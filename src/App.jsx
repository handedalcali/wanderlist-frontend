import React, { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Icon from './components/Icon.jsx';
import { TripForm, ActivityForm, ExpenseForm, ConfirmDialog } from './components/Forms.jsx';
import Dashboard from './pages/Dashboard.jsx';
import TripsPage from './pages/TripsPage.jsx';
import PlannerPage from './pages/PlannerPage.jsx';
import BudgetPage from './pages/BudgetPage.jsx';
import InsightsPage from './pages/InsightsPage.jsx';
import TripDetail from './pages/TripDetail.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import { STORAGE_KEY, SETTINGS_KEY, safeRead, seedData, upsertTrip, deleteTrip, upsertItem, deleteItem, isValidImport } from './lib/data.js';

const pageNames = { dashboard: 'Genel Bakış', trips: 'Seyahatlerim', planner: 'Rota Planlayıcı', budget: 'Bütçe Takibi', insights: 'İstatistikler', settings: 'Ayarlar & Veriler', detail: 'Seyahat detayları' };
const readInitial = () => {
  try {
    return safeRead(localStorage.getItem(STORAGE_KEY));
  } catch {
    return structuredClone(seedData);
  }
};
const readTheme = () => {
  try {
    return JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}').theme === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
};

export default function App() {
  const [data, setData] = useState(readInitial);
  const [page, setPage] = useState('dashboard');
  const [activeTrip, setActiveTrip] = useState('t1');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [toast, setToast] = useState('');
  const [theme, setTheme] = useState(readTheme);
  // Seyahat bilgileri değiştiğinde LocalStorage'a kaydet.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      setToast('Depolama alanı dolu veya kapalı; değişiklikler kaydedilemeyebilir.');
    }
  }, [data]);
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify({ theme }));
    } catch { }
  }, [theme]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 4000);
    return () => clearTimeout(t);
  }, [toast]);
  const notify = msg => setToast(msg);
  const go = p => {
    setPage(p);
    setMobileOpen(false);
    window.scrollTo?.({ top: 0, behavior: 'smooth' });
  };
  const openTrip = id => {
    setActiveTrip(id);
    go('detail');
  };
  const editTrip = initial => setModal({ type: 'trip', initial });
  const addTrip = () => setModal({ type: 'trip' });
  const toggleFavorite = tripId => {
    setData(currentData => ({
      ...currentData,
      trips: currentData.trips.map(trip =>
        trip.id === tripId ? { ...trip, favorite: !trip.favorite } : trip
      ),
    }));
  };
  const setTripStatus = (tripId, status) => {
    setData(currentData => ({
      ...currentData,
      trips: currentData.trips.map(trip =>
        trip.id === tripId ? { ...trip, status } : trip
      ),
    }));
  };
  const addActivity = (tripId, defaultDate) => {
    if (!data.trips.length) {
      notify('Önce bir seyahat oluşturmalısın.');
      return;
    }
    setModal({ type: 'activity', selectedTrip: tripId || data.trips[0].id, defaultDate });
  };
  const addExpense = tripId => {
    if (!data.trips.length) {
      notify('Önce bir seyahat oluşturmalısın.');
      return;
    }
    setModal({ type: 'expense', selectedTrip: tripId || data.trips[0].id });
  };
  // Ekleme ve düzenleme işlemlerinde aynı kaydetme fonksiyonu kullanılıyor.
  const saveTrip = trip => {
    setData(d => upsertTrip(d, trip));
    setModal(null);
    notify('Seyahat başarıyla kaydedildi.');
  };
  const saveActivity = item => {
    setData(d => upsertItem(d, 'activities', item));
    setModal(null);
    notify('Etkinlik kaydedildi.');
  };
  const saveExpense = item => {
    setData(d => upsertItem(d, 'expenses', item));
    setModal(null);
    notify('Harcama kaydedildi.');
  };
  const toggleActivity = activityId => {
    setData(currentData => ({
      ...currentData,
      activities: currentData.activities.map(activity =>
        activity.id === activityId ? { ...activity, done: !activity.done } : activity
      ),
    }));
  };
  const askDelete = (kind, item) => setConfirm({ kind, id: item.id, name: item.title });
  // Silme işleminden önce onay penceresi gösteriliyor.
  const doDelete = () => {
    if (!confirm) return;
    if (confirm.kind === 'trip') {
      setData(d => deleteTrip(d, confirm.id));
      if (page === 'detail' && activeTrip === confirm.id) go('trips');
    } else if (confirm.kind === 'activity' || confirm.kind === 'expense') {
      setData(d => deleteItem(d, confirm.kind === 'activity' ? 'activities' : 'expenses', confirm.id));
    } else if (confirm.kind === 'reset') {
      setData(structuredClone(seedData));
      setActiveTrip('t1');
      go('dashboard');
    }
    setConfirm(null);
    notify(confirm.kind === 'reset' ? 'Örnek veriler geri yüklendi.' : 'Kayıt silindi.');
  };
  const onExport = () => {
    const content = JSON.stringify(data, null, 2);
    const blob = new Blob([content], { type: 'application/json;charset=utf-8' });
    const href = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = href;
    a.download = `wanderlist-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
    notify('JSON yedeği indirildi.');
  };
  const onImport = async file => {
    try {
      if (file.size > 3_000_000) throw Error('Dosya 3 MB üzerinde.');
      const parsed = JSON.parse(await file.text());
      if (!isValidImport(parsed)) throw Error('JSON veri yapısı veya kayıtlar geçersiz.');
      setData({ trips: parsed.trips, activities: parsed.activities, expenses: parsed.expenses });
      go('dashboard');
      notify('Yedek başarıyla içe aktarıldı.');
    } catch (err) {
      notify(`Yedek yüklenemedi: ${err.message}`);
    }
  };
  const common = { data, onOpen: openTrip, onEdit: editTrip, onDelete: t => askDelete('trip', t), onFavorite: toggleFavorite };
  const active = data.trips.find(t => t.id === activeTrip);
  return <div className="app-shell">
    <Sidebar active={page === 'detail' ? 'trips' : page}
      data={data}
      onNavigate={go}
      mobileOpen={mobileOpen}
      onClose={() => setMobileOpen(false)}
      onAdd={addTrip} />
    <div className="app-main">
      <header className="topbar">
        <div className="breadcrumb">
          <button className="mobile-menu" aria-label="Menüyü aç" onClick={() => setMobileOpen(true)}><Icon name="menu" size={22} /></button>
          <span>Çalışma alanım</span>
          <Icon name="chevronRight" size={15} />
          <strong>{pageNames[page]}</strong>
        </div>
        <div className="topbar-right">
          <span className="topbar-date">
            <Icon name="calendar" size={16} />
            {new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date())}
          </span>
          <button className="topbar-theme" onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')} title="Temayı değiştir" aria-label="Temayı değiştir"><Icon name={theme === 'light' ? 'moon' : 'sun'} size={19} /></button>
          <div className="topbar-avatar" title="Gezgin profili">W</div>
        </div>
      </header>
      {page === 'dashboard' && <Dashboard {...common} onAdd={addTrip} onGo={go} onAddActivity={addActivity} />}
      {page === 'trips' && <TripsPage {...common} onAdd={addTrip} />}
      {page === 'planner' && <PlannerPage data={data}
        selectedTripId={activeTrip}
        onSelectTrip={setActiveTrip}
        onAddActivity={addActivity}
        onEditActivity={a => setModal({ type: 'activity', initial: a })}
        onDeleteActivity={a => askDelete('activity', a)}
        onToggleActivity={toggleActivity} />}
      {page === 'budget' && <BudgetPage data={data}
        onAddExpense={addExpense}
        onEditExpense={e => setModal({ type: 'expense', initial: e })}
        onDeleteExpense={e => askDelete('expense', e)}
        onGoTrip={openTrip} />}
      {page === 'insights' && <InsightsPage data={data} onGo={go} />}
      {page === 'detail' && active && <TripDetail data={data}
        trip={active}
        onBack={() => go('trips')}
        onEdit={editTrip}
        onDelete={t => askDelete('trip', t)}
        onFavorite={toggleFavorite}
        onSetStatus={setTripStatus}
        onAddActivity={addActivity}
        onEditActivity={a => setModal({ type: 'activity', initial: a })}
        onDeleteActivity={a => askDelete('activity', a)}
        onToggleActivity={toggleActivity}
        onAddExpense={addExpense}
        onEditExpense={e => setModal({ type: 'expense', initial: e })}
        onDeleteExpense={e => askDelete('expense', e)} />}
      {page === 'settings' && <SettingsPage data={data}
        theme={theme}
        onToggleTheme={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
        onExport={onExport}
        onImport={onImport}
        onReset={() => setConfirm({ kind: 'reset', name: 'Tüm kişisel seyahatlerin' })} />}
      <footer className="app-footer">
        <span>© 2026 WanderList · Hayallerini rotaya dönüştür.</span>
        <span><span className="footer-dot" /> Yerel kayıt etkin</span>
      </footer>
    </div>
    {modal?.type === 'trip' && <TripForm initial={modal.initial} onClose={() => setModal(null)} onSave={saveTrip} />}
    {modal?.type === 'activity' && <ActivityForm trips={data.trips}
      initial={modal.initial}
      selectedTrip={modal.selectedTrip}
      defaultDate={modal.defaultDate}
      onClose={() => setModal(null)}
      onSave={saveActivity} />}
    {modal?.type === 'expense' && <ExpenseForm trips={data.trips}
      initial={modal.initial}
      selectedTrip={modal.selectedTrip}
      onClose={() => setModal(null)}
      onSave={saveExpense} />}
    {confirm && <ConfirmDialog entityName={confirm.name} description={confirm.kind === 'trip' ? 'Bu seyahate bağlı tüm etkinlikler ve harcamalar da silinir.' : confirm.kind === 'reset' ? 'Tüm kişisel verilerin silinir ve başlangıç verileri geri yüklenir.' : null} onClose={() => setConfirm(null)} onConfirm={doDelete} />}
    {toast && <div className="toast" role="status">
      <Icon name="checkCircle" size={19} />
      {toast}
      <button aria-label="Bildirimi kapat" onClick={() => setToast('')}><Icon name="close" size={15} /></button>
    </div>}
  </div>;
}
