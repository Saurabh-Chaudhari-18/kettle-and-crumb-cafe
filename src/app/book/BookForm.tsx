'use client';

import { useMemo, useState } from 'react';
import { siteConfig } from '@/config/site';
import { bookingMessage, whatsappLink } from '@/lib/whatsapp';

function slots(first: string, last: string): string[] {
  const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
  const out: string[] = [];
  for (let m = toMin(first); m <= toMin(last); m += 30) {
    const h = Math.floor(m / 60);
    const label = `${((h + 11) % 12) + 1}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
    out.push(label);
  }
  return out;
}

function todayISO(): string {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

export default function BookForm() {
  const times = useMemo(() => slots(siteConfig.bookingFirstSlot, siteConfig.bookingLastSlot), []);
  const [f, setF] = useState({ name: '', phone: '', date: '', time: '', guests: '2', occasion: '', note: '' });
  const [error, setError] = useState('');
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!f.name.trim() || !f.date || !f.time) {
      setError('Please add your name, a date and a time.');
      return;
    }
    if (!/^[+\d][\d\s-]{7,15}$/.test(f.phone.trim())) {
      setError('Please enter a valid phone number so we can confirm.');
      return;
    }
    if (f.date < todayISO()) {
      setError('Please pick today or a later date.');
      return;
    }
    setError('');
    window.open(whatsappLink(bookingMessage({ ...f, name: f.name.trim(), phone: f.phone.trim() })), '_blank', 'noopener,noreferrer');
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 rounded-3xl bg-white p-6 ring-1 ring-cafe-espresso/5 sm:grid-cols-2 sm:p-8">
      <label className="block text-sm font-medium sm:col-span-1">
        Your name
        <input value={f.name} onChange={set('name')} autoComplete="name" maxLength={50} required className="field mt-1" />
      </label>
      <label className="block text-sm font-medium">
        Phone / WhatsApp
        <input value={f.phone} onChange={set('phone')} type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" required className="field mt-1" />
      </label>
      <label className="block text-sm font-medium">
        Date
        <input value={f.date} onChange={set('date')} type="date" min={todayISO()} required className="field mt-1" />
      </label>
      <label className="block text-sm font-medium">
        Time
        <select value={f.time} onChange={set('time')} required className="field mt-1">
          <option value="">Choose a time</option>
          {times.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium">
        Guests
        <select value={f.guests} onChange={set('guests')} className="field mt-1">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'].map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium">
        Occasion <span className="font-normal text-cafe-espresso/50">(optional)</span>
        <select value={f.occasion} onChange={set('occasion')} className="field mt-1">
          <option value="">None</option>
          <option>Birthday</option>
          <option>Anniversary</option>
          <option>Date</option>
          <option>Work meeting</option>
        </select>
      </label>
      <label className="block text-sm font-medium sm:col-span-2">
        Anything we should know? <span className="font-normal text-cafe-espresso/50">(optional)</span>
        <textarea value={f.note} onChange={set('note')} rows={3} maxLength={200} placeholder="Window seat, high chair, allergies…" className="field mt-1" />
      </label>

      {error && (
        <p role="alert" className="text-sm font-medium text-[#b3261e] sm:col-span-2">
          {error}
        </p>
      )}

      <div className="sm:col-span-2">
        <button type="submit" className="w-full rounded-full bg-[#25D366] py-4 font-semibold text-white transition hover:brightness-95">
          Request booking on WhatsApp
        </button>
        <p className="mt-3 text-center text-xs text-cafe-espresso/60">
          Opens WhatsApp with your booking details. We’ll confirm your table in a reply.
        </p>
      </div>
    </form>
  );
}
