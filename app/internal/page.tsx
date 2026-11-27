import { cookies } from 'next/headers';
import Link from 'next/link';
import { login } from '../stats/actions';
import { STATS_COOKIE, statsToken } from '@/lib/stats-auth';

export const instant = false;

const PAGES = [
  {
    href: '/stats',
    title: 'Stats funnel',
    desc: 'Visiteurs, pages vues, funnel VSL→lead, sources UTM, visiteurs récents (humains/bots).',
    live: true,
  },
  {
    href: '/opportunities',
    title: 'Opportunités YouTube',
    desc: 'Classement des termes/angles par priorité — demande mesurée via YouTube Data API.',
    live: true,
  },
];

export default async function InternalPage({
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
          <input type="hidden" name="next" value="/internal" />
          <h1>Espace interne</h1>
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

  return (
    <div className="stats-page">
      <h1>Espace interne</h1>
      <p className="sub">Outils & dashboards — aiviralschool / influra</p>

      <div className="internal-grid">
        {PAGES.map((p) => (
          <Link key={p.href} href={p.href} className="internal-card">
            <strong>{p.title}</strong>
            <span>{p.desc}</span>
            <em>Ouvrir →</em>
          </Link>
        ))}
      </div>
    </div>
  );
}
