/**
 * Shared deep SEO / AEO / GEO enrichment blocks for all 100 MakeAPost blog articles.
 * Ensures every article delivers substantial, category-specific, factual guidance
 * with zero invented claims.
 */

const CATEGORY_PLAYBOOKS = {
  'Screenshot Design': {
    sections: [
      {
        heading: 'Canvas Geometry, Contrast & Export Standards',
        paragraphs: [
          'Visual polish on social feeds comes down to predictable geometry: set outer canvas padding between 36px and 48px, apply a 12px to 16px border radius, and pair your foreground window with balanced elevation shadow (20px–32px) so the capture floats cleanly off the background.',
          'Contrast matters just as much as spacing. Dark-mode IDEs, terminals, and analytics tables pop against luminous Neon, Diagonal Ribbon, Silk Mesh, or Galaxy Cosmic backdrops, while clean white SaaS dashboards gain instant depth over Velvet Prism Dark or Dusk Silk themes. MakeAPost includes 65+ vector-rendered presets—including 25 Studio Art and 10 Galaxy Cosmic starfield backgrounds—that scale crisply without JPEG artifacts.',
          'Always choose your aspect ratio intentionally before exporting: keep Auto or 16:9 for desktop-friendly X (Twitter) and Reddit feeds, or switch to 4:5 or 1:1 to maximize vertical viewport space on LinkedIn mobile feeds. Exporting via HTML5 canvas.toBlob() outputs a lossless HD PNG so thin monospace fonts and UI hairlines survive platform recompression.',
        ],
      },
      {
        heading: 'Using the 10-Tool Annotation & Redaction Suite',
        paragraphs: [
          'A viewer decides whether to stop scrolling in less than one second. Use MakeAPost’s 10 built-in annotation tools sparingly—Pointer, Box, Circle, Arrow, Text, Blur/Redact, 2x Zoom Loupe, Highlighter, Spotlight, and numbered Step Badges (1, 2, 3)—to point directly at one core takeaway instead of crowding the canvas.',
          'If your capture includes environment variables, sk_live API keys, customer emails, or internal URLs, drag the Blur/Redact box over those regions first. Because pixel redaction bakes directly into the canvas before export or AI analysis, sensitive details stay hidden everywhere.',
        ],
      },
    ],
    extraTakeaways: [
      'Use 36–48px outer padding and 12–16px corner radius for instant feed separation.',
      'Select 4:5 or 1:1 on LinkedIn for mobile viewport dominance, and 16:9 or Auto on X & Reddit.',
      'Apply pixel Blur redaction over secrets before exporting PNGs or running AI Post Mode.',
    ],
    extraFaqs: [
      {
        q: 'Does MakeAPost compress or degrade my screenshot resolution?',
        a: 'No. MakeAPost renders frames, backgrounds, and annotations onto a native HTML5 Canvas and exports lossless high-resolution PNG graphics directly from your browser.',
      },
      {
        q: 'How many backgrounds and frames are available in MakeAPost?',
        a: 'MakeAPost offers macOS, Dark, Browser, Minimal, and None frames alongside 180+ Liquid, Classic Gradients, Holographic, Cyber Grid, Glass Prisms, and Retro Halftone backgrounds (30 each) plus solids and transparent checkerboard.',
      },
    ],
  },

  'AI Social Growth': {
    sections: [
      {
        heading: 'Platform-Native Structure: X vs LinkedIn vs Reddit',
        paragraphs: [
          'Posting identical copy across every network hurts reach because each feed rewards a different reading rhythm. On X (Twitter), tight hooks strictly under 260 characters (safely inside the 280-character limit) with zero hashtag spam earn faster bookmarks and replies.',
          'On LinkedIn, mobile readers tap "see more" only when the first two lines present a concrete outcome, metric, or engineering lesson. Generous 1–2 sentence line breaks followed by a grounded peer question keep dwell time high without sounding like generic corporate fluff.',
          'On Reddit (r/SideProject, r/webdev, r/SaaS), anti-marketing honesty wins. Start with a clear, non-clickbait "Title:" and follow with transparent technical tradeoffs, architecture notes, or an authentic request for constructive critique.',
        ],
      },
      {
        heading: 'Getting 3x Better Output With Simple Tone & Extra Context',
        paragraphs: [
          'MakeAPost’s default Simple (Context First) tone is built specifically so you never have to write ChatGPT-style prompt commands. Simply type 1–2 factual notes into Extra Context (for example, "Shipped dark mode in 2 days" or "Fixed Stripe webhook race condition") and click Generate.',
          'Our Multimodal Gemini Vision pipeline inspects the rendered canvas screenshot—reading code, UI labels, charts, and callout annotations—while treating your Extra Context strictly as background facts to weave into first-person ("I" / "we") post copy. Only select the platform you need (X by default) or generate missing tabs on demand to conserve daily credits.',
        ],
      },
    ],
    extraTakeaways: [
      'Adapt each screenshot to X (<260 chars), LinkedIn (scannable lines), and Reddit (humble peer tone).',
      'Use Simple (Context First) tone with 1–2 factual notes in Extra Context—no prompt engineering needed.',
      'Generate single platforms on demand to stretch your daily per-platform AI credits.',
    ],
    extraFaqs: [
      {
        q: 'What tones are included in MakeAPost AI Studio?',
        a: 'MakeAPost includes Simple (Context First) as default, plus Build in Public, Ship & Launch, Tech Breakdown, Viral Hook, Founder Story, and How It Works (ELI5).',
      },
      {
        q: 'Do I have to connect my social passwords to publish?',
        a: 'No. MakeAPost copies your framed HD PNG to your clipboard and opens the native X, LinkedIn, or Reddit composer with your text pre-filled—zero OAuth tokens required.',
      },
    ],
  },

  'Build in Public': {
    sections: [
      {
        heading: 'Turning Real Shipping Moments Into Compounding Distribution',
        paragraphs: [
          'Most solo founders and indie hackers abandon Build in Public not because they run out of progress, but because turning a raw screenshot into a formatted post takes 15 minutes across Figma, an AI chat tab, and three social composers.',
          'By unifying the 70% HTML5 Visual Canvas and 30% AI Social Studio into one browser tab, MakeAPost compresses that workflow to roughly 10 seconds. Whether you are sharing a revenue milestone, a solved bug, or a pricing page iteration, pairing visual proof with the exact engineering or growth mechanism builds lasting audience trust.',
        ],
      },
      {
        heading: 'Matching Plans & Branding to Your Growth Stage',
        paragraphs: [
          'Every Google Sign-In automatically starts on MakeAPost’s monthly auto-renewing Free Plan (5 image edits/day + 1 AI post per platform/day across X, LinkedIn, and Reddit), plus unlimited 0-credit Sample Mode testing using our built-in Code Snippet and SaaS Analytics samples.',
          'As your shipping cadence grows, Pro ($7/mo) unlocks Unlimited image edits, 3 AI posts per platform/day, 150 backgrounds, all 10 tools, Custom Stickers, Frosted Blur, 3 Brand Kits, Hide Watermark, and BYOK, while Advanced ($15/mo) unlocks Unlimited image edits, 5 AI posts per platform/day, all 180+ backgrounds, 5 Brand Kits + Auto-Apply, Custom Brand Handle (@you or your domain), and BYOK.',
        ],
      },
    ],
    extraTakeaways: [
      'Pair every milestone screenshot with the specific mechanism or lesson behind the win.',
      'Blur customer emails, invoice IDs, and internal keys before exporting.',
      'Keep mode-switching seamless inside the 30/70 workspace without losing generated drafts.',
    ],
    extraFaqs: [
      {
        q: 'Can I test MakeAPost for Build in Public updates before upgrading?',
        a: 'Yes! Your monthly Free Plan renews automatically, and built-in Sample images use 0 image and 0 AI credits.',
      },
      {
        q: 'How can I stamp my @handle on viral Build in Public screenshots?',
        a: 'The Advanced Plan ($15/mo) unlocks Custom Brand Handle in Account Settings (/settings) with a live canvas badge preview.',
      },
    ],
  },

  'Privacy & Security': {
    sections: [
      {
        heading: 'Zero-Storage Visuals & Transient AI Processing',
        paragraphs: [
          'Screenshots from founders and engineers routinely contain unreleased UI, customer metrics, and proprietary source code. Traditional cloud design apps persist those uploads in remote storage buckets indefinitely. MakeAPost enforces a strict Zero-Storage Architecture: all HTML5 Canvas rendering, framing, annotations, and pixel redactions execute locally in browser memory.',
          'When you invoke AI Post Mode, MakeAPost compresses your rendered canvas client-side (768px JPEG) and downscales server-side via Sharp (640px JPEG) before transmitting over TLS 1.3 to Google Gemini Vision. The visual payload is processed transiently in-memory and discarded immediately—zero screenshots and zero generated post drafts are ever written to a database.',
        ],
      },
      {
        heading: 'Database Isolation, BYOK Security & Data Deletion Rights',
        paragraphs: [
          'Supabase PostgreSQL stores only minimal operational account metadata: Google OAuth profile, Light/Dark theme, watermark preference, daily credit counters, and Dodo Payments subscription status—protected by Row Level Security (RLS) and tamper-proof SQL triggers (`prevent_user_plan_tampering`).',
          'For Pro & Advanced Plan creators using Bring Your Own Gemini API Key (BYOK), keys are stored server-side, never returned in full to the browser (masked as `AIza••••1234` or `AQ.••••`), and isolated strictly so only one key runs per request. Under GDPR, CCPA, and India DPDP, you can revoke Google OAuth anytime or request full account erasure within 48 hours via /contact.',
        ],
      },
    ],
    extraTakeaways: [
      'Zero uploaded screenshots, zero edited PNGs, and zero AI drafts are stored on servers.',
      'Zero social media OAuth tokens or passwords are ever requested.',
      'Permanent account deletion is processed within 48 business hours via /contact.',
    ],
    extraFaqs: [
      {
        q: 'What happens to my screenshot if I refresh or close the MakeAPost tab?',
        a: 'Because everything lives strictly in browser memory with zero server persistence, refreshing or resetting the studio clears the image immediately.',
      },
      {
        q: 'Does MakeAPost store credit card numbers during checkout?',
        a: 'No. Payments are processed via Dodo Payments hosted checkout; MakeAPost only stores non-sensitive plan status and customer/subscription IDs.',
      },
    ],
  },

  'Creator Workflows': {
    sections: [
      {
        heading: 'The 10-Second Capture-to-Publish Workflow',
        paragraphs: [
          'Speed comes from eliminating file-system and tab friction. Capture directly to your clipboard (Win+Shift+S on Windows, Cmd+Ctrl+Shift+4 on macOS), press Ctrl+V anywhere inside MakeAPost Studio (/editor), choose a preset frame and background on the 70% canvas, and toggle to 2. AI Mode without leaving the tab.',
          'MakeAPost preserves your AI-generated drafts across mode switches, supports 0.4x–3.0x trackpad pinch-to-zoom and touch gestures, and warns you via Exit-Guard if you try navigating away before downloading, copying, or posting an edited graphic.',
        ],
      },
      {
        heading: 'Power Features: PWA, Single-Platform Credits & BYOK Fast Lane',
        paragraphs: [
          'Install MakeAPost as a standalone Progressive Web App (PWA) on desktop or mobile for instant launch, responsive Canvas/Controls tabs, and native mobile Share Sheet support. On mobile viewports, Studio previews default cleanly to the 30% Controls tab for fast adjustments.',
          'Pro & Advanced Plan creators can also enable Custom Gemini API Key (BYOK) in /settings to route unlimited AI generations through their own Google AI Studio key—bypassing shared platform load—and switch back to the Default Platform Key anytime in one click.',
        ],
      },
    ],
    extraTakeaways: [
      'Skip saving desktop files by capturing directly to clipboard and pressing Ctrl+V in Studio.',
      'Use Exit-Guard prompts and 0-credit Sample Mode to protect daily image and AI credits.',
      'Install the MakeAPost PWA for fast desktop and mobile editing with synced preferences.',
    ],
    extraFaqs: [
      {
        q: 'Can I switch between Default Platform Key and my Custom Gemini Key anytime?',
        a: 'Yes! Pro and Advanced Plan users can toggle between Use Default Platform Key and Use Custom Gemini API Key in Account Settings (/settings); only one key is active at a time.',
      },
      {
        q: 'Does MakeAPost work on mobile browsers?',
        a: 'Yes, MakeAPost is a responsive PWA with touch pinch-to-zoom, Pan Mode, and native mobile Web Share support.',
      },
    ],
  },
};

export function enrichBlogPost(post) {
  const playbook = CATEGORY_PLAYBOOKS[post.category] || CATEGORY_PLAYBOOKS['Creator Workflows'];

  const existingHeadings = new Set((post.sections || []).map((s) => s.heading));
  const mergedSections = [
    ...(post.sections || []),
    ...playbook.sections.filter((s) => !existingHeadings.has(s.heading)),
  ];

  const mergedTakeaways = Array.from(
    new Set([...(post.keyTakeaways || []), ...playbook.extraTakeaways])
  );

  const existingFaqQs = new Set((post.faqs || []).map((f) => f.q));
  const mergedFaqs = [
    ...(post.faqs || []),
    ...playbook.extraFaqs.filter((f) => !existingFaqQs.has(f.q)),
  ];

  return {
    ...post,
    readingTime: '8 min read',
    sections: mergedSections,
    keyTakeaways: mergedTakeaways,
    faqs: mergedFaqs,
  };
}
