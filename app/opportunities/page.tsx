import { cookies } from 'next/headers';
import { login } from '../stats/actions';
import { STATS_COOKIE, statsToken } from '@/lib/stats-auth';
import { loadOpportunities, type OppStatus } from '@/lib/opportunities';

export const instant = false;

const STATUS: Record<OppStatus, { label: string; cls: string }> = {
  attack: { label: 'Attaquer', cls: 'opp-attack' },
  refine: { label: 'Affiner', cls: 'opp-refine' },
  scan: { label: 'À scanner', cls: 'opp-scan' },
  drop: { label: 'Écarter', cls: 'opp-drop' },
};

const ORDER: Record<OppStatus, number> = { attack: 0, scan: 1, refine: 2, drop: 3 };

const fmt = (n: number) =>
  n >= 1_000_000
    ? `${(n / 1_000_000).toFixed(1)}M`
    : n >= 1_000
      ? `${(n / 1_000).toFixed(1)}k`
      : String(n);

export default async function OpportunitiesPage({
  searchParams,
}: {
  searchParams: Promise<{
    error?: string;
    status?: string;
    osort?: string;
    odir?: string;
    vsort?: string;
    vdir?: string;
  }>;
}) {
  const store = await cookies();
  const authed =
    process.env.STATS_PASSWORD &&
    store.get(STATS_COOKIE)?.value === statsToken();
  const params = await searchParams;

  if (!authed) {
    return (
      <div className="stats-page">
        <form className="stats-login" action={login}>
          <input type="hidden" name="next" value="/opportunities" />
          <h1>Opportunités YouTube</h1>
          {params.error === '1' && (
            <p className="lead-error">Mot de passe incorrect.</p>
          )}
          <input
            type="password"
            name="password"
            placeholder="Mot de passe"
            autoFocus
            required
          />
          <button className="button button-primary" type="submit">
            Entrer
          </button>
        </form>
      </div>
    );
  }

  const { opportunities, winningVideos, scanDate } = loadOpportunities();
  const sorted = [...opportunities].sort(
    (a, b) =>
      ORDER[a.status] - ORDER[b.status] ||
      (b.score ?? -1) - (a.score ?? -1)
  );
  const scanned = opportunities.filter((o) => o.score !== null).length;
  const attacks = opportunities.filter((o) => o.status === 'attack').length;
  const statusFilter = (['attack', 'scan', 'refine', 'drop'] as const).find(
    (s) => s === params.status
  );
  const filtered = statusFilter
    ? sorted.filter((o) => o.status === statusFilter)
    : sorted;
  const FILTERS: { key?: OppStatus; label: string }[] = [
    { label: 'Tous' },
    { key: 'attack', label: 'À attaquer' },
    { key: 'scan', label: 'À scanner' },
    { key: 'refine', label: 'Affiner' },
    { key: 'drop', label: 'Écarter' },
  ];

  const href = (patch: Record<string, string | undefined>) => {
    const p = new URLSearchParams();
    const cur: Record<string, string | undefined> = {
      status: statusFilter,
      osort: params.osort,
      odir: params.odir,
      vsort: params.vsort,
      vdir: params.vdir,
      ...patch,
    };
    for (const [k, v] of Object.entries(cur)) if (v) p.set(k, v);
    const s = p.toString();
    return `/opportunities${s ? `?${s}` : ''}`;
  };

  const volNum = (v: string) => {
    const m = v.replace(/\s/g, '').replace(',', '.');
    const mult = /k$/i.test(m) ? 1e3 : /M$/i.test(m) ? 1e6 : 1;
    return (parseFloat(m) || 0) * mult;
  };
  const dirOf = (d?: string) => (d === 'asc' ? 1 : -1);
  const wordsOf = (t: string) => t.split(/\s+/).length;

  const O_COLS: Record<
    string,
    (o: (typeof opportunities)[number]) => string | number
  > = {
    term: (o) => o.term,
    volume: (o) => volNum(o.volume),
    score: (o) => o.score ?? -1,
    status: (o) => ORDER[o.status],
    format: (o) => o.format,
    action: (o) => o.action,
    words: (o) => wordsOf(o.term),
    notes: (o) => o.notes,
  };
  const oSortKey = params.osort && O_COLS[params.osort] ? params.osort : '';
  const shown = oSortKey
    ? [...filtered].sort((a, b) => {
        const va = O_COLS[oSortKey](a);
        const vb = O_COLS[oSortKey](b);
        const cmp =
          typeof va === 'number' && typeof vb === 'number'
            ? va - vb
            : String(va).localeCompare(String(vb), 'fr');
        return cmp * dirOf(params.odir);
      })
    : filtered;

  const V_COLS: Record<
    string,
    (v: (typeof winningVideos)[number]) => string | number
  > = {
    title: (v) => v.title,
    channel: (v) => v.channel,
    views: (v) => v.views,
    subs: (v) => v.subs,
    ratio: (v) => v.views / v.subs,
    date: (v) => v.date,
    format: (v) => v.format,
    term: (v) => v.term,
  };
  const vSortKey =
    params.vsort && V_COLS[params.vsort] ? params.vsort : 'ratio';
  const sortedVids = [...winningVideos].sort((a, b) => {
    const va = V_COLS[vSortKey](a);
    const vb = V_COLS[vSortKey](b);
    const cmp =
      typeof va === 'number' && typeof vb === 'number'
        ? va - vb
        : String(va).localeCompare(String(vb), 'fr');
    return cmp * dirOf(params.vdir);
  });
  const shorts = sortedVids.filter((v) => v.format === 'Short');
  const longs = sortedVids.filter((v) => v.format !== 'Short');

  const vidRow = (v: (typeof winningVideos)[number]) => (
    <tr key={v.url || v.title}>
      <td className="vidiq-kw">
        {v.url ? (
          <a
            className="vidiq-link"
            href={v.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {v.title}
          </a>
        ) : (
          v.title
        )}
      </td>
      <td className="vidiq-dim">{v.channel}</td>
      <td className="vidiq-num">{fmt(v.views)}</td>
      <td className="vidiq-num">{fmt(v.subs)}</td>
      <td>
        <span className="vidiq-overall hi">
          ×{Math.round(v.views / v.subs)}
        </span>
      </td>
      <td className="vidiq-num">{v.date}</td>
      <td className="vidiq-notes">{v.term}</td>
    </tr>
  );

  const vidHead = () => (
    <thead>
      <tr>
        <th>{th('v', 'title', 'Titre', true)}</th>
        <th>{th('v', 'channel', 'Chaîne', true)}</th>
        <th>{th('v', 'views', 'Vues')}</th>
        <th>{th('v', 'subs', 'Subs')}</th>
        <th>{th('v', 'ratio', 'Ratio')}</th>
        <th>{th('v', 'date', 'Date')}</th>
        <th>{th('v', 'term', 'Terme', true)}</th>
      </tr>
    </thead>
  );

  const th = (
    table: 'o' | 'v',
    col: string,
    label: string,
    textCol = false
  ) => {
    const active = table === 'o' ? oSortKey === col : vSortKey === col;
    const dir = table === 'o' ? params.odir : params.vdir;
    const next =
      active && dir !== 'asc' ? 'asc' : textCol ? 'asc' : 'desc';
    const arrow = active ? (dir === 'asc' ? '↑' : '↓') : '↕';
    return (
      <a
        className={`vth${active ? ' on' : ''}`}
        href={href({
          [table === 'o' ? 'osort' : 'vsort']: col,
          [table === 'o' ? 'odir' : 'vdir']: next,
        })}
      >
        {label} <span className="vth-arrow">{arrow}</span>
      </a>
    );
  };

  return (
    <div className="stats-page">
      <a className="hub-link" href="/internal">
        ← Espace interne
      </a>
      <h1>Opportunités YouTube</h1>
      <p className="sub">
        Scan du {scanDate ?? '—'} · {scanned} termes scannés · {attacks} à
        attaquer · synchro auto avec YOUTUBE_OPPORTUNITIES.md
      </p>
      <p className="opp-legend">
        <strong>Opportunités /10</strong> = nb de vidéos &gt;30k vues sur
        des chaînes &lt;50k subs dans le top 10 YouTube (7+ = demande non
        servie, terrain libre). Le statut reste une décision éditoriale —
        un chiffre faible peut cacher un angle longue traîne très fort.
      </p>

      <div className="opp-filters">
        {FILTERS.map((f) => {
          const active = f.key === statusFilter || (!f.key && !statusFilter);
          return (
            <a
              key={f.label}
              className={`opp-chip${active ? ' active' : ''}`}
              href={f.key ? `/opportunities?status=${f.key}` : '/opportunities'}
            >
              {f.label}
            </a>
          );
        })}
      </div>

      <div className="vidiq-wrap">
        <table className="vidiq-table">
          <thead>
            <tr>
              <th>{th('o', 'term', 'Terme / angle', true)}</th>
              <th>{th('o', 'volume', 'Volume')}</th>
              <th>{th('o', 'score', 'Score')}</th>
              <th>{th('o', 'status', 'Statut')}</th>
              <th>{th('o', 'format', 'Format gagnant', true)}</th>
              <th>{th('o', 'action', 'Action', true)}</th>
              <th>{th('o', 'words', 'Mots')}</th>
              <th>{th('o', 'notes', 'Notes', true)}</th>
              <th aria-label="bookmark" />
            </tr>
          </thead>
          <tbody>
            {shown.map((o) => (
              <tr key={o.term}>
                <td className="vidiq-kw">{o.term}</td>
                <td className="vidiq-num">{o.volume || '—'}</td>
                <td>
                  {o.score === null ? (
                    <span className="opp-score-none">—</span>
                  ) : (
                    <span
                      className={`opp-score ${
                        o.score >= 5 ? 'hi' : o.score >= 2 ? 'mid' : 'lo'
                      }`}
                    >
                      <i style={{ width: `${o.score * 10}%` }} />
                      {o.score}/10
                    </span>
                  )}
                </td>
                <td>
                  <span className={`opp-pill ${STATUS[o.status].cls}`}>
                    {STATUS[o.status].label}
                  </span>
                </td>
                <td className="vidiq-dim">{o.format}</td>
                <td className="vidiq-dim">{o.action}</td>
                <td className="vidiq-num">
                  {o.term.split(/\s+/).length}
                </td>
                <td className="vidiq-notes">{o.notes}</td>
                <td className="vidiq-bm">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  >
                    <path d="M6 3h12v18l-6-4-6 4z" />
                  </svg>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="vidiq-h2">Vidéos gagnantes (preuves de demande)</h2>

      <h3 className="vidiq-h3">
        <span className="opp-pill pill-short">Shorts</span> portrait —
        {shorts.length} vidéos
      </h3>
      <div className="vidiq-wrap fmt-short">
        <table className="vidiq-table">
          {vidHead()}
          <tbody>{shorts.map(vidRow)}</tbody>
        </table>
      </div>

      <h3 className="vidiq-h3">
        <span className="opp-pill pill-long">Longs</span> landscape —
        {longs.length} vidéos
      </h3>
      <div className="vidiq-wrap fmt-long">
        <table className="vidiq-table">
          {vidHead()}
          <tbody>{longs.map(vidRow)}</tbody>
        </table>
      </div>

      <div className="stats-panel">
        <h2>Principes</h2>
        <ul className="opp-principles">
          <li>
            Intent audience &gt; features — les gens cherchent « opus clip
            alternative », jamais « ai hook generator ».
          </li>
          <li>
            Micro-chaîne qui rank (&lt;5k subs → &gt;500k vues) = l&apos;algo
            pousse le sujet, on peut entrer.
          </li>
          <li>
            Chaque vidéo mène à un outil gratuit → email → influra.
          </li>
          <li>
            Les stats de notre chaîne deviennent les créas ads (flywheel).
          </li>
        </ul>
      </div>
    </div>
  );
}
