import { COVERS, EXPENSE_CATEGORIES, STATUSES } from '../interfaces/models.js';
export const STORAGE_KEY = 'wanderlist.data.v1';
export const SETTINGS_KEY = 'wanderlist.settings.v1';

export const seedData = {
  trips: [
    { id: 't5', title: 'Paris', city: 'Paris', country: 'Fransa', region: 'Avrupa', startDate: '2027-05-08', endDate: '2027-05-14', status: 'dream', budget: 60000, notes: 'Kafeler, müzeler ve Seine kıyısında yürüyüş.', cover: 'paris', favorite: true, createdAt: '2026-10-20' },
    { id: 't1', title: 'Kapadokya', city: 'Kapadokya', country: 'Türkiye', region: 'Avrupa', startDate: '2027-04-12', endDate: '2027-04-17', status: 'planned', budget: 18500, notes: 'Balonlar, vadiler ve gün doğumu manzaraları.', cover: 'cappadocia', favorite: true, createdAt: '2026-10-01' },
    { id: 't4', title: 'Bali', city: 'Bali', country: 'Endonezya', region: 'Asya', startDate: '2026-07-10', endDate: '2026-07-18', status: 'visited', budget: 57000, notes: 'Nusa Dua sahili, turkuaz deniz ve ada gezileri.', cover: 'bali', favorite: false, createdAt: '2026-05-05' },
    { id: 't2', title: 'Kyoto', city: 'Kyoto', country: 'Japonya', region: 'Asya', startDate: '2027-03-27', endDate: '2027-04-04', status: 'planned', budget: 95000, notes: 'Sakura ağaçları, tapınaklar ve eski sokaklar.', cover: 'kyoto', favorite: true, createdAt: '2026-10-09' },
    { id: 't3', title: 'Köln', city: 'Köln', country: 'Almanya', region: 'Avrupa', startDate: '2027-06-20', endDate: '2027-06-26', status: 'dream', budget: 68000, notes: 'Köln Katedrali, Ren kıyısı ve tarihi sokaklar.', cover: 'cologne', favorite: false, createdAt: '2026-10-12' },
    { id: 't6', title: 'Los Angeles', city: 'Los Angeles', country: 'ABD', region: 'Kuzey Amerika', startDate: '2027-08-14', endDate: '2027-08-21', status: 'dream', budget: 115000, notes: 'Sahil yolları, Hollywood ve gün batımı.', cover: 'los-angeles', favorite: false, createdAt: '2026-10-25' },
    { id: 't7', title: 'Sofya', city: 'Sofya', country: 'Bulgaristan', region: 'Avrupa', startDate: '2027-09-03', endDate: '2027-09-06', status: 'planned', budget: 22000, notes: 'Tarihi sokaklar, parklar ve Vitoşa manzarası.', cover: 'sofia', favorite: false, createdAt: '2026-11-01' },
  ],
  activities: [
    { id: 'a1', tripId: 't1', date: '2027-04-12', time: '09:30', title: 'Göreme’ye varış ve otele yerleşme', location: 'Göreme', notes: 'Otele giriş saati teyit edilecek.', done: false },
    { id: 'a2', tripId: 't1', date: '2027-04-13', time: '05:45', title: 'Gün doğumu balon turu', location: 'Göreme Vadisi', notes: 'Hava koşullarına göre değişebilir.', done: false },
    { id: 'a3', tripId: 't1', date: '2027-04-13', time: '14:00', title: 'Aşk Vadisi yürüyüşü', location: 'Aşk Vadisi', notes: 'Yürüyüş ayakkabısı al.', done: false },
    { id: 'a4', tripId: 't1', date: '2027-04-14', time: '10:00', title: 'Göreme Açık Hava Müzesi', location: 'Göreme', notes: 'Bilet kontrolü yap.', done: false },
    { id: 'a5', tripId: 't2', date: '2027-03-28', time: '08:30', title: 'Fushimi Inari yürüyüşü', location: 'Fushimi Inari', notes: 'Erken gidilirse daha sakin olabilir.', done: false },
    { id: 'a6', tripId: 't2', date: '2027-03-29', time: '11:00', title: 'Arashiyama bambu ormanı', location: 'Arashiyama', notes: '', done: false },
    { id: 'a7', tripId: 't4', date: '2026-07-12', time: '10:00', title: 'Nusa Dua sahilinde yürüyüş', location: 'Nusa Dua', notes: '', done: true },
  ],
  expenses: [
    { id: 'e1', tripId: 't1', title: 'Konaklama kaporası', amount: 2800, category: 'stay', date: '2026-10-20' },
    { id: 'e2', tripId: 't1', title: 'Otobüs bileti', amount: 1350, category: 'transport', date: '2026-10-21' },
    { id: 'e3', tripId: 't2', title: 'Uçuş rezervasyonu', amount: 12900, category: 'transport', date: '2026-10-21' },
    { id: 'e4', tripId: 't4', title: 'Konaklama', amount: 19500, category: 'stay', date: '2026-07-10' },
    { id: 'e5', tripId: 't4', title: 'Uçak bileti', amount: 21800, category: 'transport', date: '2026-07-01' },
    { id: 'e6', tripId: 't4', title: 'Yemek ve kafe', amount: 8400, category: 'food', date: '2026-07-15' },
    { id: 'e7', tripId: 't4', title: 'Tekne turu', amount: 2100, category: 'activity', date: '2026-07-14' },
  ],
};

/**
 * Eski sürümlerde LocalStorage'a yazılan hazır örnek seyahatleri günceller.
 * Yalnızca uygulamanın eski örnek başlıklarını tanır. Kullanıcının kendi
 * verdiği başlığa sahip seyahatleri değiştirmez.
 */
const EXAMPLE_TITLES = {
  t1: ['Kapadokya kaçamağı', 'Kapadokya Rüyası'],
  t2: ['Kyoto’da sakura mevsimi', 'Kyoto Sakura'],
  t3: ['Amalfi kıyıları', 'Berlin Sokakları'],
  t4: ['Bali günlüğü', 'Bali Günlüğü'],
  t5: ['Paris’te bir hafta', 'Paris Kaçamağı'],
  t6: ['Norveç fiyortları', 'LA Günbatımı'],
  t7: ['Sofya Rotası'],
};

export function updateExampleTrips(trips) {
  return trips.map(trip => {
    const oldTitles = EXAMPLE_TITLES[trip.id] || [];
    if (!oldTitles.includes(trip.title)) return trip;

    const latest = seedData.trips.find(example => example.id === trip.id);
    if (!latest) return trip;

    // Kaydedilmiş bütçe, tarihler, durum ve favoriler korunur.
    // Yeni lokasyon ve başlık bilgileri yalnızca eski hazır kartlara uygulanır.
    return {
      ...trip,
      title: latest.title,
      city: latest.city,
      country: latest.country,
      region: latest.region,
      cover: latest.cover,
      notes: oldTitles.includes(trip.title) && trip.id === 't3'
        ? latest.notes
        : trip.notes,
    };
  });
}

export function migrateStoredData(data) {
  const trips = updateExampleTrips(data.trips);
  const seenLegacySample = data.trips.some(trip =>
    (EXAMPLE_TITLES[trip.id] || []).includes(trip.title)
  );

  // Altı hazır rotadan oluşan eski veri setini yediye çıkar.
  // Kişisel listelerde olmayan bir rotayı kendiliğinden ekleme.
  if (seenLegacySample && !trips.some(trip => trip.id === 't7')) {
    trips.push(structuredClone(seedData.trips.find(trip => trip.id === 't7')));
  }

  return {
    ...data,
    trips,
  };
}

export function safeRead(raw) {
  if (!raw) return structuredClone(seedData);
  try {
    const data = JSON.parse(raw);
    if (!data || !Array.isArray(data.trips) || !Array.isArray(data.activities) || !Array.isArray(data.expenses)) {
      return structuredClone(seedData);
    }

    const savedData = {
      trips: data.trips.filter(t => t && typeof t.id === 'string' && typeof t.title === 'string'),
      activities: data.activities.filter(a => a && typeof a.id === 'string' && typeof a.tripId === 'string'),
      expenses: data.expenses.filter(e => e && typeof e.id === 'string' && typeof e.tripId === 'string'),
    };

    return migrateStoredData(savedData);
  } catch {
    return structuredClone(seedData);
  }
}

export function makeId(prefix = 'id') {
  return `${prefix}_${globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2)}`;
}
export const money = amount => new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(Number(amount) || 0);
export const formatDate = date => date ? new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`)) : 'Tarih yok';
export const shortDate = date => date ? new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`)) : '—';
export function daysBetween(start, end) {
  if (!start || !end) return 0;
  const n = Math.round((Date.parse(`${end}T12:00:00Z`) - Date.parse(`${start}T12:00:00Z`)) / 86400000) + 1;
  return Number.isFinite(n) && n > 0 ? Math.min(n, 366) : 0;
}
export function daysForTrip(trip) {
  const total = daysBetween(trip.startDate, trip.endDate);
  return Array.from({ length: total }, (_, n) => new Date(Date.parse(`${trip.startDate}T12:00:00Z`) + n * 86400000).toISOString().slice(0, 10));
}
export function tripSpent(expenses, tripId) {
  const tripExpenses = expenses.filter(expense => expense.tripId === tripId);
  return tripExpenses.reduce((total, expense) => total + (Number(expense.amount) || 0), 0);
}
export function tripTotals(data, tripId) {
  const trip = data.trips.find(trip => trip.id === tripId);
  if (!trip) {
    return { budget: 0, spent: 0, remaining: 0, percent: 0 };
  }

  const budget = Number(trip.budget) || 0;
  const spent = tripSpent(data.expenses, tripId);
  const percent = budget > 0 ? Math.round((spent / budget) * 100) : 0;

  return { budget, spent, remaining: budget - spent, percent };
}
export function summary(data) {
  const budget = data.trips.reduce((total, trip) => total + (Number(trip.budget) || 0), 0);
  const spent = data.expenses.reduce((total, expense) => total + (Number(expense.amount) || 0), 0);

  return {
    total: data.trips.length,
    planned: data.trips.filter(trip => trip.status === 'planned').length,
    dream: data.trips.filter(trip => trip.status === 'dream').length,
    visited: data.trips.filter(trip => trip.status === 'visited').length,
    activities: data.activities.length,
    budget,
    spent,
    remaining: budget - spent,
  };
}
export function validateTrip(d) {
  if (!d.title?.trim() || !d.city?.trim() || !d.country?.trim()) return 'Seyahat adı, şehir ve ülke zorunludur.';
  if (d.title.trim().length > 90 || d.city.trim().length > 70 || d.country.trim().length > 70) return 'Başlık veya konum çok uzun.';
  if (!STATUSES[d.status]) return 'Geçersiz seyahat durumu.';
  if (!d.startDate || !d.endDate || daysBetween(d.startDate, d.endDate) < 1) return 'Geçerli bir başlangıç ve bitiş tarihi seçin.';
  if (daysBetween(d.startDate, d.endDate) > 90) return 'Bir seyahat en fazla 90 gün olabilir.';
  if (!Number.isFinite(Number(d.budget)) || Number(d.budget) < 0) return 'Bütçe sıfır veya daha büyük olmalı.';
  if (!COVERS.some(c => c.value === d.cover) && !['amalfi', 'norway', 'berlin'].includes(d.cover)) return 'Geçersiz kapak görseli.';
  return '';
}
export function upsertTrip(data, trip) {
  const exists = data.trips.some(existingTrip => existingTrip.id === trip.id);

  const trips = exists
    ? data.trips.map(existingTrip => existingTrip.id === trip.id ? trip : existingTrip)
    : [trip, ...data.trips];

  return { ...data, trips };
}
export function deleteTrip(data, tripId) {
  // Seyahati silerken o seyahatin etkinliklerini ve harcamalarını da kaldır.
  return {
    trips: data.trips.filter(trip => trip.id !== tripId),
    activities: data.activities.filter(activity => activity.tripId !== tripId),
    expenses: data.expenses.filter(expense => expense.tripId !== tripId),
  };
}
export function upsertItem(data, key, item) {
  // Etkinlikler ve harcamalar için ortak ekleme / güncelleme işlemi.
  const exists = data[key].some(existingItem => existingItem.id === item.id);
  const items = exists
    ? data[key].map(existingItem => existingItem.id === item.id ? item : existingItem)
    : [item, ...data[key]];

  return { ...data, [key]: items };
}
export function deleteItem(data, key, id) {
  const items = data[key].filter(item => item.id !== id);
  return { ...data, [key]: items };
}
export function validateActivity(a, data) {
  const trip = data.trips.find(t => t.id === a.tripId);
  if (!trip) return 'Önce bir seyahat seçin.';
  if (!a.title?.trim()) return 'Etkinlik adı zorunludur.';
  if (a.title.length > 100) return 'Etkinlik adı çok uzun.';
  if (!a.date || a.date < trip.startDate || a.date > trip.endDate) return 'Etkinlik tarihi seyahat aralığında olmalı.';
  if (!/^\d{2}:\d{2}$/.test(a.time || '')) return 'Geçerli bir saat seçin.';
  return '';
}
export function validateExpense(e, data) {
  if (!data.trips.some(t => t.id === e.tripId)) return 'Önce bir seyahat seçin.';
  if (!e.title?.trim()) return 'Harcama açıklaması zorunludur.';
  if (e.title.length > 100) return 'Açıklama çok uzun.';
  if (!Number.isFinite(Number(e.amount)) || Number(e.amount) <= 0) return 'Harcama tutarı sıfırdan büyük olmalı.';
  if (!EXPENSE_CATEGORIES[e.category]) return 'Geçersiz harcama kategorisi.';
  return '';
}
export function isValidImport(data) {
  if (!data || !Array.isArray(data.trips) || !Array.isArray(data.activities) || !Array.isArray(data.expenses)) {
    return false;
  }

  const tripsValid = data.trips.every(trip => !validateTrip(trip));
  const activitiesValid = data.activities.every(activity => !validateActivity(activity, data));
  const expensesValid = data.expenses.every(expense => !validateExpense(expense, data));
  return tripsValid && activitiesValid && expensesValid;
}
