import type { Metadata } from 'next';
import HookPackBrowser from '@/components/HookPackBrowser';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { getHookPack } from '@/lib/hooks';

export const metadata: Metadata = {
  title: 'The Hook Pack — Full Library',
  description:
    'The complete Hook Pack: 1,000+ viral hook templates organized by category.',
  robots: { index: false, follow: false },
};

export default function HookPackPage() {
  const pack = getHookPack();

  return (
    <>
      <div className="page-glow page-glow-one" />
      <div className="page-glow page-glow-two" />

      <SiteHeader
        tagline="HOOK PACK"
        nav={[
          { href: '/', label: 'Home' },
          { href: '/articles', label: 'Articles' },
        ]}
        cta={{ href: '/articles/hook-examples', label: 'Why hooks work' }}
      />

      <main id="top">
        <section className="hero section-shell">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="pulse-dot" /> Your swipe file is unlocked
            </p>
            <h1>
              The Hook Pack <em>— full library.</em>
            </h1>
            <p className="hero-text">
              {pack.total.toLocaleString('en-US')} templates across{' '}
              {pack.categories.length} categories. Search, filter by
              category, and click “inspo” to see the viral video behind any
              hook. Bookmark this page — it’s your swipe file now.
            </p>
          </div>
        </section>

        <section className="section-shell hook-pack-section">
          <HookPackBrowser categories={pack.categories} />
        </section>
      </main>

      <SiteFooter tagline="AI VIRAL SCHOOL" />
    </>
  );
}
