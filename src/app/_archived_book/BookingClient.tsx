'use client';

import { useState, useEffect } from 'react';
import { createClient } from '../../lib/supabase/client';
import { Calendar, Clock, CheckCircle, Loader2, Phone } from 'lucide-react';

const SERVICES = [
  'Lawn Mowing',
  'Landscaping',
  'Hardscaping',
  'Lawn Care',
  'Property Cleanup',
  'Snow Removal',
];

const TIME_SLOTS = [
  '08:00', '09:00', '10:00', '11:00',
  '12:00', '13:00', '14:00', '15:00', '16:00',
];

const formatTime = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  const hour12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
  const ampm = h >= 12 ? 'PM' : 'AM';
  return `${hour12}:${m.toString().padStart(2, '0')} ${ampm}`;
};

// Min booking date: tomorrow
const minDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
};

// Max booking date: 90 days out
const maxDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 90);
  return d.toISOString().split('T')[0];
};

export default function BookingClient() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    service: '',
    date: '',
    time: '',
    name: '',
    phone: '',
    email: '',
    address: '',
    notes: '',
  });

  const [takenSlots, setTakenSlots] = useState<Set<string>>(new Set());
  const [loadingSlots, setLoadingSlots] = useState(false);

  const update = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  // Fetch taken slots whenever the date changes
  useEffect(() => {
    if (!form.date) {
      setTakenSlots(new Set());
      return;
    }
    setLoadingSlots(true);
    const supabase = createClient();
    supabase
      .rpc('get_taken_slots', { p_date: form.date })
      .then(({ data }) => {
        if (data) {
          setTakenSlots(new Set(data.map((r: { scheduled_time: string }) => r.scheduled_time.slice(0, 5))));
        }
        setLoadingSlots(false);
      });
  }, [form.date]);

  const submit = async () => {
    setError('');
    setLoading(true);

    const supabase = createClient();

    // Re-check the slot is still available before inserting
    if (form.time) {
      const { data: latest } = await supabase.rpc('get_taken_slots', { p_date: form.date });
      if (latest && latest.some((r: { scheduled_time: string }) => r.scheduled_time.slice(0, 5) === form.time)) {
        setError('That time was just taken. Please pick another.');
        setLoading(false);
        setStep(2);
        setForm((p) => ({ ...p, time: '' }));
        return;
      }
    }

    const { error: bookErr } = await supabase.from('bookings').insert({
      lead_id: null,
      customer_name: form.name,
      customer_phone: form.phone,
      customer_email: form.email || null,
      customer_address: form.address || null,
      service: form.service,
      scheduled_date: form.date,
      scheduled_time: form.time || null,
      notes: form.notes || null,
      status: 'pending',
    });

    if (bookErr) {
      console.error(bookErr);
      setError('Could not save your booking. Please try again or call us at 757-298-6757.');
      setLoading(false);
      return;
    }

    // DB trigger handles email + push notifications
    setSubmitted(true);
    setLoading(false);
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-cream pt-32 pb-20 px-4">
        <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-lg p-8 sm:p-12 text-center">
          <div className="w-20 h-20 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-gold" />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-forest mb-4">Booking Request Received!</h1>
          <p className="text-forest/70 text-lg mb-6">
            Thanks {form.name.split(' ')[0]}! We&apos;ll call you within one business day to confirm your <strong>{form.service}</strong> appointment for <strong>{new Date(form.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</strong>{form.time ? <> at <strong>{formatTime(form.time)}</strong></> : null}.
          </p>
          <a href="tel:+17572986757" className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-forest font-bold px-6 py-3 rounded-lg">
            <Phone className="w-5 h-5" /> Call 757-298-6757
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-cream pt-28 sm:pt-32 pb-20 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="font-serif text-4xl sm:text-5xl text-forest font-bold">Book a Service</h1>
          <p className="text-forest/60 mt-2">Newport News · Hampton · Yorktown</p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 rounded-full transition-all ${s === step ? 'w-12 bg-gold' : s < step ? 'w-8 bg-gold/50' : 'w-8 bg-forest/10'}`}
            />
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 sm:p-8">
          {/* STEP 1: Service */}
          {step === 1 && (
            <div>
              <h2 className="font-serif text-2xl text-forest mb-1">What do you need?</h2>
              <p className="text-forest/60 text-sm mb-5">Pick a service</p>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {SERVICES.map((s) => (
                  <button
                    key={s}
                    onClick={() => update('service', s)}
                    className={`p-4 rounded-xl border-2 text-left text-sm font-semibold transition-all ${
                      form.service === s
                        ? 'border-gold bg-gold/10 text-forest'
                        : 'border-forest/10 hover:border-forest/30 text-forest/70'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setStep(2)}
                disabled={!form.service}
                className="w-full bg-gold hover:bg-gold-light text-forest font-bold py-3 rounded-lg disabled:opacity-50"
              >
                Next: Pick a date →
              </button>
            </div>
          )}

          {/* STEP 2: Date + Time */}
          {step === 2 && (
            <div>
              <h2 className="font-serif text-2xl text-forest mb-1">Pick a date and time</h2>
              <p className="text-forest/60 text-sm mb-5">We&apos;ll confirm your slot within 1 business day</p>

              <label className="block text-sm font-semibold text-forest mb-2">
                <Calendar className="w-4 h-4 inline mr-1" /> Date
              </label>
              <input
                type="date"
                value={form.date}
                min={minDate()}
                max={maxDate()}
                onChange={(e) => update('date', e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-forest/20 mb-5"
              />

              <label className="block text-sm font-semibold text-forest mb-2">
                <Clock className="w-4 h-4 inline mr-1" /> Preferred time
                {loadingSlots && <Loader2 className="w-3 h-3 inline ml-2 animate-spin" />}
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-2">
                {TIME_SLOTS.map((t) => {
                  const taken = takenSlots.has(t);
                  return (
                    <button
                      key={t}
                      type="button"
                      disabled={taken || !form.date}
                      onClick={() => update('time', t)}
                      className={`px-3 py-2 rounded-lg text-sm font-semibold border transition-all ${
                        taken
                          ? 'border-forest/5 bg-forest/5 text-forest/30 line-through cursor-not-allowed'
                          : form.time === t
                          ? 'border-gold bg-gold/10 text-forest'
                          : 'border-forest/10 text-forest/70 hover:border-forest/30'
                      }`}
                    >
                      {formatTime(t)}
                    </button>
                  );
                })}
              </div>
              {form.date && takenSlots.size > 0 && (
                <p className="text-xs text-forest/50 mb-4">Crossed-out times are already booked.</p>
              )}
              {!form.date && (
                <p className="text-xs text-forest/50 mb-4">Pick a date above to see available times.</p>
              )}

              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 py-3 rounded-lg border border-forest/20 text-forest font-semibold">
                  ← Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!form.date}
                  className="flex-1 bg-gold hover:bg-gold-light text-forest font-bold py-3 rounded-lg disabled:opacity-50"
                >
                  Next: Your info →
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Customer info */}
          {step === 3 && (
            <div>
              <h2 className="font-serif text-2xl text-forest mb-1">Almost done!</h2>
              <p className="text-forest/60 text-sm mb-5">How can we reach you?</p>

              <div className="space-y-4 mb-6">
                <input
                  required
                  placeholder="Full name *"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-forest/20"
                />
                <input
                  required
                  type="tel"
                  placeholder="Phone number *"
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-forest/20"
                />
                <input
                  type="email"
                  placeholder="Email (optional)"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-forest/20"
                />
                <input
                  placeholder="Service address"
                  value={form.address}
                  onChange={(e) => update('address', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-forest/20"
                />
                <textarea
                  rows={3}
                  placeholder="Anything else we should know? (optional)"
                  value={form.notes}
                  onChange={(e) => update('notes', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-forest/20"
                />
              </div>

              {error && (
                <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="flex-1 py-3 rounded-lg border border-forest/20 text-forest font-semibold">
                  ← Back
                </button>
                <button
                  onClick={submit}
                  disabled={loading || !form.name || !form.phone}
                  className="flex-1 bg-gold hover:bg-gold-light text-forest font-bold py-3 rounded-lg disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Request Booking'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
