import React, { useEffect, useState } from 'react';
import { getDestinationPhotoPath } from '../lib/photos.js';

export default function DestinationImage({
  cover,
  alt,
  className = '',
  loading = 'lazy',
}) {
  const imagePath = getDestinationPhotoPath(cover);
  const [imageMissing, setImageMissing] = useState(false);

  useEffect(() => {
    setImageMissing(false);
  }, [imagePath]);

  // Fotoğraf henüz eklenmediyse kırık resim simgesi yerine sade bir alan göster.
  if (!imagePath || imageMissing) {
    return (
      <div
        className={`${className} destination-image-missing`}
        role="img"
        aria-label={alt || 'Fotoğraf henüz eklenmedi'}
      >
        <span>Fotoğraf eklenmedi</span>
      </div>
    );
  }

  return (
    <img
      className={className}
      src={imagePath}
      alt={alt}
      loading={loading}
      onError={() => setImageMissing(true)}
    />
  );
}
