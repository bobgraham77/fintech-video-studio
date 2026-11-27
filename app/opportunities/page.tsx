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
  searchParams: Promise<{ error?: string }>;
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

      <div className="stats-panel">
        <h2>Classement par priorité</h2>
        <table className="stats-table opp-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Terme / angle</th>
              <th>Opportunités</th>
              <th>Statut</th>
              <th>Format gagnant</th>
              <th>Action</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((o, i) => (
              <tr key={o.term}>
                <td className="opp-rank">{i + 1}</td>
                <td className="opp-term">{o.term}</td>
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
                <td>{o.format}</td>
                <td>{o.action}</td>
                <td className="opp-notes">{o.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="stats-panel">
        <h2>Vidéos gagnantes (preuves de demande)</h2>
        <table className="stats-table">
          <thead>
            <tr>
              <th>Titre</th>
              <th>Vues</th>
              <th>Subs chaîne</th>
              <th>Ratio</th>
              <th>Terme</th>
            </tr>
          </thead>
          <tbody>
            {[...winningVideos]
              .sort((a, b) => b.views / b.subs - a.views / a.subs)
              .map((v) => (
                <tr key={v.title}>
                  <td className="opp-term">{v.title}</td>
                  <td>{fmt(v.views)}</td>
                  <td>{fmt(v.subs)}</td>
                  <td>
                    <span className="opp-pill opp-attack">
                      ×{Math.round(v.views / v.subs)}
                    </span>
                  </td>
                  <td className="opp-notes">{v.term}</td>
                </tr>
              ))}
          </tbody>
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
