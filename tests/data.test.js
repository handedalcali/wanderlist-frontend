import { PHOTO_FILES, getDestinationPhotoPath } from '../src/lib/photos.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { seedData,safeRead,summary,daysBetween,daysForTrip,tripTotals,validateTrip,validateActivity,validateExpense,upsertTrip,deleteTrip,upsertItem,deleteItem,isValidImport,updateExampleTrips,migrateStoredData } from '../src/lib/data.js';
const copy=()=>structuredClone(seedData);
test('Başlangıç verileri yapı olarak geçerli',()=>{const d=copy();assert.equal(d.trips.length,7);assert.equal(d.activities.length,7);assert.equal(d.expenses.length,7)});
test('Bozuk LocalStorage içeriği örnek veriye döner',()=>{assert.equal(safeRead('{this-is-not-json').trips.length,7);assert.equal(safeRead('{}').trips.length,7)});
test('Yeni seyahat ekleme ve listeleme',()=>{const d=copy();const trip={...d.trips[0],id:'new-one',title:'Yeni Gezi'};const next=upsertTrip(d,trip);assert.equal(next.trips.length,8);assert.equal(next.trips[0].title,'Yeni Gezi');assert.equal(d.trips.length,7)});
test('Var olan seyahati güncelleme',()=>{const d=copy();const t={...d.trips.find(x=>x.id==='t1'),title:'Güncellendi',budget:20000};const next=upsertTrip(d,t);assert.equal(next.trips.length,7);assert.equal(next.trips.find(x=>x.id==='t1').budget,20000)});
test('Seyahat silme ilişkili etkinlik ve harcamaları da siler',()=>{const d=copy();const next=deleteTrip(d,'t1');assert.equal(next.trips.length,6);assert.equal(next.activities.some(x=>x.tripId==='t1'),false);assert.equal(next.expenses.some(x=>x.tripId==='t1'),false)});
test('Etkinlik ekleme, güncelleme ve silme',()=>{let d=copy();const a={id:'test',tripId:'t1',title:'Yürüyüş',date:'2027-04-12',time:'08:30',done:false};d=upsertItem(d,'activities',a);assert.equal(d.activities.length,8);d=upsertItem(d,'activities',{...a,done:true});assert.equal(d.activities.find(x=>x.id==='test').done,true);d=deleteItem(d,'activities','test');assert.equal(d.activities.length,7)});
test('Harcama ekleme, güncelleme ve silme',()=>{let d=copy();const e={id:'test',tripId:'t1',title:'Bilet',amount:500,category:'activity',date:'2026-11-23'};d=upsertItem(d,'expenses',e);assert.equal(tripTotals(d,'t1').spent,4650);d=upsertItem(d,'expenses',{...e,amount:300});assert.equal(tripTotals(d,'t1').spent,4450);d=deleteItem(d,'expenses','test');assert.equal(tripTotals(d,'t1').spent,4150)});
test('Tarih aralığı başlangıç ve bitiş dahil hesaplanır',()=>{assert.equal(daysBetween('2027-04-12','2027-04-17'),6);assert.equal(daysForTrip(copy().trips.find(x=>x.id==='t1')).length,6);assert.equal(daysBetween('2027-04-20','2027-04-17'),0)});
test('Özet ve bütçe hesaplama doğru',()=>{const s=summary(copy());assert.equal(s.total,7);assert.equal(s.planned,3);assert.equal(s.visited,1);assert.equal(s.dream,3);assert.equal(tripTotals(copy(),'t1').remaining,14350)});
test('Geçersiz gezi tarihleri ve bütçe reddedilir',()=>{const t=copy().trips[0];assert.match(validateTrip({...t,endDate:'2025-01-01'}),/tarih/i);assert.match(validateTrip({...t,budget:-1}),/Bütçe/);assert.equal(validateTrip(t),'')});
test('Etkinlik geçersiz seyahat tarihiyle oluşturulamaz',()=>{const d=copy();assert.match(validateActivity({...d.activities[0],date:'2028-01-01'},d),/tarih/i);assert.equal(validateActivity(d.activities[0],d),'')});
test('Harcama tutarı ve kategorisi kontrol edilir',()=>{const d=copy();assert.match(validateExpense({...d.expenses[0],amount:0},d),/tutar/i);assert.match(validateExpense({...d.expenses[0],category:'invalid'},d),/kategori/i);assert.equal(validateExpense(d.expenses[0],d),'')});
test('Yedek dosyası doğrulanır',()=>{assert.equal(isValidImport(copy()),true);assert.equal(isValidImport({trips:[],activities:[],expenses:[]}),true);assert.equal(isValidImport({trips:[{id:'1'}],activities:[],expenses:[]}),false)});
test('Yeni örnek destinasyonların tümü bulunur', () => { const d = copy(); assert.deepEqual(new Set(d.trips.map(t => t.title)), new Set(['Paris', 'Kapadokya', 'Bali', 'Kyoto', 'Köln', 'Los Angeles', 'Sofya'])); assert.equal(isValidImport(d), true); });


test('Eski örnek destinasyonlar kişisel kayıtlara dokunmadan güncellenir', () => {
  const old = [
    { id: 't3', title: 'Berlin Sokakları', city: 'Berlin', country: 'Almanya', cover: 'berlin', notes: 'Sokak sanatı, müzeler ve şehir turu.' },
    { id: 'custom', title: 'Berlin Sokakları', city: 'Berlin', cover: 'berlin' },
    { id: 't5', title: 'Kişisel Paris Planım', city: 'Paris', cover: 'paris' },
  ];
  const result = updateExampleTrips(old);
  assert.equal(result[0].title, 'Köln');
  assert.equal(result[0].city, 'Köln');
  assert.equal(result[0].cover, 'cologne');
  assert.equal(result[1].title, 'Berlin Sokakları');
  assert.equal(result[2].title, 'Kişisel Paris Planım');
});


test('Yedi destinasyon için yerel fotoğraf adları tanımlıdır', () => {
  assert.equal(PHOTO_FILES.cologne, 'cologne.jpg');
  assert.equal(PHOTO_FILES.bali, 'bali.jpg');
  for (const trip of seedData.trips) {
    assert.ok(getDestinationPhotoPath(trip.cover), `${trip.title} fotoğraf yolu eksik`);
  }
});


test('İlk sürümdeki altı seyahat yedi destinasyona taşınır', () => {
  const old = [
    { id: 't1', title: 'Kapadokya kaçamağı', city: 'Nevşehir', country: 'Türkiye', cover: 'cappadocia', budget: 18500 },
    { id: 't2', title: 'Kyoto’da sakura mevsimi', city: 'Kyoto', country: 'Japonya', cover: 'kyoto' },
    { id: 't3', title: 'Amalfi kıyıları', city: 'Amalfi', country: 'İtalya', cover: 'amalfi' },
    { id: 't4', title: 'Bali günlüğü', city: 'Ubud', country: 'Endonezya', cover: 'bali' },
    { id: 't5', title: 'Paris’te bir hafta', city: 'Paris', country: 'Fransa', cover: 'paris' },
    { id: 't6', title: 'Norveç fiyortları', city: 'Bergen', country: 'Norveç', cover: 'norway' },
  ];
  const result = migrateStoredData({ trips: old, activities: [], expenses: [] });
  assert.equal(result.trips.length, 7);
  assert.deepEqual(new Set(result.trips.map(t => t.title)), new Set([
    'Paris', 'Kapadokya', 'Bali', 'Kyoto', 'Köln', 'Los Angeles', 'Sofya',
  ]));
  assert.equal(result.trips.find(t => t.id === 't3').cover, 'cologne');
  assert.equal(result.trips.find(t => t.id === 't6').country, 'ABD');
  assert.equal(result.trips.find(t => t.id === 't1').budget, 18500);
});

test('Kullanıcının eklediği ve yeniden adlandırdığı kayıtlar korunur', () => {
  const own = {
    trips: [{ id: 't1', title: 'Kendi gezi planım', city: 'Nevşehir', country: 'Türkiye', cover: 'cappadocia' }],
    activities: [], expenses: [],
  };
  const result = migrateStoredData(own);
  assert.equal(result.trips.length, 1);
  assert.equal(result.trips[0].title, 'Kendi gezi planım');
});


test('Eski kapak kodları doğru yerel fotoğrafa yönlendirilir', () => {
  assert.equal(getDestinationPhotoPath('amalfi'), '/photos/cologne.jpg');
  assert.equal(getDestinationPhotoPath('berlin'), '/photos/cologne.jpg');
  assert.equal(getDestinationPhotoPath('norway'), '/photos/los-angeles.jpg');
  assert.equal(getDestinationPhotoPath('bilinmeyen'), null);
});
