// MakeAPost — Central Billing, Plan Limits & Credit Normalization Rules

export const DEFAULT_WATERMARK_TEXT = 'made with makeapost.site';

export const PLANS = {
  free: {
    id: 'free',
    name: 'Free',
    priceMonthly: 0,
    dailyImages: 5,
    isUnlimitedImages: false,
    dailyAiPerPlatform: 1,
    unlockedBgPerCategory: 10,
    unlockedToolCount: 6,
    maxBrandKits: 1,
    canAutoApplyBrandKit: false,
    canCustomStickers: false,
    canFrostedBlur: false,
    canHideWatermark: false,
    canCustomWatermark: false,
    canCustomGeminiKey: false,
    badgeLabel: 'FREE',
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    priceMonthly: 7,
    dailyImages: null,
    isUnlimitedImages: true,
    dailyAiPerPlatform: 3,
    unlockedBgPerCategory: 25,
    unlockedToolCount: 10,
    maxBrandKits: 3,
    canAutoApplyBrandKit: false,
    canCustomStickers: true,
    canFrostedBlur: true,
    canHideWatermark: true,
    canCustomWatermark: false,
    canCustomGeminiKey: true,
    badgeLabel: 'PRO',
  },
  advanced: {
    id: 'advanced',
    name: 'Advanced',
    priceMonthly: 15,
    dailyImages: null,
    isUnlimitedImages: true,
    dailyAiPerPlatform: 5,
    unlockedBgPerCategory: 30,
    unlockedToolCount: 10,
    maxBrandKits: 5,
    canAutoApplyBrandKit: true,
    canCustomStickers: true,
    canFrostedBlur: true,
    canHideWatermark: true,
    canCustomWatermark: true,
    canCustomGeminiKey: true,
    badgeLabel: 'ADVANCED',
  },
};

export function getTodayUtcDate() {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Computes the user's current auto-renewing 1-month Free plan cycle
 * anchored to their first Google Sign-In date (createdAt).
 */
export function getFreeCycleDates(createdAt) {
  const anchor = createdAt ? new Date(createdAt) : new Date();
  const now = new Date();
  let start = new Date(anchor.getTime());
  if (Number.isNaN(start.getTime())) {
    start = new Date();
  }

  let end = new Date(start.getTime());
  end.setMonth(end.getMonth() + 1);

  let guard = 0;
  while (end.getTime() <= now.getTime() && guard < 240) {
    start = new Date(end.getTime());
    end = new Date(start.getTime());
    end.setMonth(end.getMonth() + 1);
    guard += 1;
  }

  return {
    cycleStart: start.toISOString(),
    cycleEnd: end.toISOString(),
  };
}

/**
 * Resolves the user's effective active plan ('free' | 'pro' | 'advanced').
 * Cancelled subscriptions retain paid tier access until current_period_end passes.
 */
export function getEffectivePlanId(userRow) {
  if (!userRow) return 'free';
  const rawPlan = userRow.plan;
  if (rawPlan !== 'pro' && rawPlan !== 'advanced') return 'free';

  const status = userRow.plan_status || 'active';
  if (status === 'active') return rawPlan;

  if (status === 'cancelled' && userRow.current_period_end) {
    const endMs = new Date(userRow.current_period_end).getTime();
    if (!Number.isNaN(endMs) && endMs > Date.now()) {
      return rawPlan;
    }
  }

  return 'free';
}

export function getPlanConfig(planId) {
  return PLANS[planId] || PLANS.free;
}

/**
 * Normalizes daily image & per-platform AI credits, resetting if last_credit_reset !== today.
 */
export function normalizeDailyCredits(userRow) {
  const today = getTodayUtcDate();
  const lastReset = userRow?.last_credit_reset
    ? String(userRow.last_credit_reset).slice(0, 10)
    : null;

  if (lastReset !== today) {
    return {
      today,
      needsReset: true,
      imageCreditsUsed: 0,
      aiCreditsUsed: { x: 0, linkedin: 0, reddit: 0 },
    };
  }

  const rawAi = userRow?.ai_credits_used && typeof userRow.ai_credits_used === 'object'
    ? userRow.ai_credits_used
    : {};

  return {
    today,
    needsReset: false,
    imageCreditsUsed: Math.max(0, Number(userRow?.image_credits_used || 0)),
    aiCreditsUsed: {
      x: Math.max(0, Number(rawAi.x || 0)),
      linkedin: Math.max(0, Number(rawAi.linkedin || 0)),
      reddit: Math.max(0, Number(rawAi.reddit || 0)),
    },
  };
}

/**
 * Enforces watermark permissions based on the user's plan.
 * - free: locked to DEFAULT_WATERMARK_TEXT
 * - pro: allows DEFAULT_WATERMARK_TEXT or 'none'
 * - advanced: allows DEFAULT_WATERMARK_TEXT, 'none', or custom brand handle (<= 40 chars)
 */
export function enforceWatermarkForPlan(watermark, planId) {
  const clean = typeof watermark === 'string' ? watermark.trim().slice(0, 40) : DEFAULT_WATERMARK_TEXT;

  if (planId === 'free') {
    return DEFAULT_WATERMARK_TEXT;
  }

  if (planId === 'pro') {
    if (clean === 'none' || clean === 'hide' || clean === '') {
      return 'none';
    }
    return DEFAULT_WATERMARK_TEXT;
  }

  // advanced
  if (clean === 'none' || clean === 'hide' || clean === '') {
    return 'none';
  }
  return clean || DEFAULT_WATERMARK_TEXT;
}
