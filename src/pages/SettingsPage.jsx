import React, { useRef } from 'react';
import Icon from '../components/Icon.jsx';
import { Heading } from './Dashboard.jsx';
export default function SettingsPage({ data, onExport, onImport, onReset, theme, onToggleTheme, onClear }) {
  const inputRef = useRef(null);
  const handleFile = async e => {
    const file = e.target.files?.[0];
    if (file) {
      await onImport(file);
      e.target.value = '';
    }
  };
  return <div className="page-content settings-page">
    <Heading eyebrow="KENDİ ALANIN" title="Ayarlar & Veriler" sub="Verilerini yönet, uygulamayı kendine göre ayarla." />
    <div className="settings-sections">
      <div className="panel settings-card">
        <div className="settings-card-icon"><Icon name="download" size={23} /></div>
        <div>
          <h3>Verilerini dışa aktar</h3>
          <p>Seyahat, etkinlik ve harcama kayıtlarının tamamını JSON olarak bilgisayarına indir.</p>
          <button className="btn btn-soft" onClick={onExport}><Icon name="download" size={18} /> JSON indir</button>
        </div>
      </div>
      <div className="panel settings-card">
        <div className="settings-card-icon orange-bg"><Icon name="upload" size={23} /></div>
        <div>
          <h3>Yedekten geri yükle</h3>
          <p>WanderList'ten aldığın bir JSON yedeğini yükle. Mevcut verilerin yerine geçer.</p>
          <input type="file" accept=".json,application/json" className="visually-hidden" ref={inputRef} onChange={handleFile} />
          <button className="btn btn-soft" onClick={() => inputRef.current?.click()}><Icon name="upload" size={18} /> JSON dosyası seç</button>
        </div>
      </div>
      <div className="panel settings-card">
        <div className="settings-card-icon blue-bg"><Icon name="moon" size={23} /></div>
        <div>
          <h3>Görünüm tercihi</h3>
          <p>Koyu ve açık görünüm arasında geçiş yap. Tercihin bu cihazda saklanır.</p>
          <button className="btn btn-soft" onClick={onToggleTheme}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
            {theme === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç'}
          </button>
        </div>
      </div>
      <div className="panel settings-card">
        <div className="settings-card-icon danger-bg"><Icon name="trash" size={23} /></div>
        <div>
          <h3>Örnek verilere dön</h3>
          <p>Kayıtlarını silip başlangıçtaki yedi örnek seyahatle yeniden başlayabilirsin.</p>
          <button className="btn btn-danger-outline" onClick={onReset}><Icon name="trash" size={18} /> Verileri sıfırla</button>
        </div>
      </div>
    </div>
    <div className="privacy-note">
      <Icon name="info" size={19} />
      <div>
        <strong>Gizlilik ve veri saklama</strong>
        <p>WanderList bu sürümde sunucuya veri göndermez. Verilerin tarayıcı LocalStorage alanında tutulur; farklı cihaz veya tarayıcılarla otomatik senkronize olmaz. Tarayıcı verilerini silersen kayıtların kaybolabilir. Yedek almanı öneririz.</p>
      </div>
    </div>
  </div>;
}
