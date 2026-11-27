'use client';

import { useEffect, useState } from 'react';

type Visitor = {
  v: string;
  kind: 'human' | 'bot' | 'test';
  agent: string;
  ref: string | null;
  pages: number;
  last_seen: string;
};

function dayKey(iso: string) {
  return new Date(iso).toLocaleDateString('fr-FR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

function groupByDay(visitors: Visitor[]) {
  const days = new Map<string, Visitor[]>();
  for (const v of visitors) {
    const key = dayKey(v.last_seen);
    const list = days.get(key) ?? [];
    list.push(v);
    days.set(key, list);
  }
  return [...days.entries()];
}

function counts(list: Visitor[]) {
  return {
    human: list.filter((v) => v.kind === 'human').length,
    bot: list.filter((v) => v.kind === 'bot').length,
    test: list.filter((v) => v.kind === 'test').length,
  };
}

const KIND_CLS: Record<Visitor['kind'], string> = {
  human: 'opp-attack',
  bot: 'opp-scan',
  test: 'opp-drop',
};

export function VisitorsModal({ visitors }: { visitors: Visitor[] }) {
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (day) setDay(null);
        else setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, day]);

  const days = groupByDay(visitors);
  const total = counts(visitors);
  const selected = days.find(([d]) => d === day);

  return (
    <>
      <button
        type="button"
        className="button modal-trigger"
        onClick={() => {
          setDay(null);
          setOpen(true);
        }}
      >
        Visiteurs récents ({total.human} humains)
      </button>
      {open && (
        <div className="modal-overlay" onClick={() => setOpen(false)}>
          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Visiteurs récents"
          >
            <div className="modal-head">
              <h2>
                {selected ? (
                  <button
                    type="button"
                    className="modal-back"
                    onClick={() => setDay(null)}
                  >
                    ← {selected[0]}
                  </button>
                ) : (
                  `Visiteurs · ${total.human} humains · ${total.bot} bots · ${total.test} tests`
                )}
              </h2>
              <button
                type="button"
                className="modal-close"
                onClick={() => setOpen(false)}
                aria-label="Fermer"
              >
                ×
              </button>
            </div>
            <div className="modal-scroll">
              {!selected &&
                days.map(([d, list]) => {
                  const c = counts(list);
                  return (
                    <button
                      key={d}
                      type="button"
                      className="day-row"
                      onClick={() => setDay(d)}
                    >
                      <span className="day-name">{d}</span>
                      <span className="day-count">
                        {c.human} humains · {c.bot} bots · {c.test} tests
                      </span>
                      <span className="day-arrow">→</span>
                    </button>
                  );
                })}

              {selected && (
                <table className="stats-table visitor-table">
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Agent</th>
                      <th>Source</th>
                      <th>Pages</th>
                      <th>Heure</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selected[1].map((v) => (
                      <tr key={v.v}>
                        <td>
                          <span className={`opp-pill ${KIND_CLS[v.kind]}`}>
                            {v.kind === 'human'
                              ? 'Humain'
                              : v.kind === 'bot'
                                ? 'Bot'
                                : 'Test'}
                          </span>
                        </td>
                        <td>{v.agent}</td>
                        <td className="ua">{v.ref ?? 'direct'}</td>
                        <td>{v.pages}</td>
                        <td>
                          {new Date(v.last_seen).toLocaleTimeString('fr-FR', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
