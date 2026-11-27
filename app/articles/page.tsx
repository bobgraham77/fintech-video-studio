import type { Metadata } from 'next';
import Link from 'next/link';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { getArticles } from '@/lib/articles';

export const metadata: Metadata = {
  title: 'Articles',
  description:
    'Guides on hooks, viral video psychology, AI video production and content systems — learn to create content that converts.',
};

function formatDate(date: string) {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'long' }).format(parsed);
}

export default function ArticlesPage() {
  const articles = getArticles();

  return (
    <>
      <SiteHeader
        nav={[{ href: '/', label: 'Home' }]}
        cta={{ href: '/hooks', label: 'Get the free Hook Pack' }}
      />
      <main className="articles-page section-shell">
        <p className="eyebrow">Insights</p>
        <h1>Articles</h1>
        <p>On hooks, AI video and content systems that convert.</p>

        {articles.length === 0 ? (
          <p>The first articles are coming soon.</p>
        ) : (
          <ul className="article-grid">
            {articles.map((article) => (
              <li key={article.slug}>
                <Link
                  href={`/articles/${article.slug}`}
                  className="article-card"
                >
                  {article.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={article.image}
                      alt={article.title}
                      className="article-card-image"
                    />
                  ) : (
                    <div className="article-card-image article-card-placeholder">
                      <span>AI Viral School</span>
                    </div>
                  )}
                  <div className="article-card-body">
                    <h2>{article.title}</h2>
                    <p>{article.description}</p>
                    <time>{formatDate(article.date)}</time>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
