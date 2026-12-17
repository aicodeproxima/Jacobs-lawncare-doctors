'use client';

import { useEffect, useState, useCallback } from 'react';
import { createClient } from '../../../lib/supabase/client';
import type { Lead, LeadStatus } from '../../../lib/supabase/types';
import { Phone, Mail, MapPin, Loader2, RefreshCw, Search, X, Download, CalendarPlus } from 'lucide-react';

const SERVICES = ['Lawn Mowing', 'Landscaping', 'Hardscaping', 'Lawn Care', 'Property Cleanup', 'Snow Removal'];

const csvEscape = (v: unknown) => {
  if (v === null || v === undefined) return '';
  const s = String(v).replace(/"/g, '""');
  return /[",\n]/.test(s) ? `"${s}"` : s;
};

const downloadCsv = (rows: Lead[]) => {
  const headers = ['Created', 'Status', 'Name', 'Phone', 'Email', 'Address', 'Service', 'Message', 'Notes', 'Source'];
  const lines = [headers.join(',')];
  rows.forEach((l) => {
    lines.push([
      new Date(l.created_at).toLocaleString(),
      l.status,
      l.name,
      l.phone,
      l.email || '',
      l.address || '',
      l.service || '',
      l.message || '',
      l.notes || '',
      l.source || '',
    ].map(csvEscape).join(','));
  });
  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `leads-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};

const STATUS_OPTIONS: { value: LeadStatus; label: string; color: string }[] = [
  { value: 'new', label: 'New', color: 'bg-blue-100 text-blue-800' },
  { value: 'contacted', label: 'Contacted', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'quoted', label: 'Quoted', color: 'bg-purple-100 text-purple-800' },
  { value: 'won', label: 'Won', color: 'bg-green-100 text-green-800' },
  { value: 'lost', label: 'Lost', color: 'bg-red-100 text-red-800' },
  { value: 'archived', label: 'Archived', color: 'bg-gray-100 text-gray-700' },
];

const statusBadge = (status: LeadStatus) => {
  const opt = STATUS_OPTIONS.find((s) => s.value === status);
  return opt?.color ?? 'bg-gray-100 text-gray-700';
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });

export default function LeadsClient() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<LeadStatus | 'all'>('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Lead | null>(null);
  const [savingNotes, setSavingNotes] = useState(false);
  const [notesDraft, setNotesDraft] = useState('');
  const [showSchedule, setShowSchedule] = useState(false);
  const [scheduleForm, setScheduleForm] = useState({ date: '', time: '', service: '' });
  const [scheduling, setScheduling] = useState(false);
  const [scheduleMsg, setScheduleMsg] = useState('');

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) console.error(error);
    setLeads((data as Lead[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchLeads();
    // realtime subscription
    const supabase = createClient();
    const channel = supabase
      .channel('leads-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'leads' }, () => fetchLeads())
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchLeads]);

  const updateStatus = async (id: string, status: LeadStatus) => {
    const supabase = createClient();
    await supabase.from('leads').update({ status }).eq('id', id);
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    if (selected?.id === id) setSelected({ ...selected, status });
  };

  const saveNotes = async () => {
    if (!selected) return;
    setSavingNotes(true);
    const supabase = createClient();
    await supabase.from('leads').update({ notes: notesDraft }).eq('id', selected.id);
    setLeads((prev) => prev.map((l) => (l.id === selected.id ? { ...l, notes: notesDraft } : l)));
    setSelected({ ...selected, notes: notesDraft });
    setSavingNotes(false);
  };

  const openSchedule = () => {
    if (!selected) return;
    setScheduleForm({ date: '', time: '', service: selected.service || '' });
    setScheduleMsg('');
    setShowSchedule(true);
  };

  const submitSchedule = async () => {
    if (!selected || !scheduleForm.date || !scheduleForm.service) {
      setScheduleMsg('Date and service are required.');
      return;
    }
    setScheduling(true);
    setScheduleMsg('');
    const supabase = createClient();
    const { error: bookErr } = await supabase.from('bookings').insert({
      lead_id: selected.id,
      customer_name: selected.name,
      customer_phone: selected.phone,
      customer_email: selected.email,
      customer_address: selected.address,
      service: scheduleForm.service,
      scheduled_date: scheduleForm.date,
      scheduled_time: scheduleForm.time || null,
      status: 'confirmed',
      notes: 'Scheduled by admin from lead',
    });
    if (bookErr) {
      setScheduleMsg('Failed to create booking: ' + bookErr.message);
      setScheduling(false);
      return;
    }
    // Bump lead status to quoted if still 'new'
    if (selected.status === 'new') {
      await supabase.from('leads').update({ status: 'quoted' }).eq('id', selected.id);
      setLeads((prev) => prev.map((l) => (l.id === selected.id ? { ...l, status: 'quoted' } : l)));
      setSelected({ ...selected, status: 'quoted' });
    }
    setScheduling(false);
    setShowSchedule(false);
    setScheduleMsg('');
  };

  const filtered = leads.filter((l) => {
    if (filter !== 'all' && l.status !== filter) return false;
    if (search) {
      const s = search.toLowerCase();
      return (
        l.name.toLowerCase().includes(s) ||
        l.phone.toLowerCase().includes(s) ||
        l.email?.toLowerCase().includes(s) ||
        l.service?.toLowerCase().includes(s)
      );
    }
    return true;
  });

  const counts = STATUS_OPTIONS.reduce<Record<string, number>>(
    (acc, { value }) => ({ ...acc, [value]: leads.filter((l) => l.status === value).length }),
    { all: leads.length }
  );

  return (
    <div>
      <div className="flex items-start justify-between mb-6 gap-4 flex-wrap">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl text-forest">Leads</h1>
          <p className="text-forest/60 text-sm mt-1">{leads.length} total · live updating</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => downloadCsv(filtered)}
            disabled={filtered.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-forest/10 rounded-lg hover:bg-forest/5 text-sm disabled:opacity-50"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
          <button
            onClick={fetchLeads}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-forest/10 rounded-lg hover:bg-forest/5 text-sm"
          >
            <RefreshCw className="w-4 h-4" /> Refresh
          </button>
        </div>
      </div>

      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
            filter === 'all' ? 'bg-forest text-cream' : 'bg-white border border-forest/10 text-forest/70'
          }`}
        >
          All ({counts.all})
        </button>
        {STATUS_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setFilter(opt.value)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
              filter === opt.value ? 'bg-forest text-cream' : 'bg-white border border-forest/10 text-forest/70'
            }`}
          >
            {opt.label} ({counts[opt.value] || 0})
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-4 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-forest/40" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, phone, email, service..."
          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-forest/10 bg-white focus:border-gold focus:outline-none text-sm"
        />
      </div>

      {/* List */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-forest/30" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-forest/10">
          <p className="text-forest/50">No leads found.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-forest/10 overflow-hidden">
          {filtered.map((lead) => (
            <button
              key={lead.id}
              onClick={() => {
                setSelected(lead);
                setNotesDraft(lead.notes || '');
              }}
              className="w-full text-left px-4 sm:px-6 py-4 border-b border-forest/5 hover:bg-forest/[0.02] flex items-start justify-between gap-4 last:border-b-0"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-forest">{lead.name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${statusBadge(lead.status)}`}>
                    {lead.status}
                  </span>
                </div>
                <div className="text-sm text-forest/70 mt-1 flex items-center gap-3 flex-wrap">
                  <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {lead.phone}</span>
                  {lead.service && <span>· {lead.service}</span>}
                </div>
                {lead.message && (
                  <p className="text-sm text-forest/60 mt-1 line-clamp-1">{lead.message}</p>
                )}
              </div>
              <div className="text-xs text-forest/50 whitespace-nowrap">{formatDate(lead.created_at)}</div>
            </button>
          ))}
        </div>
      )}

      {/* Detail drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center sm:p-4" onClick={() => setSelected(null)}>
          <div
            className="bg-cream w-full sm:max-w-lg sm:rounded-2xl rounded-t-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-cream border-b border-forest/10 px-5 py-4 flex items-center justify-between">
              <h2 className="font-serif text-2xl text-forest">{selected.name}</h2>
              <button onClick={() => setSelected(null)} aria-label="Close">
                <X className="w-5 h-5 text-forest/60" />
              </button>
            </div>

            <div className="p-5 space-y-5">
              {/* Status selector */}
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

              {/* Schedule appointment */}
              <button
                onClick={openSchedule}
                className="w-full flex items-center justify-center gap-2 bg-forest hover:bg-forest-dark text-cream font-semibold py-2.5 rounded-lg text-sm"
              >
                <CalendarPlus className="w-4 h-4" /> Schedule appointment
              </button>

              {showSchedule && (
                <div className="bg-white border border-gold/30 rounded-lg p-4 space-y-3">
                  <div className="font-semibold text-forest text-sm">New booking for {selected.name}</div>
                  <div>
                    <label className="block text-xs text-forest/60 mb-1">Service</label>
                    <select
                      value={scheduleForm.service}
                      onChange={(e) => setScheduleForm({ ...scheduleForm, service: e.target.value })}
                      className="w-full px-3 py-2 rounded border border-forest/20 text-sm"
                    >
                      <option value="">Select service…</option>
                      {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs text-forest/60 mb-1">Date</label>
                      <input
                        type="date"
                        value={scheduleForm.date}
                        onChange={(e) => setScheduleForm({ ...scheduleForm, date: e.target.value })}
                        className="w-full px-3 py-2 rounded border border-forest/20 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-forest/60 mb-1">Time (optional)</label>
                      <input
                        type="time"
                        value={scheduleForm.time}
                        onChange={(e) => setScheduleForm({ ...scheduleForm, time: e.target.value })}
                        className="w-full px-3 py-2 rounded border border-forest/20 text-sm"
                      />
                    </div>
                  </div>
                  {scheduleMsg && <div className="text-xs text-red-600">{scheduleMsg}</div>}
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowSchedule(false)}
                      className="flex-1 py-2 rounded border border-forest/20 text-sm text-forest"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={submitSchedule}
                      disabled={scheduling}
                      className="flex-1 py-2 rounded bg-gold hover:bg-gold-light text-forest font-semibold text-sm disabled:opacity-50"
                    >
                      {scheduling ? 'Saving…' : 'Confirm booking'}
                    </button>
                  </div>
                </div>
              )}

              {/* Contact */}
              <div className="space-y-2 text-sm">
                <a href={`tel:${selected.phone}`} className="flex items-center gap-2 text-forest hover:text-gold">
                  <Phone className="w-4 h-4" /> {selected.phone}
                </a>
                {selected.email && (
                  <a href={`mailto:${selected.email}`} className="flex items-center gap-2 text-forest hover:text-gold break-all">
                    <Mail className="w-4 h-4 flex-shrink-0" /> {selected.email}
                  </a>
                )}
                {selected.address && (
                  <div className="flex items-start gap-2 text-forest">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" /> {selected.address}
                  </div>
                )}
                {selected.service && (
                  <div className="text-forest"><strong>Service:</strong> {selected.service}</div>
                )}
              </div>

              {/* Message */}
              {selected.message && (
                <div>
                  <label className="block text-xs font-bold text-forest/60 uppercase mb-2">Customer message</label>
                  <p className="text-sm text-forest/80 bg-white p-3 rounded-lg border border-forest/10 whitespace-pre-wrap">
                    {selected.message}
                  </p>
                </div>
              )}

              {/* Notes */}
              <div>
                <label className="block text-xs font-bold text-forest/60 uppercase mb-2">Internal notes</label>
                <textarea
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 rounded-lg border border-forest/10 bg-white focus:border-gold focus:outline-none text-sm"
                  placeholder="Add notes about this lead..."
                />
                <button
                  onClick={saveNotes}
                  disabled={savingNotes || notesDraft === (selected.notes || '')}
                  className="mt-2 px-4 py-2 bg-gold hover:bg-gold-light text-forest font-semibold rounded-lg text-sm disabled:opacity-50"
                >
                  {savingNotes ? 'Saving...' : 'Save notes'}
                </button>
              </div>

              <div className="text-xs text-forest/40 pt-2 border-t border-forest/5">
                Submitted {formatDate(selected.created_at)} · {selected.source}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
