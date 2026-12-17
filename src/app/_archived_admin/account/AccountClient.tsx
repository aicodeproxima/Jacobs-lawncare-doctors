'use client';

import { useEffect, useState } from 'react';
import { createClient } from '../../../lib/supabase/client';
import { Loader2, CheckCircle, KeyRound, User } from 'lucide-react';

export default function AccountClient() {
  const [email, setEmail] = useState<string | null>(null);
  const [pw1, setPw1] = useState('');
  const [pw2, setPw2] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? null));
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    if (pw1.length < 8) {
      setMsg({ type: 'error', text: 'Password must be at least 8 characters.' });
      return;
    }
    if (pw1 !== pw2) {
      setMsg({ type: 'error', text: 'Passwords do not match.' });
      return;
    }
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ password: pw1 });
    setLoading(false);
    if (error) {
      setMsg({ type: 'error', text: error.message });
    } else {
      setMsg({ type: 'success', text: 'Password updated successfully.' });
      setPw1('');
      setPw2('');
    }
  };

  return (
    <div className="max-w-xl">
      <h1 className="font-serif text-3xl sm:text-4xl text-forest mb-1">Account</h1>
      <p className="text-forest/60 text-sm mb-6">Manage your admin login</p>

      <div className="bg-white rounded-2xl border border-forest/10 p-6 mb-6">
        <div className="flex items-center gap-3 text-forest">
          <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
            <User className="w-5 h-5 text-gold-dark" />
          </div>
          <div>
            <div className="text-xs text-forest/60 uppercase font-bold">Signed in as</div>
            <div className="font-semibold">{email || '...'}</div>
          </div>
        </div>
      </div>

      <form onSubmit={submit} className="bg-white rounded-2xl border border-forest/10 p-6 space-y-4">
        <div className="flex items-center gap-2 text-forest font-bold mb-2">
          <KeyRound className="w-5 h-5" />
          Change password
        </div>

        <div>
          <label className="block text-xs font-bold text-forest/60 uppercase mb-2">New password</label>
          <input
            type="password"
            required
            minLength={8}
            value={pw1}
            onChange={(e) => setPw1(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-forest/20 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
            autoComplete="new-password"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-forest/60 uppercase mb-2">Confirm new password</label>
          <input
            type="password"
            required
            minLength={8}
            value={pw2}
            onChange={(e) => setPw2(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-forest/20 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
            autoComplete="new-password"
          />
        </div>

        {msg && (
          <div
            className={`px-4 py-3 rounded-lg text-sm flex items-center gap-2 ${
              msg.type === 'success'
                ? 'bg-green-50 border border-green-200 text-green-800'
                : 'bg-red-50 border border-red-200 text-red-800'
            }`}
          >
            {msg.type === 'success' && <CheckCircle className="w-4 h-4" />}
            {msg.text}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gold hover:bg-gold-light text-forest font-bold py-3 rounded-lg disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Update password'}
        </button>
      </form>
    </div>
  );
}
