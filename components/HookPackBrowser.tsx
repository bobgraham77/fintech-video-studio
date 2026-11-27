'use client';

import { useMemo, useState } from 'react';
import type { HookCategory } from '@/lib/hooks';

export default function HookPackBrowser({
  categories,
}: {
  categories: HookCategory[];
}) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState<string | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categories
      .filter((c) => !active || c.name === active)
      .map((c) => ({
        ...c,
        hooks: q
          ? c.hooks.filter((h) => h.t.toLowerCase().includes(q))
          : c.hooks,
      }))
      .filter((c) => c.hooks.length > 0);
  }, [categories, query, active]);

  const count = visible.reduce((n, c) => n + c.hooks.length, 0);

  return (
    <>
      <div className="hook-tools">
        <input
          type="search"
          className="hook-search"
          placeholder="Search 1,000+ hooks… (e.g. “nobody talks about”)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search hooks"
        />
        <div className="hook-chips">
          <button
            type="button"
            className={`hook-chip${active === null ? ' active' : ''}`}
            onClick={() => setActive(null)}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              type="button"
              key={c.name}
              className={`hook-chip${active === c.name ? ' active' : ''}`}
              onClick={() => setActive(active === c.name ? null : c.name)}
            >
              {c.name} <span>{c.hooks.length}</span>
            </button>
          ))}
        </div>
        <p className="hook-count">{count} hooks</p>
      </div>

      {visible.map((cat) => (
        <section className="hook-category" key={cat.name}>
          <h2>{cat.name}</h2>
          <ul className="hook-list">
            {cat.hooks.map((h) => (
              <li className="hook-item" key={h.t}>
                <span className="hook-text">{h.t}</span>
                <span className="hook-meta">
                  {h.type ? <em>{h.type}</em> : null}
                  {h.inspo ? (
                    <a
                      href={h.inspo}
                      target="_blank"
                      rel="noopener noreferrer ugc"
                    >
                      inspo ↗
                    </a>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
