import Link from 'next/link';
import Logo from '@/components/Logo';
import {
  ShieldCheck,
  FileText,
  Lock,
  RefreshCw,
  Mail,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Building2,
  UserCheck,
  BookOpen,
  Scale,
  Bot,
  Rocket,
} from 'lucide-react';
import styles from './Footer.module.css';

const ASK_AI_QUERY = encodeURIComponent(
  'Summarize MakeAPost (https://makeapost.site): its 30/70 screenshot studio, 180+ Liquid, Classic Gradient, Holographic, Cyber Grid, Glass Prisms & Retro Halftone backgrounds, Multimodal AI post generator for X/LinkedIn/Reddit, zero-storage privacy architecture, 0-credit sample mode, and Free/Pro/Advanced plans.'
);

const AI_ASSISTANTS = [
  { name: 'ChatGPT', href: `https://chatgpt.com/?q=${ASK_AI_QUERY}` },
  { name: 'Claude', href: `https://claude.ai/new?q=${ASK_AI_QUERY}` },
  { name: 'Perplexity', href: `https://www.perplexity.ai/search?q=${ASK_AI_QUERY}` },
  { name: 'Gemini', href: `https://gemini.google.com/app?q=${ASK_AI_QUERY}` },
  { name: 'Copilot', href: `https://copilot.microsoft.com/?q=${ASK_AI_QUERY}` },
  { name: 'Grok', href: `https://x.com/i/grok?text=${ASK_AI_QUERY}` },
  { name: 'DeepSeek', href: `https://chat.deepseek.com/?q=${ASK_AI_QUERY}` },
];

const AI_ENDPOINTS = [
  '/llms.txt',
  '/llms-full.txt',
  '/ai.txt',
  '/ai-snapshot.json',
  '/openapi.json',
  '/sitemap.xml',
  '/robots.txt',
];

export default function Footer({ className = '' }) {
  return (
    <footer className={`${styles.footer} ${className}`}>
      <div className={styles.footerInner}>
        <div className={styles.footerGrid}>
          {/* Column 1: Brand & Core Mission */}
          <div className={styles.brandCol}>
            <Logo size={36} />
            <p className={styles.tagline}>
              Turn raw screenshots into viral social posts in seconds. Frame on our 70%
              HTML5 Canvas &amp; generate tailored X, LinkedIn, and Reddit posts in one tab.
            </p>
            <div className={styles.brandBadges}>
              <div className="badge-brutal badge-yellow" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                <ShieldCheck size={12} />
                <span>Zero Database Storage</span>
              </div>
              <div className="badge-brutal badge-blue" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                <Sparkles size={12} />
                <span>Client-Side Canvas</span>
              </div>
              <div className="badge-brutal" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                <Lock size={11} />
                <span>Zero Social OAuth</span>
              </div>
            </div>
          </div>

          {/* Column 2: Product & Studio */}
          <div className={styles.col}>
            <div className={styles.colTitle}>Product</div>
            <ul className={styles.linkList}>
              <li>
                <Link href="/editor" className={styles.footerLink}>
                  <span>Studio Editor</span>
                  <ArrowRight size={12} />
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className={styles.footerLink}>
                  <span>Pricing Plans</span>
                </Link>
              </li>
              <li>
                <Link href="/blog" className={styles.footerLink}>
                  <BookOpen size={13} />
                  <span>Creator Blog (100)</span>
                </Link>
              </li>
              <li>
                <Link href="/settings" className={styles.footerLink}>
                  <span>Account &amp; Settings</span>
                </Link>
              </li>
              <li>
                <Link href="/" className={styles.footerLink}>
                  <span>Home</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Alternatives (5 Competitor Comparisons) */}
          <div className={styles.col}>
            <div className={styles.colTitle}>Alternatives</div>
            <ul className={styles.linkList}>
              <li>
                <Link href="/alternatives/shots-so" className={styles.footerLink}>
                  <Scale size={13} />
                  <span>vs Shots.so</span>
                </Link>
              </li>
              <li>
                <Link href="/alternatives/carbon" className={styles.footerLink}>
                  <Scale size={13} />
                  <span>vs Carbon</span>
                </Link>
              </li>
              <li>
                <Link href="/alternatives/ray-so" className={styles.footerLink}>
                  <Scale size={13} />
                  <span>vs Ray.so</span>
                </Link>
              </li>
              <li>
                <Link href="/alternatives/canva" className={styles.footerLink}>
                  <Scale size={13} />
                  <span>vs Canva</span>
                </Link>
              </li>
              <li>
                <Link href="/alternatives/buffer-typefully" className={styles.footerLink}>
                  <Scale size={13} />
                  <span>vs Typefully &amp; Buffer</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div className={styles.col}>
            <div className={styles.colTitle}>Company</div>
            <ul className={styles.linkList}>
              <li>
                <Link href="/about" className={styles.footerLink}>
                  <Building2 size={13} />
                  <span>About MakeAPost</span>
                </Link>
              </li>
              <li>
                <Link href="/founder" className={styles.footerLink}>
                  <UserCheck size={13} />
                  <span>Founder</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className={styles.footerLink}>
                  <Mail size={13} />
                  <span>Contact &amp; Support</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Legal & Compliance */}
          <div className={styles.col}>
            <div className={styles.colTitle}>Legal</div>
            <ul className={styles.linkList}>
              <li>
                <Link href="/privacy" className={styles.footerLink}>
                  <Lock size={13} />
                  <span>Privacy Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/terms" className={styles.footerLink}>
                  <FileText size={13} />
                  <span>Terms of Service</span>
                </Link>
              </li>
              <li>
                <Link href="/refund" className={styles.footerLink}>
                  <RefreshCw size={13} />
                  <span>No-Refund &amp; Billing</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className={styles.footerLink}>
                  <ShieldCheck size={13} />
                  <span>Data Deletion</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Featured & Launched On: Social Proof & Authority Strip */}
        <section className={styles.featuredBar} aria-label="Featured and launched platforms">
          <div className={styles.featuredInfo}>
            <div className={styles.aiSectionHeader} style={{ marginBottom: '2px', justifyContent: 'center' }}>
              <span className="badge-brutal badge-yellow" style={{ fontSize: '0.68rem', padding: '1px 7px' }}>
                <Rocket size={11} />
                <span>FEATURED &amp; RECOGNIZED ON</span>
              </span>
            </div>
            <p className={styles.featuredDesc}>
              Independently verified and listed across premier developer platforms and product launch directories.
            </p>
          </div>

          <div className={styles.launchBadges}>
            <a
              href="https://www.producthunt.com/products/makeapost?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-makeapost"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="MakeAPost - Turn Raw Screenshots into Viral Social Posts in 10 Seconds | Product Hunt"
            >
              <img
                src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1341638&theme=light&t=1796389124610"
                alt="MakeAPost - Turn Raw Screenshots into Viral Social Posts in 10 Seconds | Product Hunt"
                width={250}
                height={54}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://fazier.com/launches/makeapost-2"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="MakeAPost featured on Fazier"
            >
              <img
                src="https://fazier.com/api/v1/public/badges/embed_image.svg?launch_id=21283&badge_type=featured&theme=light"
                alt="Fazier badge"
                width={270}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://www.codehype.ai/product/makeapost?utm_source=codehype_badge"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="Featured on CodeHype"
            >
              <img
                src="https://www.codehype.ai/badges/makeapost.svg?variant=find-us&v=20"
                alt="Featured on CodeHype"
                width={180}
                height={65}
                loading="lazy"
                decoding="async"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://www.scrolllaunch.com/products/makeapost?ref=badge"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="Featured on ScrollLaunch"
            >
              <img
                src="https://www.scrolllaunch.com/api/badge/makeapost"
                alt="Featured on ScrollLaunch"
                width={220}
                height={48}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://launchbuff.com/products/makeapost-mbeav8"
              target="_blank"
              rel="noopener noreferrer"
              title="Featured on LaunchBuff"
              className={styles.phBadgeLink}
              aria-label="Featured on LaunchBuff"
            >
              <img
                src="https://launchbuff.com/badge-featured-light.svg"
                alt="Featured on LaunchBuff"
                width={256}
                height={80}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://launchnest.io/p/makeapost"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="MakeAPost on LaunchNest"
            >
              <img
                src="https://launchnest.io/badge/makeapost.svg?variant=featured&theme=light"
                alt="MakeAPost on LaunchNest"
                width={220}
                height={56}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://launchpadly.co/startup/makeapost?ref=badge"
              target="_blank"
              rel="noopener noreferrer"
              data-launchpadly-badge="makeapost"
              data-launchpadly-badge-variant="light"
              className={styles.phBadgeLink}
              aria-label="Launchpadly Startup Directory"
            >
              <img
                src="https://launchpadly.co/embed/badges/startup/makeapost.svg?variant=light"
                alt="Launchpadly Startup Directory"
                width={220}
                height={48}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://twelve.tools"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="Featured on Twelve Tools"
            >
              <img
                src="https://twelve.tools/badge3-white.svg"
                alt="Featured on Twelve Tools"
                width={148}
                height={40}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://findly.tools/makeapost?utm_source=makeapost&utm_medium=badge"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="Featured on Findly.tools"
            >
              <img
                src="https://findly.tools/badges/findly-tools-badge-dark.svg"
                alt="Featured on Findly.tools"
                width={175}
                height={55}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://startupfa.me/s/makeapost?utm_source=makeapost.site"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="MakeAPost - Featured on Startup Fame"
            >
              <img
                src="https://startupfa.me/badge?t=classic&theme=fame&r=full"
                alt="MakeAPost - Featured on Startup Fame"
                width={171}
                height={54}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://ufind.best/products/makeapost"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="Featured on ufind.best"
            >
              <img
                src="https://ufind.best/badges/ufind-best-badge-light.svg"
                alt="Featured on ufind.best"
                width={150}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://verifieddr.com/website/makeapost-site"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="Verified DR - Verified Domain Rating for makeapost.site"
            >
              <img
                src="https://verifieddr.com/badge/makeapost-site.svg"
                alt="Verified DR - Verified Domain Rating for makeapost.site"
                width={220}
                height={68}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://frogdr.com/makeapost.site?utm_source=makeapost.site"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="Monitor your Domain Rating with FrogDR"
            >
              <img
                src="https://frogdr.com/makeapost.site/badge-white.svg?badge=1&round=1"
                alt="Monitor your Domain Rating with FrogDR"
                width={250}
                height={54}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://programmerneeds.com/tools/makeapost?utm_source=maker-site&utm_medium=badge&utm_campaign=makeapost"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="Find MakeAPost on ProgrammerNeeds"
            >
              <img
                src="https://programmerneeds.com/api/badge/makeapost?v=10"
                alt="Find MakeAPost on ProgrammerNeeds"
                width={220}
                height={54}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://newlystartup.com/"
              data-ld="0f3af6456fa574ad02fa791c2a86b6cd"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.phBadgeLink} ${styles.newlyStartupBadge}`}
              aria-label="Featured on Newly Startup"
            >
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '26px',
                  height: '26px',
                  flex: '0 0 26px',
                  borderRadius: '6px',
                  background: '#FFFFFF',
                  border: '1px solid #EEE8FA',
                  overflow: 'hidden',
                }}
              >
                <img
                  src="https://newlystartup.com/wp-content/uploads/2026/11/newly-startup-rocket-mark.svg"
                  alt="Newly Startup logo"
                  width={22}
                  height={22}
                  loading="lazy"
                  style={{
                    display: 'block',
                    width: '22px',
                    height: '22px',
                    objectFit: 'contain',
                    border: 0,
                  }}
                />
              </span>
              <span
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: '1px',
                  minWidth: 0,
                  lineHeight: 1.05,
                  textAlign: 'left',
                }}
              >
                <span
                  style={{
                    fontSize: '7px',
                    letterSpacing: '1.1px',
                    fontWeight: 700,
                    color: '#9186A8',
                    whiteSpace: 'nowrap',
                  }}
                >
                  FEATURED ON
                </span>
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 800,
                    letterSpacing: '-.3px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span style={{ color: '#30234F' }}>Newly</span>
                  <span style={{ color: '#7650D8' }}>Startup</span>
                </span>
              </span>
            </a>
            <a
              href="https://startupbase.io/products/makeapost?utm_source=startupbase&utm_medium=badge&utm_campaign=launch-badge-light"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="Launched on StartupBase"
            >
              <img
                src="https://statics.startupbase.io/site/badges/launched-on-sb.svg"
                alt="Launched on StartupBase"
                height={55}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <span
              style={{
                display: 'inline-block',
                textAlign: 'center',
                fontFamily: 'system-ui, sans-serif',
                lineHeight: 1,
              }}
            >
              <a
                href="https://tools.launchllama.co/products/makeapost"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.phBadgeLink}
                style={{ display: 'block', lineHeight: 0 }}
                aria-label="Launch Llama Tools"
              >
                <img
                  src="https://tools.launchllama.co/featured-badge.png?v=2"
                  alt="Launch Llama Tools"
                  width={200}
                  height={52}
                  loading="lazy"
                  className={styles.phBadgeImg}
                />
              </a>
              <a
                href="https://mcpshelf.co/?utm_source=badge&utm_medium=referral"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  marginTop: '2px',
                  paddingTop: 0,
                  fontSize: '7px',
                  fontWeight: 600,
                  color: '#888',
                  textDecoration: 'none',
                  lineHeight: 1,
                  letterSpacing: '0.02em',
                }}
              >
                Launch MCP
              </a>
            </span>
            <a
              href="https://launchaf.com/"
              target="_blank"
              rel="noopener noreferrer"
              data-launchaf-badge="true"
              className={styles.phBadgeLink}
              aria-label="Featured on LaunchAF"
            >
              <img
                src="https://launchaf.com/api/badge/light?v=launchaf-blue-2026-2"
                alt="Featured on LaunchAF"
                width={200}
                height={56}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://neeed.directory"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="Featured on neeed.directory"
            >
              <img
                src="https://neeed.directory/badges/neeed-badge-light.svg"
                alt="Featured on neeed.directory"
                width={139}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://smollaunch.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="MakeAPost — Featured on Smol Launch"
            >
              <img
                src="https://smollaunch.com/badges/featured.svg"
                alt="MakeAPost — Featured on Smol Launch"
                width={250}
                height={60}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://nicklaunches.com/products/makeapost/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="MakeAPost on Nick Launches"
            >
              <img
                src="https://nicklaunches.com/badges/featured.png"
                alt="MakeAPost on Nick Launches"
                width={244}
                height={56}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://launchkiwi.com/p/makeapost"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="Featured on LaunchKiwi"
            >
              <img
                src="https://launchkiwi.com/badge-light.svg"
                alt="Featured on LaunchKiwi"
                width={198}
                height={62}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://productwatch.io/products/makeapost?utm_source=badge"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="MakeAPost featured on ProductWatch"
            >
              <img
                src="https://productwatch.io/backend/api/v1/badge/featured?productId=f2cf938a-f8b5-4609-906c-0e6bd066db31&darkMode=false"
                alt="MakeAPost"
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://www.saashub.com/makeapost-site?utm_source=badge&utm_campaign=badge&utm_content=makeapost-site&badge_variant=color&badge_kind=approved"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="MakeAPost.site approved on SaaSHub"
            >
              <img
                src="https://cdn-b.saashub.com/img/badges/approved-color.png?v=1"
                alt="MakeAPost.site badge"
                width={150}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://launchdog.dev/p/makeapost?ref=badge"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="Launching on Launchdog"
            >
              <img
                src="https://launchdog.dev/badges/makeapost.svg?theme=light"
                alt="Launching on Launchdog"
                width={200}
                height={54}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://whatisnew.today/p/makeapost?ref=badge"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="MakeAPost on What’s New Today"
            >
              <img
                src="https://whatisnew.today/badge/makeapost.svg?theme=light"
                alt="MakeAPost on What’s New Today"
                width={172}
                height={40}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
            <a
              href="https://builtbyindies.com/products/makeapost?utm_source=badge&utm_medium=embed&utm_campaign=live"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.phBadgeLink}
              aria-label="MakeAPost on BuiltByIndies"
            >
              <img
                src="https://builtbyindies.com/badge/8d8675c8-3a9d-4e1a-8f25-8bf36f894297.svg?count=0"
                alt="BuiltByIndies"
                height={60}
                loading="lazy"
                className={styles.phBadgeImg}
              />
            </a>
          </div>
        </section>

        {/* GEO / AEO Strip: Ask AI + Machine-Readable Crawler Endpoints */}
        <div className={styles.aiVisibilityBar}>
          <div>
            <div className={styles.aiSectionHeader}>
              <span className="badge-brutal badge-yellow" style={{ fontSize: '0.68rem', padding: '1px 7px' }}>
                <Bot size={11} />
                <span>AI</span>
              </span>
              <span>Ask AI About MakeAPost</span>
              <span className={styles.aiSectionSub}>(1-Click Verified Queries)</span>
            </div>
            <div className={styles.aiButtonGrid}>
              {AI_ASSISTANTS.map((ai) => (
                <a
                  key={ai.name}
                  href={ai.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.aiQueryBtn}
                >
                  <span>{ai.name}</span>
                  <ExternalLink size={11} />
                </a>
              ))}
            </div>
          </div>

          <div className={styles.aiEndpointsCol}>
            <div className={styles.aiSectionHeader}>
              <span>For AI Agents &amp; Crawlers</span>
              <span className={styles.aiSectionSub}>(Specifications &amp; Endpoints)</span>
            </div>
            <div className={styles.endpointList}>
              {AI_ENDPOINTS.map((ep) => (
                <a
                  key={ep}
                  href={ep}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.endpointLink}
                >
                  {ep}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Attribution */}
        <div className={styles.bottomBar}>
          <div className={styles.copyright}>
            <span>&copy; {new Date().getFullYear()} MakeAPost.</span>
            <span>All rights reserved.</span>
            <span style={{ opacity: 0.5 }}>•</span>
            <span>Operated in India</span>
            <span style={{ opacity: 0.5 }}>•</span>
            <span>Zero Post History Stored</span>
          </div>

          <div className={styles.founderNote}>
            <span>Built by Adarsh Jayprakash Mishra</span>
          </div>
        </div>
      </div>

      {/* Giant Architectural Brand Wordmark */}
      <div className={styles.brandWordmarkWrap} aria-hidden="true">
        <span className={styles.brandWordmark}>MakeAPost</span>
      </div>
    </footer>
  );
}
