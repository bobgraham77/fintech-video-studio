import type { Metadata } from 'next';
import Link from 'next/link';
import CtaLink from '@/components/CtaLink';
import LeadForm from '@/components/LeadForm';
import VslVideo from '@/components/VslVideo';

export const metadata: Metadata = {
  title: 'AI Viral School — Reclaim Your Time',
  description:
    'Create more content, spend less time on camera. Grow your personal brand without constantly recording yourself.',
  robots: { index: false, follow: false },
};

const VSL_SRC =
  'https://res.cloudinary.com/dm0qswvjs/video/upload/v1741770117/CloserAI_demo_ncfjxq.mov';

export default function LandingPage() {
  return (
    <div className="lp2 lp3">
      {/* ── Header ── */}
      <header className="lp2-header">
        <a className="lp2-logo" href="#top">
          <img src="/assets/ai-springboard-logo.png" alt="" />
          <span>
            AI VIRAL SCHOOL
            <small>AI VIDEO STUDIO</small>
          </span>
        </a>
        <nav className="lp2-nav">
          <a href="#problem">Problem</a>
          <a href="#solution">Solution</a>
          <a href="#offer">Offer</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="lp2-header-actions">
          <a href="#faq" className="lp2-login">
            Login
          </a>
          <CtaLink href="#lead" location="header" className="lp2-btn lp2-btn-cyan">
            Recruit my AI Agent
          </CtaLink>
        </div>
      </header>

      <main id="top">
        {/* ── Hero (ATTENTION) ── */}
        <section className="lp2-hero">
          <div className="lp3-hero-media">
            <img
              src="/assets/lp3-hero.jpg"
              alt="Your digital twin creates content while you live free"
            />
          </div>
          <div className="lp3-hero-content">
          <p className="lp2-kicker">For infopreneurs</p>
          <h1>
            <span className="lp2-title-dark">CREATE MORE CONTENT.</span>
            <br />
            <span className="lp2-title-cyan">WITHOUT SPENDING TIME ON CAMERA.</span>
          </h1>
          <p className="lp2-sub">
            Grow your personal brand without constantly recording yourself —
            your expertise becomes the script, your digital twin becomes the
            presenter.
          </p>
          <div className="lp2-hero-actions">
            <CtaLink href="#lead" location="hero" className="lp2-btn lp2-btn-cyan">
              Recruit my AI Agent
            </CtaLink>
            <CtaLink
              href="#solution"
              location="hero_secondary"
              className="lp2-btn lp2-btn-ghost"
            >
              See how it works
            </CtaLink>
          </div>
          </div>
        </section>

        {/* ── The vicious cycle (INTEREST, high on page) ── */}
        <section className="lp2-section lp3-band" id="problem">
          <div className="lp2-hero-visual">
            <div className="lp2-vsl-frame">
              <VslVideo src={VSL_SRC} />
            </div>
          </div>
          <div className="lp2-split">
            <div className="lp2-visual-knot" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img
                src="/assets/lp3-trap.png"
                alt="The vicious cycle of content creation"
                style={{ width: 'min(520px, 100%)', height: 'auto' }}
              />
            </div>
            <div className="lp2-copy">
              <h2>
                The Content
                <br />
                <span className="lp2-vs-inline"> TRAP</span>
              </h2>
              <p className="lp2-lead-in">
                You need content to promote your service/product. But creating content is taking
                over your time.
              </p>
              <p>
                You handle almost every step: ideas, scripts, recording,
                editing, publishing. And while you&apos;re busy creating
                content, you&apos;re not working with clients, improving your
                offers, or growing your business.
              </p>
              <p>
                Better cameras won&apos;t make filming faster. Editors add
                recurring costs and deadlines.{' '}
                <strong>
                  You&apos;re not running out of ideas — you&apos;re running
                  out of time and energy to turn them into content for your
                  business.
                </strong>
              </p>
              <CtaLink
                href="#lead"
                location="chaos"
                className="lp2-btn lp2-btn-cyan"
              >
                Break the cycle
              </CtaLink>
            </div>
          </div>
        </section>

        {/* ── VS photos ── */}
        <section className="lp2-section lp3-vs">
          <div className="lp2-center">
            <h2 style={{ fontSize: 'clamp(30px, 4vw, 52px)' }}>
              Traditional Way <span className="lp2-vs-inline">VS</span> AI-Powered Content
            </h2>
          </div>
          <div className="lp2-versus lp3-versus">
            <img
              className="lp3-vs-img"
              src="/assets/lp3-stuck.jpg"
              alt="Traditional way"
            />
            <div className="lp2-vs-badge">VS</div>
            <img
              className="lp3-vs-img"
              src="/assets/lp3-free.jpg"
              alt="AI-powered content creation"
            />
          </div>
        </section>

        {/* ── The AI Engine (DESIRE) ── */}
        <section className="lp2-section" id="solution">
          <div className="lp2-split lp2-split-reverse">
            <div className="lp2-copy">
              <h2>
                DELEGATE THE
                <br />
                TIME-CONSUMING STUFF.
              </h2>
              <p className="lp2-lead-in">
                Focus on what actually grows your business.
              </p>
              <p>
                Stop wasting valuable time creating content.
                <br />
                Simply upload your business insights and let your AI agent turn your expertise into a steady stream of engaging videos that attract potential clients.
              </p>
              <div style={{ textAlign: 'right' }}>
                <CtaLink
                  href="#lead"
                  location="solution"
                  className="lp2-btn lp2-btn-cyan"
                >
                  Delegate my content
                </CtaLink>
              </div>
            </div>
            <div className="lp2-visual-iceberg" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, flexWrap: 'wrap' }}>
              <img
                src="/assets/lp3-iceberg.png"
                alt="AI content agent"
                style={{ width: 'min(300px, 90%)', height: 'auto' }}
              />
            </div>
          </div>

          <div className="lp2-numbers">
            <h3 className="lp2-h3">
              3 steps to automate your content
            </h3>
            <div className="lp2-steps3 lp3-steps4">
              <article>
                <span className="lp3-step-icobox">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <path d="M17 8l-5-5-5 5" />
                    <path d="M12 3v12" />
                  </svg>
                </span>
                <div className="lp3-step-text">
                  <small>Step 1</small>
                  <p>Upload your business insights</p>
                </div>
                <span className="lp3-step-num">01</span>
              </article>
              <article>
                <span className="lp3-step-icobox">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 11l3 3L22 4" />
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </svg>
                </span>
                <div className="lp3-step-text">
                  <small>Step 2</small>
                  <p>Validate the suggested content</p>
                </div>
                <span className="lp3-step-num">02</span>
              </article>
              <article>
                <span className="lp3-step-icobox">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="4" width="20" height="14" rx="2" />
                    <path d="M10 9l5 3-5 3z" fill="currentColor" stroke="none" />
                  </svg>
                </span>
                <div className="lp3-step-text">
                  <small>Step 3</small>
                  <p>Generate days worth of content</p>
                </div>
                <span className="lp3-step-num">03</span>
              </article>
              <article className="lp3-step-result">
                <span className="lp3-step-icobox">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 17l6-6 4 4 8-8" />
                    <path d="M15 7h6v6" />
                  </svg>
                </span>
                <div className="lp3-step-text">
                  <small>Result</small>
                  <p>Start attracting more clients</p>
                </div>
                <span className="lp3-step-num">→</span>
              </article>
            </div>
            <p className="lp2-disclaimer">
              More freedom. More consistency. More opportunities to grow — the
              real benefit is the time you get back.
            </p>
          </div>

          <div className="lp2-stop">
            <h3 className="lp2-h3" style={{ textAlign: 'left' }}>
              STOP WORKING HARDER TO STAY VISIBLE
            </h3>
            <ul>
              <li>
                <b>Stop forcing yourself to record every day.</b> Your
                expertise doesn&apos;t become less valuable because you
                don&apos;t feel like filming today.
              </li>
              <li>
                <b>Stop spending thousands on recording equipment.</b> Better
                gear won&apos;t eliminate the time required to record and edit
                every video.
              </li>
              <li>
                <b>Stop outsourcing every video to freelancers.</b> Recurring
                costs, revisions and delivery delays slow down your content.
              </li>
              <li>
                <b>Stop relying on static slides and voiceovers.</b> Your
                audience wants to connect with a person — your digital twin
                keeps you present without requiring you to film.
              </li>
            </ul>
          </div>
        </section>

        {/* ── Imagine everything you could create (ACTION) ── */}
        <section className="lp2-section" id="offer">
          <div className="lp2-split">
            <div className="lp2-copy">
              <h2>
                GET YOUR
                <br />
                TIME BACK
              </h2>
              <p className="lp2-lead-in">
                Your content shouldn&apos;t run your life.
              </p>
              <p>
                Redirect the hours you spend filming toward serving customers,
                developing offers, building funnels and growing revenue. Your
                business should grow because of your expertise — not because
                of how many hours you can spend on camera.
              </p>
              <div style={{ textAlign: 'right' }}>
                <CtaLink
                  href="#lead"
                  location="empire"
                  className="lp2-btn lp2-btn-cyan"
                >
                  Reclaim my time
                </CtaLink>
              </div>
            </div>
            <div className="lp2-visual-empire" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img
                src="/assets/lp3-empire.png"
                alt="Everything you could create"
                style={{ width: 'min(380px, 100%)', height: 'auto' }}
              />
            </div>
          </div>

          <div className="lp2-guarantee">
            <span className="lp2-guarantee-badge">30-day guarantee</span>
            <h3>Try it risk-free</h3>
            <p>
              If your video production speed isn&apos;t multiplied by at least
              5x, you can request a refund within 30 days, subject to the
              applicable guarantee terms. Experience a new way to create
              content without unnecessary financial risk.
            </p>
          </div>

          <div className="lp2-scarcity">
            <p>
              <strong>Limited monthly onboarding.</strong> To ensure the
              quality of each digital twin and its configuration, we limit the
              number of entrepreneurs onboarded each month. Don&apos;t wait
              until content creation becomes the reason you stop growing.
            </p>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="lp2-section" id="faq">
          <div className="lp2-faq">
            <h2>Frequently Asked Questions</h2>
            <div className="faq-list">
              <details>
                <summary>Will my AI digital twin look fake or artificial?</summary>
                <p>
                  Your personal brand is built on trust. Advanced avatar
                  technologies create highly realistic replicas from short
                  video samples — synchronized lip movements, facial
                  expressions and natural delivery — maintaining your
                  recognizable identity.
                </p>
              </details>
              <details>
                <summary>Will my audience still recognize me?</summary>
                <p>
                  Yes. The purpose of your digital twin is to reproduce your
                  own appearance. You remain the expert and the face of your
                  brand — it simply presents new content without you recording
                  each video.
                </p>
              </details>
              <details>
                <summary>Can I create videos in different languages?</summary>
                <p>
                  Advanced AI voice technologies support multilingual
                  generation across 170+ languages and accents, depending on
                  the model — adapt your content for international audiences
                  without recording every version.
                </p>
              </details>
              <details>
                <summary>Do I need video editing or technical skills?</summary>
                <p>
                  Absolutely not. Enter your script, select your digital twin,
                  generate your video. No editing skills or complicated
                  workflow required.
                </p>
              </details>
              <details>
                <summary>
                  Can I create videos for Instagram, TikTok and YouTube?
                </summary>
                <p>
                  Yes — generate content for different platforms and formats:
                  short-form educational videos, promotional videos and longer
                  presentations, exported for major platform requirements.
                </p>
              </details>
              <details>
                <summary>Can I use it to create an entire online course?</summary>
                <p>
                  Yes — turn written lessons and training materials into video
                  modules presented by your digital twin, and expand your
                  library without recording every lesson.
                </p>
              </details>
              <details>
                <summary>Can I still update my videos?</summary>
                <p>
                  Absolutely — modify your script and generate a new version.
                  No new recording session needed to change an intro, update
                  information, or test a different message.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* ── YOUR NEXT MOVE ── */}
        <section className="lp2-section lp2-lead" id="lead">
          <div className="lead-card">
            <p className="eyebrow">Stop creating content the hard way</p>
            <h2>
              Create more <em>without filming more.</em>
            </h2>
            <p>
              Stay visible without being constantly on camera. Turn your
              expertise into an endless source of video content — your ideas
              deserve to be seen, and your time deserves to be yours.
            </p>
            <LeadForm />
            <p className="lp2-micro" style={{ marginTop: 18 }}>
              Delegate your content creation to your AI agent now
            </p>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="lp2-footer">
        <div>
          <strong>AI Viral School</strong>
          <p>
            AI-powered video production for infopreneurs. Your text becomes
            your studio.
          </p>
        </div>
        <div>
          <span>Company</span>
          <Link href="/">Home</Link>
          <Link href="/articles">Articles</Link>
          <Link href="/video-analyze">Video analyzer</Link>
        </div>
        <div>
          <span>Contact</span>
          <a href="mailto:hello@aispringboard.com">hello@aispringboard.com</a>
          <p>© 2026 AI Viral School</p>
        </div>
      </footer>
    </div>
  );
}
