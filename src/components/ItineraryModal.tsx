import { useEffect } from 'react';
import type { PackageCard } from '../types/campaign';

interface ItineraryModalProps {
  pkg: PackageCard | null;
  onClose: () => void;
  onEnquire: (pkgTitle: string) => void;
}

export function ItineraryModal({ pkg, onClose, onEnquire }: ItineraryModalProps) {
  useEffect(() => {
    if (!pkg) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [pkg, onClose]);

  if (!pkg) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <img src={pkg.img} alt={pkg.alt} />
          <button
            className="modal-close"
            type="button"
            onClick={onClose}
            aria-label="Close itinerary"
          >
            ×
          </button>
          <div className="modal-header-overlay">
            <div className="category" style={{ color: '#efc27d' }}>
              {pkg.category}
            </div>
            <h3 style={{ font: '500 22px Georgia, serif', margin: '4px 0 0' }}>
              {pkg.title}
            </h3>
          </div>
        </div>

        <div className="modal-body">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <div className="price">{pkg.price}</div>
            <div className="per">{pkg.per}</div>
          </div>

          <div className="route" style={{ marginTop: 18 }}>
            {pkg.route.map((stop, idx) => (
              <div className="route-row" key={idx}>
                <small>{stop.label}</small>
                {stop.value}
              </div>
            ))}
          </div>

          <p className="price-note">
            Guide example price per person. Final quotation depends on travel dates,
            group size, accommodation availability, and confirmed inclusions.
          </p>

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-green"
              style={{ flex: 1 }}
              onClick={() => {
                onEnquire(pkg.title);
                onClose();
              }}
            >
              REQUEST THIS ITINERARY
            </button>
            <button
              type="button"
              className="btn"
              style={{ background: 'var(--sand)', color: 'var(--forest)' }}
              onClick={onClose}
            >
              CLOSE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
