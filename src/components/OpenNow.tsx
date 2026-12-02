'use client';

import { useEffect, useState } from 'react';
import { site } from '@/config/site.config';

type State = { open: boolean; text: string } | null;

function compute(): State {
  // Always evaluate in São Paulo time, whatever the visitor's timezone is.
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  const hour = Number(get('hour')) + Number(get('minute')) / 60;

  const today = site.hours.find((h) => (h.days as readonly number[]).includes(day));
  if (!today || today.close === 0) return { open: false, text: 'Fechado hoje' };
  if (hour >= today.open && hour < today.close) {
    return { open: true, text: `Aberto agora · fecha às ${today.close}h` };
  }
  if (hour < today.open) return { open: false, text: `Fechado · abre hoje às ${today.open}h` };
  return { open: false, text: 'Fechado agora' };
}

/** Live "open now" chip. Renders nothing until the client knows the time. */
export function OpenNow({ className = '' }: { className?: string }) {
  const [state, setState] = useState<State>(null);

  useEffect(() => {
    const update = () => setState(compute());
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  // Reserve the space so nothing shifts when the chip appears.
  return (
    <span
      aria-live="polite"
      className={`inline-flex min-h-8 items-center gap-2 text-sm font-bold ${className}`}
    >
      {state && (
        <>
          <span
            aria-hidden="true"
            className={`h-2.5 w-2.5 rounded-full ${state.open ? 'bg-leaf' : 'bg-amber'}`}
          />
          {state.text}
        </>
      )}
    </span>
  );
}
