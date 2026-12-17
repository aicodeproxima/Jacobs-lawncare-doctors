'use client';

import { useEffect, useState, useCallback } from 'react';
import { createClient } from '../../../lib/supabase/client';
import type { Booking, BookingStatus } from '../../../lib/supabase/types';
import { Phone, Mail, MapPin, Loader2, RefreshCw, Calendar, X, Download } from 'lucide-react';

const csvEscape = (v: unknown) => {
  if (v === null || v === undefined) return '';
  const s = String(v).replace(/"/g, '""');
  return /[",\n]/.test(s) ? `"${s}"` : s;
};

const downloadBookingsCsv = (rows: Booking[]) => {
  const headers = ['Date', 'Time', 'Status', 'Customer', 'Phone', 'Email', 'Address', 'Service', 'Notes', 'Created'];
  const lines = [headers.join(',')];
  rows.forEach((b) => {
    lines.push([
      b.scheduled_date,
      b.scheduled_time || '',
      b.status,
      b.customer_name,
      b.customer_phone,
      b.customer_email || '',
      b.customer_address || '',
      b.service,
      b.notes || '',
      new Date(b.created_at).toLocaleString(),
    ].map(csvEscape).join(','));
  });
  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `bookings-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};

const STATUS_OPTIONS: { value: BookingStatus; label: string; color: string }[] = [
  { value: 'pending', label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'confirmed', label: 'Confirmed', color: 'bg-blue-100 text-blue-800' },
  { value: 'completed', label: 'Completed', color: 'bg-green-100 text-green-800' },
  { value: 'cancelled', label: 'Cancelled', color: 'bg-red-100 text-red-800' },
  { value: 'no_show', label: 'No-show', color: 'bg-gray-100 text-gray-700' },
];

const statusBadge = (s: BookingStatus) => STATUS_OPTIONS.find((o) => o.value === s)?.color ?? '';

const formatDate = (iso: string) =>
  new Date(iso + 'T00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

const formatTime = (t: string | null) => {
  if (!t) return '';
  const [h, m] = t.split(':').map(Number);
  const hour12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${hour12}:${m.toString().padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
};

export default function BookingsClient() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<BookingStatus | 'all' | 'upcoming'>('upcoming');
  const [selected, setSelected] = useState<Booking | null>(null);

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase
      .from('bookings')
      .select('*')
      .order('scheduled_date', { ascending: true })
      .order('scheduled_time', { ascending: true });
    setBookings((data as Booking[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchBookings();
    const supabase = createClient();
    const channel = supabase
      .channel('bookings-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'bookings' }, () => fetchBookings())
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchBookings]);

  const updateStatus = async (id: string, status: BookingStatus) => {
    const supabase = createClient();
    await supabase.from('bookings').update({ status }).eq('id', id);
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    if (selected?.id === id) setSelected({ ...selected, status });
  };

  const today = new Date().toISOString().split('T')[0];
  const filtered = bookings.filter((b) => {
    if (filter === 'all') return true;
    if (filter === 'upcoming') return b.scheduled_date >= today && b.status !== 'cancelled';
    return b.status === filter;
  });

  return (
    <div>
      <div className="flex items-start justify-between mb-6 gap-4 flex-wrap">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl text-forest">Bookings</h1>
          <p className="text-forest/60 text-sm mt-1">{bookings.length} total · live updating</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => downloadBookingsCsv(filtered)}
            disabled={filtered.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-forest/10 rounded-lg hover:bg-forest/5 text-sm disabled:opacity-50"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
          <button
            onClick={fetchBookings}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-forest/10 rounded-lg hover:bg-forest/5 text-sm"
          >
            <RefreshCw className="w-4 h-4" /> Refresh
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => setFilter('upcoming')}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
            filter === 'upcoming' ? 'bg-forest text-cream' : 'bg-white border border-forest/10 text-forest/70'
          }`}
        >
          Upcoming
        </button>
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
            filter === 'all' ? 'bg-forest text-cream' : 'bg-white border border-forest/10 text-forest/70'
          }`}
        >
          All
        </button>
        {STATUS_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setFilter(opt.value)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
              filter === opt.value ? 'bg-forest text-cream' : 'bg-white border border-forest/10 text-forest/70'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-forest/30" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-forest/10">
          <p className="text-forest/50">No bookings.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-forest/10 overflow-hidden">
          {filtered.map((b) => (
            <button
              key={b.id}
              onClick={() => setSelected(b)}
              className="w-full text-left px-4 sm:px-6 py-4 border-b border-forest/5 hover:bg-forest/[0.02] flex items-start justify-between gap-4 last:border-b-0"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-forest">{b.customer_name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${statusBadge(b.status)}`}>
                    {b.status.replace('_', ' ')}
                  </span>
                </div>
                <div className="text-sm text-forest/70 mt-1 flex items-center gap-3 flex-wrap">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {formatDate(b.scheduled_date)} {formatTime(b.scheduled_time)}</span>
                  <span>· {b.service}</span>
                </div>
              </div>
              <div className="text-xs text-forest/50 whitespace-nowrap flex items-center gap-1">
                <Phone className="w-3 h-3" /> {b.customer_phone}
              </div>
            </button>
          ))}
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center sm:p-4" onClick={() => setSelected(null)}>
          <div
            className="bg-cream w-full sm:max-w-lg sm:rounded-2xl rounded-t-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-cream border-b border-forest/10 px-5 py-4 flex items-center justify-between">
              <h2 className="font-serif text-2xl text-forest">{selected.customer_name}</h2>
              <button onClick={() => setSelected(null)} aria-label="Close">
                <X className="w-5 h-5 text-forest/60" />
              </button>
            </div>

            <div className="p-5 space-y-5">
              <div>
                <label className="block text-xs font-bold text-forest/60 uppercase mb-2">Status</label>
                <div className="flex flex-wrap gap-2">
                  {STATUS_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => updateStatus(selected.id, opt.value)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                        selected.status === opt.value ? opt.color : 'bg-white border border-forest/10 text-forest/60'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-forest/10 rounded-lg p-4 space-y-2 text-sm">
                <div className="flex items-center gap-2 text-forest">
                  <Calendar className="w-4 h-4" />
                  <strong>{formatDate(selected.scheduled_date)}</strong>
                  {selected.scheduled_time && <span>at {formatTime(selected.scheduled_time)}</span>}
                </div>
                <div className="text-forest"><strong>Service:</strong> {selected.service}</div>
              </div>

              <div className="space-y-2 text-sm">
                <a href={`tel:${selected.customer_phone}`} className="flex items-center gap-2 text-forest hover:text-gold">
                  <Phone className="w-4 h-4" /> {selected.customer_phone}
                </a>
                {selected.customer_email && (
                  <a href={`mailto:${selected.customer_email}`} className="flex items-center gap-2 text-forest hover:text-gold break-all">
                    <Mail className="w-4 h-4 flex-shrink-0" /> {selected.customer_email}
                  </a>
                )}
                {selected.customer_address && (
                  <div className="flex items-start gap-2 text-forest">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" /> {selected.customer_address}
                  </div>
                )}
              </div>

              {selected.notes && (
                <div>
                  <label className="block text-xs font-bold text-forest/60 uppercase mb-2">Customer notes</label>
                  <p className="text-sm text-forest/80 bg-white p-3 rounded-lg border border-forest/10 whitespace-pre-wrap">
                    {selected.notes}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
