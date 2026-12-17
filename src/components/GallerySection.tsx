import { useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/siteData';

const CATEGORIES: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Solar Parks',
  'GSS & Switchyards',
  'DTH Piling',
  'Boundary & Civil',
  'Rooftop Solar',
];

export function GallerySection() {
  const [category, setCategory] = useState<'All' | GalleryPhoto['category']>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visiblePhotos = useMemo(() => {
    if (category === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === category);
  }, [category]);

  const openPhoto = (idx: number) => {
    setActiveIndex(idx);
    dialogRef.current?.showModal();
  };

  const closePhoto = () => {
    dialogRef.current?.close();
    setActiveIndex(null);
  };

  const activePhoto = activeIndex !== null ? visiblePhotos[activeIndex] : null;

  const stepPhoto = (dir: -1 | 1) => {
    if (activeIndex === null || visiblePhotos.length === 0) return;
    setActiveIndex((activeIndex + dir + visiblePhotos.length) % visiblePhotos.length);
  };

  return (
    <section id="gallery" className="section section-subtle">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Field Engineering Gallery
          </div>
          <h2>Real sites. Real steel. Real megawatts.</h2>
          <p>
            Every photograph captures on-ground execution—from crawler DTH piling and precast
            compound walls to 33 kV / 132 kV substation commissioning.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter gallery by project type">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className="filter-pill"
              aria-pressed={category === cat}
              onClick={() => {
                setCategory(cat);
                setActiveIndex(null);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {visiblePhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              className="gallery-item reveal-on-scroll"
              onClick={() => openPhoto(idx)}
              aria-label={`View ${photo.title}`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" width={640} height={480} />
              <div className="gallery-item-meta">
                <div className="gallery-item-cat">{photo.category}</div>
                <div className="gallery-item-title">{photo.title}</div>
              </div>
            </button>
          ))}
        </div>

        <dialog
          ref={dialogRef}
          className="lightbox-dialog"
          aria-labelledby="lightbox-title"
          onCancel={() => setActiveIndex(null)}
          onClick={(e) => {
            if (e.target === dialogRef.current) closePhoto();
          }}
        >
          {activePhoto && (
            <div className="lightbox-body">
              <img src={activePhoto.src} alt={activePhoto.alt} />
              <div className="lightbox-foot">
                <div>
                  <div className="gallery-item-cat">{activePhoto.category}</div>
                  <h3 id="lightbox-title" style={{ fontSize: '1.15rem' }}>
                    {activePhoto.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    {activePhoto.caption}
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => stepPhoto(-1)}
                    aria-label="Previous photo"
                  >
                    <ChevronLeft size={19} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => stepPhoto(1)}
                    aria-label="Next photo"
                  >
                    <ChevronRight size={19} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={closePhoto}
                    aria-label="Close photo viewer"
                    autoFocus
                  >
                    <X size={19} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </dialog>
      </div>
    </section>
  );
}
