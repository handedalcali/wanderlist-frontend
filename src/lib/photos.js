// Görseller artık internetten aranmıyor. Hepsi public/photos klasöründe.
export const PHOTO_FILES = {
  paris: 'paris.jpg',
  cappadocia: 'cappadocia.jpg',
  bali: 'bali.jpg',
  kyoto: 'kyoto.jpg',
  cologne: 'cologne.jpg',
  'los-angeles': 'los-angeles.jpg',
  sofia: 'sofia.jpg',
};

// Eski sürümlerden kalmış kapak kodları için uyumluluk.
const OLD_COVERS = {
  amalfi: 'cologne',
  berlin: 'cologne',
  norway: 'los-angeles',
};

export function getDestinationPhotoPath(cover) {
  const city = OLD_COVERS[cover] || cover;
  const file = PHOTO_FILES[city];

  return file ? `/photos/${file}` : null;
}
