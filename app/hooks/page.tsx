import type { Metadata } from 'next';
import LandingInteractions from '@/components/LandingInteractions';
import LeadForm from '@/components/LeadForm';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';

export const metadata: Metadata = {
  title: 'Free Hook Pack — 100+ Hook Examples That Stop the Scroll',
  description:
    'Get the free Hook Pack: 100+ proven hook examples organized by category — curiosity, contrarian, mistake, proof, visual hooks — ready to adapt to your niche.',
};

export default function HooksPage() {
  return (
    <>
      <div className="page-glow page-glow-one" />
      <div className="page-glow page-glow-two" />

      <SiteHeader
        tagline="FREE RESOURCE"
        nav={[{ href: '/articles', label: 'Articles' }]}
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
              <em>100+ proven hook examples.</em>
            </h1>
            <p className="hero-text">
              Every hook that works does one of three things in the first
              three seconds: opens a loop, signals relevance, or shows
              stakes. This pack gives you 100+ ready-to-adapt examples,
              organized by the psychological trigger they pull.
            </p>
          </div>
        </section>

        <section className="lead-section section-shell" id="pack">
          <div className="lead-card">
            <p className="eyebrow">Instant access — free</p>
            <h2>
              Get the full <em>Hook Pack.</em>
            </h2>
            <p>
              Curiosity gap, contrarian, mistake, proof, visual and direct
              address hooks — with the pattern behind each so you can adapt
              them to your niche, not just copy them.
            </p>
            <LeadForm
              source="hook_pack"
              buttonLabel="Send me the pack"
              successMessage="You're in. Check your inbox — the Hook Pack is on its way."
            />
          </div>
        </section>

        <section className="section-shell section-padding">
          <div className="section-heading centered-heading">
            <p className="eyebrow">What&apos;s inside</p>
            <h2>
              Organized by <em>trigger,</em> not alphabet.
            </h2>
          </div>
          <div className="steps-grid">
            <article>
              <span>01</span>
              <div>
                <small>6 CATEGORIES</small>
                <h3>Every psychological trigger</h3>
                <p>
                  Curiosity gap, contrarian, mistake, proof, visual hooks and
                  direct address — the patterns that actually hold second 3.
                </p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <small>READY TO ADAPT</small>
                <h3>Templates, not theory</h3>
                <p>
                  Each hook is written as a fill-in-the-blank template — swap
                  your specifics in, keep the mechanism.
                </p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <small>PROVEN PATTERNS</small>
                <h3>From channels that won</h3>
                <p>
                  The same patterns behind videos that pulled 1M+ views on
                  channels under 5k subscribers.
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>

      <SiteFooter
        tagline="AI VIRAL SCHOOL"
        baseline="Hooks are the highest-leverage three seconds in your content."
      />
      <LandingInteractions />
    </>
  );
}
