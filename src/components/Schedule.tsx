'use client';

import { useEffect, useState } from 'react';
import { schedule, site, weekDays } from '@/config/site.config';

// Date.getDay(): 0 is Sunday. Maps to the index in weekDays, -1 for Sunday.
const todayIndex = () => {
  const d = new Date().getDay();
  return d === 0 ? -1 : d - 1;
};

/**
 * The class grid, laid out like the studio's own poster. Today's column is
 * marked once the page is in the browser (the server can't know the day).
 */
export function Schedule() {
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only value
    setToday(todayIndex());
  }, []);

  return (
    <div>
      {/* Wide screens: a real table, one column per day. */}
      <table className="hidden w-full border-separate border-spacing-1.5 text-center md:table">
        <caption className="sr-only">
          Grade de horários das aulas de boxe, de segunda a sábado
        </caption>
        <thead>
          <tr>
            {weekDays.map((day, i) => (
              <th
                key={day}
                scope="col"
                className={`font-display py-3 text-xl tracking-wide uppercase ${
                  i === today ? 'bg-ink text-chalk' : 'bg-chalk text-ink'
                }`}
              >
                {day}
                {i === today && (
                  <span className="text-red-bright block font-sans text-[0.65rem] font-bold tracking-[0.25em]">
                    HOJE
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {(['Manhã', 'Noite'] as const).map((period) => (
            <tr key={period}>
              {weekDays.map((day, i) => {
                const slots = schedule[day].filter((s) => s.period === period);
                if (day === 'Sábado') {
                  return period === 'Manhã' ? (
                    <td
                      key={day}
                      rowSpan={2}
                      className="bg-red-deep font-display text-2xl tracking-wide"
                    >
                      FECHADO
                    </td>
                  ) : null;
                }
                return (
                  <td
                    key={day}
                    className={`align-top ${i === today ? 'bg-chalk ring-ink ring-4' : 'bg-chalk/95'} text-ink`}
                  >
                    <p className="text-ink-soft border-ink/10 border-b py-1.5 text-[0.65rem] font-bold tracking-[0.2em] uppercase">
                      {period === 'Manhã' ? 'Manhã' : 'Tarde / noite'}
                    </p>
                    {slots.length ? (
                      slots.map((s) => (
                        <p key={s.time} className="py-2.5">
                          <span className="font-display block text-3xl">{s.time}</span>
                          <span className="text-sm font-semibold">{s.coach}</span>
                        </p>
                      ))
                    ) : (
                      <p className="text-ink-soft py-6 text-sm">Sem turma</p>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Phones: one row per day. */}
      <ul className="space-y-2 md:hidden">
        {weekDays.map((day, i) => {
          const slots = schedule[day];
          return (
            <li
              key={day}
              className={`flex items-center justify-between gap-4 px-4 py-3 ${
                i === today ? 'bg-ink text-chalk' : 'bg-chalk text-ink'
              }`}
            >
              <span className="font-display text-xl uppercase">
                {day}
                {i === today && (
                  <span className="text-red-bright ml-2 font-sans text-[0.65rem] font-bold tracking-[0.25em]">
                    HOJE
                  </span>
                )}
              </span>
              {slots.length ? (
                <span className="flex flex-wrap justify-end gap-x-3 gap-y-1 text-right">
                  {slots.map((s) => (
                    <span key={s.time} className="text-sm">
                      <span className="font-display text-lg">{s.time}</span>{' '}
                      <span className="opacity-75">{s.coach.replace('Prof. ', '')}</span>
                    </span>
                  ))}
                </span>
              ) : (
                <span className="font-display text-lg">FECHADO</span>
              )}
            </li>
          );
        })}
      </ul>

      <p className="mt-5 text-sm font-semibold tracking-wider uppercase">
        {site.holidayNote} Domingo fechado.
      </p>
    </div>
  );
}
