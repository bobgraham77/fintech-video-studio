import type { Metadata } from 'next';
import Link from 'next/link';
import LandingInteractions from '@/components/LandingInteractions';
import LeadForm from '@/components/LeadForm';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import YouTubeVideo from '@/components/YouTubeVideo';
export const metadata: Metadata = {
  title: 'AI Viral School — Learn to Write Hooks That Convert',
  description:
    'Free lesson: how to write a video hook that converts. Plus the Hook Pack — 1,000+ proven hook examples organized by psychological trigger.',
};

const LESSON_VIDEO_ID = 'fq6HL0CjLBk';
const SKOOL_URL = 'https://www.skool.com/le-cercle-de-lattention-4468/about';

export default function Home() {
  return (
    <>
      <div className="page-glow page-glow-one" />
      <div className="page-glow page-glow-two" />

      <SiteHeader
        nav={[
          { href: '#lesson', label: 'Hook Pack' },
          { href: '/articles', label: 'Articles' },
          { href: '#paths', label: 'Learn more' },
        ]}
        cta={{ href: '#pack', label: 'Get the free Hook Pack' }}
      />

      <main id="top">
        <section className="hero section-shell">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="pulse-dot" /> AI Viral School — Make your content sell
            </p>
            <h1>
              The first 3 seconds decide <br />
              <em>if anyone watches the rest.</em>
            </h1>
            <p className="hero-text">
              The hook is the highest-leverage moment of every video — get it
              right, and your content finally gets watched. And converts.
            </p>
          </div>
        </section>

        <section className="feature-video section-shell" id="lesson">
          <div className="feature-video-frame">
            <YouTubeVideo
              videoId={LESSON_VIDEO_ID}
              title="How to write a hook that converts"
              poster="/veo_3_Millionnaires.jpg"
            />
          </div>
          <div className="feature-video-cta">
            <a
              className="button button-primary"
              href={SKOOL_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Join AI Viral School community <span>↗</span>
            </a>
          </div>
        </section>

        <section className="lead-section section-shell" id="pack">
          <div className="lead-card">
            <p className="eyebrow">Free swipe file — instant access</p>
            <h2>
              Get the <em>Hook Pack.</em>
            </h2>
            <p>
              1,000+ proven hook examples — organized by category,
              ready to adapt to your niche.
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

        <section className="process section-shell section-padding" id="paths">
          <div className="section-heading">
            <p className="eyebrow">Keep learning</p>
            <h2>
              Where to go
              <br />
              <em>from here.</em>
            </h2>
          </div>
          <div className="process-grid">
            <Link className="process-step process-link" href="/hooks">
              <span>01</span>
              <h3>The Hook Pack</h3>
              <p>
                1,000+ proven hook examples — free swipe file to stop the
                scroll.
              </p>
            </Link>
            <Link className="process-step process-link" href="/articles">
              <span>02</span>
              <h3>The Articles</h3>
              <p>
                Deep dives on hooks, conversion and content that generates
                leads — not just views.
              </p>
            </Link>
            <div className="process-step process-link is-disabled">
              <span>03</span>
              <h3>
                The Studio <small className="soon-badge">Soon</small>
              </h3>
              <p>
                Prefer done-for-you? We direct high-converting videos for
                your product in 7 days.
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <LandingInteractions />
    </>
  );
}
