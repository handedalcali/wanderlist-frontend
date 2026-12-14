import React, { useEffect } from 'react';
import Icon from './Icon.jsx';
export default function Modal({ title, subtitle, onClose, children, wide = false }) {
  useEffect(() => {
    const key = e => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', key);
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', key);
      document.body.style.overflow = old;
    };
  }, [onClose]);
  return <div className="modal-layer" role="presentation" onMouseDown={e => e.target === e.currentTarget && onClose()}><section className={`modal-panel ${wide ? 'modal-wide' : ''}`} role="dialog" aria-modal="true" aria-label={title}>
    <div className="modal-heading">
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <button className="icon-button" onClick={onClose} aria-label="Pencereyi kapat"><Icon name="close" size={21} /></button>
    </div>
    {children}
  </section></div>;
}
