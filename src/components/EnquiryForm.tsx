import { useEffect, useState, type FormEvent } from 'react';
import {
  INTEREST_OPTIONS,
  TRAVELLER_OPTIONS,
  buildWhatsAppUrl,
} from '../data/shared';

interface EnquiryFormProps {
  defaultInterest?: string;
  selectedPackageTitle?: string | null;
  selectedDestination?: string | null;
  campaignSlug?: string;
}

export function EnquiryForm({
  defaultInterest = '',
  selectedPackageTitle,
  selectedDestination,
  campaignSlug,
}: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [travellers, setTravellers] = useState('');
  const [interest, setInterest] = useState(defaultInterest);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setInterest(defaultInterest);
    setSubmitted(false);
  }, [defaultInterest, campaignSlug]);

  useEffect(() => {
    if (selectedPackageTitle) {
      setNotes(`Interested in package: ${selectedPackageTitle}`);
      setSubmitted(false);
    }
  }, [selectedPackageTitle]);

  useEffect(() => {
    if (selectedDestination) {
      setNotes((prev) =>
        prev.includes(selectedDestination)
          ? prev
          : `Interested in visiting: ${selectedDestination}${prev ? ` | ${prev}` : ''}`
      );
      setSubmitted(false);
    }
  }, [selectedDestination]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappSummaryParts = [
    'Hello ASILI, I would like to plan a Tanzania safari.',
    name && `Name: ${name}`,
    phone && `Phone: ${phone}`,
    travellers && `Group: ${travellers}`,
    date && `Travel date: ${date}`,
    interest && `Experience: ${interest}`,
    notes && `Notes: ${notes}`,
  ].filter(Boolean);

  const whatsappUrl = buildWhatsAppUrl(whatsappSummaryParts.join(' | '));

  return (
    <div className="form-card" id="safariForm">
      <h3>Plan your Tanzania safari</h3>
      <p>Just a few details. Our team will contact you.</p>

      {submitted ? (
        <div className="form-summary-card">
          <h4>Enquiry ready for our Arusha team</h4>
          <p className="form-note success" style={{ textAlign: 'left', margin: 0 }}>
            Thanks, {name}! Review your trip summary below and send it directly via WhatsApp,
            or edit your details.
          </p>

          <div className="form-summary-list">
            <div>
              <strong>WhatsApp:</strong> {phone}
            </div>
            <div>
              <strong>Travellers:</strong> {travellers}
            </div>
            {date && (
              <div>
                <strong>Preferred date:</strong> {date}
              </div>
            )}
            {interest && (
              <div>
                <strong>Experience:</strong> {interest}
              </div>
            )}
            {notes && (
              <div>
                <strong>Notes:</strong> {notes}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a
              className="btn btn-green"
              style={{ flex: 1 }}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              SEND VIA WHATSAPP →
            </a>
            <button
              type="button"
              className="btn"
              style={{ background: 'var(--sand)', color: 'var(--forest)' }}
              onClick={() => setSubmitted(false)}
            >
              EDIT DETAILS
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="fields">
            <div>
              <label htmlFor="name">Your name *</label>
              <input
                id="name"
                name="name"
                required
                autoComplete="name"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="phone">WhatsApp number *</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="+ country code"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="date">When would you like to travel?</label>
              <input
                id="date"
                name="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="travellers">Travellers *</label>
              <select
                id="travellers"
                name="travellers"
                required
                value={travellers}
                onChange={(e) => setTravellers(e.target.value)}
              >
                <option value="">Select group size</option>
                {TRAVELLER_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="field full">
              <label htmlFor="interest">What would you like to do?</label>
              <select
                id="interest"
                name="interest"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
              >
                <option value="">Choose an experience</option>
                {INTEREST_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="field full">
              <label htmlFor="notes">Destinations, package, or preferences (optional)</label>
              <textarea
                id="notes"
                name="notes"
                placeholder="Tell us about preferred parks, lodges, or special occasions..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>

          <button className="btn btn-green" type="submit">
            REQUEST MY SAFARI →
          </button>

          <a
            className="form-whatsapp"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Prefer WhatsApp? Chat with our team
          </a>

          <p className="form-note" id="formNote">
            We’ll use your details only to respond to your safari enquiry. Connect this form
            to your email or CRM before publishing.
          </p>
        </form>
      )}
    </div>
  );
}
