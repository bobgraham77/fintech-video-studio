import type { Metadata } from 'next';
import LandingInteractions from '@/components/LandingInteractions';
import LeadForm from '@/components/LeadForm';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { getHookPack, getHookPreview } from '@/lib/hooks';

export const metadata: Metadata = {
  title: 'Free Hook Pack — 1,000+ Viral Hook Examples That Stop the Scroll',
  description:
    'Get the free Hook Pack: 1,000+ proven viral hook templates organized by category — storytelling, educational, comparison, myth-busting — ready to adapt to your niche.',
};

export default function HooksPage() {
  const pack = getHookPack();
  const preview = getHookPreview(3);
  const total = (
    Math.floor(pack.total / 100) * 100
  ).toLocaleString('en-US');

  return (
    <>
      <div className="page-glow page-glow-one" />
      <div className="page-glow page-glow-two" />

      <SiteHeader
        tagline="FREE RESOURCE"
        nav={[
          { href: '/', label: 'Home' },
          { href: '/articles', label: 'Articles' },
        ]}
        cta={{ href: '#pack', label: 'Get the pack' }}
      />

      <main id="top">
        <section className="hero section-shell">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="pulse-dot" /> Free swipe file
            </p>
            <h1>
              The Hook Pack
              <br />
              <em>{total}+ proven hook examples.</em>
            </h1>
            <p className="hero-text">
              Every hook that works does one of three things in the first
              three seconds: opens a loop, signals relevance, or shows
              stakes. This pack gives you {total}+ ready-to-adapt templates
              pulled from viral videos — organized by category.
            </p>
          </div>
        </section>

        <section className="section-shell hook-preview-section">
          <div className="section-heading centered-heading">
            <p className="eyebrow">Preview</p>
            <h2>
              A taste of <em>what&apos;s inside.</em>
            </h2>
          </div>
          <div className="hook-preview-grid">
            {preview.map((cat) => (
              <article className="hook-preview-card" key={cat.name}>
                <header>
                  <h3>{cat.name}</h3>
                  <span>
                    {pack.categories.find((c) => c.name === cat.name)?.hooks
                      .length ?? 0}{' '}
                    hooks
                  </span>
                </header>
                <ul>
                  {cat.hooks.map((h) => (
                    <li key={h.t}>{h.t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="lead-section section-shell" id="pack">
          <div className="lead-card">
            <p className="eyebrow">Instant access — free</p>
            <h2>
              Get the full <em>Hook Pack.</em>
            </h2>
            <p>
              {total}+ templates across {pack.categories.length} categories —
              each with a link to the viral video that inspired it. Fill in
              the blanks, keep the mechanism.
            </p>
            <LeadForm
              source="hook_pack"
              buttonLabel="Send me the pack"
              successMessage="You're in — unlock the full library below."
              successHref="/hooks/pack"
              successCtaLabel="Open the Hook Pack"
            />
          </div>
        </section>
      </main>

      <SiteFooter tagline="AI VIRAL SCHOOL" />

      <LandingInteractions />
    </>
  );
}
