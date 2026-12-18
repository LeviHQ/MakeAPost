/**
 * MakeAPost — 180 Creative Backgrounds across 6 Categories (30 each)
 * Categories: Liquid, Classic Gradients, Holographic, Cyber Grid, Glass Prisms, Retro Halftone
 * Vector-rendered on HTML5 Canvas for infinite HD resolution and rendered in CSS
 * for crisp, zero-lag modal swatches.
 */

const buildLiquid = ([id, name, baseGradient, orbs, fluidColors, featuredFront = false]) => ({
  id,
  name,
  category: 'Liquid',
  ...(featuredFront ? { featuredFront: true } : {}),
  baseGradient,
  orbs: orbs.map(([x, y, r, color]) => ({ x, y, r, color })),
  pattern: 'fluid',
  fluidColors,
});

const buildGradient = ([id, name, baseGradient]) => ({
  id,
  name,
  category: 'Classic Gradients',
  baseGradient,
  orbs: [],
  pattern: 'none',
});

const buildHolo = ([id, name, baseGradient, holoColors, featuredFront = false]) => ({
  id,
  name,
  category: 'Holographic',
  ...(featuredFront ? { featuredFront: true } : {}),
  baseGradient,
  orbs: [
    { x: 0.20, y: 0.25, r: 0.72, color: holoColors[0] },
    { x: 0.80, y: 0.75, r: 0.72, color: holoColors[1] },
    { x: 0.50, y: 0.45, r: 0.60, color: holoColors[2] },
  ],
  pattern: 'holo',
  holoColors,
});

const buildCyberGrid = ([id, name, baseGradient, orbA, orbB, gridColor, featuredFront = false]) => ({
  id,
  name,
  category: 'Cyber Grid',
  ...(featuredFront ? { featuredFront: true } : {}),
  baseGradient,
  orbs: [
    { x: 0.20, y: 0.24, r: 0.68, color: orbA },
    { x: 0.80, y: 0.76, r: 0.68, color: orbB },
  ],
  pattern: 'cybergrid',
  patternColor: gridColor,
});

const buildPrisms = ([id, name, baseGradient, prismColors, featuredFront = false]) => ({
  id,
  name,
  category: 'Glass Prisms',
  ...(featuredFront ? { featuredFront: true } : {}),
  baseGradient,
  orbs: [
    { x: 0.22, y: 0.24, r: 0.65, color: prismColors[0] },
    { x: 0.78, y: 0.76, r: 0.65, color: prismColors[1] },
  ],
  pattern: 'prisms',
  prismColors,
});

const buildHalftone = ([id, name, baseGradient, orbA, orbB, dotColor, featuredFront = false]) => ({
  id,
  name,
  category: 'Retro Halftone',
  ...(featuredFront ? { featuredFront: true } : {}),
  baseGradient,
  orbs: [
    { x: 0.22, y: 0.24, r: 0.68, color: orbA },
    { x: 0.78, y: 0.76, r: 0.68, color: orbB },
  ],
  pattern: 'halftone',
  patternColor: dotColor,
});

// =========================================================================
// 1. 30 Liquid Backgrounds
// =========================================================================
const LIQUID_PRESETS = [
  ['art_fluid_electric', 'Liquid Neon', ['#0284C7', '#2563EB', '#EC4899'], [[0.22, 0.26, 0.68, 'rgba(34, 211, 238, 0.82)'], [0.78, 0.72, 0.68, 'rgba(236, 72, 153, 0.85)'], [0.50, 0.48, 0.58, 'rgba(37, 99, 235, 0.72)']], ['rgba(236, 72, 153, 0.78)', 'rgba(34, 211, 238, 0.75)', 'rgba(37, 99, 235, 0.65)'], true],
  ['art_fluid_lava', 'Liquid Lava', ['#18181B', '#991B1B', '#F97316'], [[0.22, 0.26, 0.68, 'rgba(249, 115, 22, 0.80)'], [0.78, 0.72, 0.68, 'rgba(225, 29, 72, 0.82)']], ['rgba(251, 146, 60, 0.78)', 'rgba(225, 29, 72, 0.75)', 'rgba(250, 204, 21, 0.55)'], true],
  ['art_fluid_emerald', 'Liquid Jade', ['#042F2E', '#059669', '#A3E635'], [[0.22, 0.26, 0.68, 'rgba(16, 185, 129, 0.80)'], [0.78, 0.72, 0.68, 'rgba(163, 230, 53, 0.72)']], ['rgba(52, 211, 153, 0.75)', 'rgba(163, 230, 53, 0.68)', 'rgba(6, 182, 212, 0.60)']],
  ['art_fluid_amethyst', 'Liquid Amethyst', ['#1E1B4B', '#7C3AED', '#F472B6'], [[0.22, 0.26, 0.68, 'rgba(139, 92, 246, 0.82)'], [0.78, 0.72, 0.68, 'rgba(244, 114, 182, 0.78)']], ['rgba(168, 85, 247, 0.78)', 'rgba(244, 114, 182, 0.74)', 'rgba(59, 130, 246, 0.60)']],
  ['art_fluid_oceanic', 'Liquid Ocean', ['#0C4A6E', '#0284C7', '#5EEAD4'], [[0.22, 0.26, 0.68, 'rgba(56, 189, 248, 0.82)'], [0.78, 0.72, 0.68, 'rgba(94, 234, 212, 0.78)']], ['rgba(56, 189, 248, 0.78)', 'rgba(94, 234, 212, 0.72)', 'rgba(37, 99, 235, 0.62)']],
  ['art_fluid_sunset', 'Liquid Sunset', ['#4C0519', '#E11D48', '#F59E0B'], [[0.20, 0.25, 0.68, 'rgba(251, 113, 133, 0.80)'], [0.80, 0.75, 0.68, 'rgba(251, 191, 36, 0.78)']], ['rgba(244, 63, 94, 0.78)', 'rgba(251, 146, 60, 0.74)', 'rgba(250, 204, 21, 0.62)']],
  ['art_fluid_aurora', 'Liquid Aurora', ['#022C22', '#0D9488', '#38BDF8'], [[0.24, 0.22, 0.68, 'rgba(45, 212, 191, 0.80)'], [0.78, 0.76, 0.68, 'rgba(56, 189, 248, 0.78)']], ['rgba(16, 185, 129, 0.76)', 'rgba(34, 211, 238, 0.72)', 'rgba(129, 140, 248, 0.60)']],
  ['art_fluid_rose_gold', 'Liquid Rose Gold', ['#4A044E', '#DB2777', '#FDE68A'], [[0.22, 0.28, 0.66, 'rgba(244, 114, 182, 0.80)'], [0.78, 0.72, 0.66, 'rgba(251, 191, 36, 0.72)']], ['rgba(244, 114, 182, 0.76)', 'rgba(253, 186, 116, 0.72)', 'rgba(192, 132, 252, 0.58)']],
  ['art_fluid_midnight', 'Liquid Midnight', ['#020617', '#1E3A8A', '#60A5FA'], [[0.24, 0.24, 0.68, 'rgba(59, 130, 246, 0.80)'], [0.76, 0.74, 0.68, 'rgba(147, 197, 253, 0.70)']], ['rgba(37, 99, 235, 0.78)', 'rgba(56, 189, 248, 0.70)', 'rgba(129, 140, 248, 0.62)']],
  ['art_fluid_mango', 'Liquid Mango', ['#7C2D12', '#EA580C', '#FACC15'], [[0.22, 0.24, 0.68, 'rgba(249, 115, 22, 0.82)'], [0.78, 0.76, 0.68, 'rgba(250, 204, 21, 0.78)']], ['rgba(251, 146, 60, 0.78)', 'rgba(253, 224, 71, 0.72)', 'rgba(244, 63, 94, 0.58)']],
  ['art_fluid_berry', 'Liquid Berry', ['#2E1065', '#9333EA', '#F43F5E'], [[0.22, 0.26, 0.68, 'rgba(168, 85, 247, 0.82)'], [0.78, 0.74, 0.68, 'rgba(244, 63, 94, 0.78)']], ['rgba(192, 132, 252, 0.76)', 'rgba(244, 63, 94, 0.74)', 'rgba(236, 72, 153, 0.62)']],
  ['art_fluid_arctic', 'Liquid Arctic', ['#0F172A', '#0284C7', '#E0F2FE'], [[0.24, 0.24, 0.68, 'rgba(125, 211, 252, 0.82)'], [0.78, 0.74, 0.68, 'rgba(224, 242, 254, 0.74)']], ['rgba(56, 189, 248, 0.74)', 'rgba(186, 230, 253, 0.72)', 'rgba(99, 102, 241, 0.55)']],
  ['art_fluid_obsidian', 'Liquid Obsidian', ['#09090B', '#27272A', '#D97706'], [[0.22, 0.26, 0.68, 'rgba(245, 158, 11, 0.74)'], [0.78, 0.72, 0.68, 'rgba(251, 191, 36, 0.65)']], ['rgba(245, 158, 11, 0.70)', 'rgba(217, 119, 6, 0.66)', 'rgba(82, 82, 91, 0.65)']],
  ['art_fluid_mint', 'Liquid Mint', ['#064E3B', '#10B981', '#A7F3D0'], [[0.22, 0.24, 0.68, 'rgba(52, 211, 153, 0.80)'], [0.78, 0.74, 0.68, 'rgba(110, 231, 183, 0.75)']], ['rgba(16, 185, 129, 0.76)', 'rgba(94, 234, 212, 0.72)', 'rgba(56, 189, 248, 0.56)']],
  ['art_fluid_crimson', 'Liquid Crimson', ['#18020A', '#BE123C', '#FB7185'], [[0.22, 0.26, 0.68, 'rgba(225, 29, 72, 0.82)'], [0.78, 0.72, 0.68, 'rgba(251, 113, 133, 0.76)']], ['rgba(225, 29, 72, 0.78)', 'rgba(244, 63, 94, 0.72)', 'rgba(168, 85, 247, 0.56)']],
  ['art_fluid_volcanic', 'Liquid Volcanic', ['#09090B', '#7F1D1D', '#F59E0B'], [[0.20, 0.28, 0.68, 'rgba(239, 68, 68, 0.82)'], [0.80, 0.72, 0.68, 'rgba(245, 158, 11, 0.76)']], ['rgba(220, 38, 38, 0.78)', 'rgba(249, 115, 22, 0.74)', 'rgba(251, 191, 36, 0.58)']],
  ['art_fluid_cyber_lime', 'Liquid Cyber Lime', ['#052E16', '#16A34A', '#D9F99D'], [[0.22, 0.24, 0.68, 'rgba(132, 204, 22, 0.84)'], [0.78, 0.74, 0.68, 'rgba(34, 211, 238, 0.72)']], ['rgba(163, 230, 53, 0.78)', 'rgba(16, 185, 129, 0.72)', 'rgba(6, 182, 212, 0.60)']],
  ['art_fluid_royal_indigo', 'Liquid Royal Indigo', ['#1E1B4B', '#4338CA', '#38BDF8'], [[0.24, 0.26, 0.68, 'rgba(99, 102, 241, 0.82)'], [0.76, 0.74, 0.68, 'rgba(56, 189, 248, 0.78)']], ['rgba(79, 70, 229, 0.78)', 'rgba(56, 189, 248, 0.74)', 'rgba(168, 85, 247, 0.62)']],
  ['art_fluid_peach_fuzz', 'Liquid Peach', ['#7C2D12', '#FB7185', '#FDE68A'], [[0.22, 0.24, 0.68, 'rgba(253, 186, 116, 0.84)'], [0.78, 0.74, 0.68, 'rgba(251, 113, 133, 0.78)']], ['rgba(251, 146, 60, 0.76)', 'rgba(244, 114, 182, 0.72)', 'rgba(254, 240, 138, 0.65)']],
  ['art_fluid_sapphire', 'Liquid Sapphire', ['#020617', '#1D4ED8', '#22D3EE'], [[0.22, 0.26, 0.68, 'rgba(37, 99, 235, 0.84)'], [0.78, 0.72, 0.68, 'rgba(34, 211, 238, 0.80)']], ['rgba(59, 130, 246, 0.78)', 'rgba(34, 211, 238, 0.75)', 'rgba(99, 102, 241, 0.62)']],
  ['art_fluid_magma_gold', 'Liquid Magma Gold', ['#18181B', '#B45309', '#FDE047'], [[0.22, 0.24, 0.68, 'rgba(245, 158, 11, 0.82)'], [0.78, 0.76, 0.68, 'rgba(253, 224, 71, 0.74)']], ['rgba(217, 119, 6, 0.78)', 'rgba(251, 191, 36, 0.74)', 'rgba(239, 68, 68, 0.56)']],
  ['art_fluid_northern_lights', 'Liquid Borealis', ['#020617', '#059669', '#A855F7'], [[0.22, 0.26, 0.68, 'rgba(52, 211, 153, 0.80)'], [0.78, 0.72, 0.68, 'rgba(168, 85, 247, 0.78)']], ['rgba(16, 185, 129, 0.76)', 'rgba(56, 189, 248, 0.70)', 'rgba(168, 85, 247, 0.64)']],
  ['art_fluid_velvet_plum', 'Liquid Velvet Plum', ['#1A061C', '#701A75', '#E879F9'], [[0.24, 0.24, 0.68, 'rgba(192, 38, 211, 0.80)'], [0.76, 0.74, 0.68, 'rgba(244, 114, 182, 0.76)']], ['rgba(162, 28, 175, 0.78)', 'rgba(232, 121, 249, 0.72)', 'rgba(124, 58, 237, 0.62)']],
  ['art_fluid_tropical_teal', 'Liquid Tropical', ['#042F2E', '#0F766E', '#FB923C'], [[0.22, 0.26, 0.68, 'rgba(20, 184, 166, 0.82)'], [0.78, 0.72, 0.68, 'rgba(251, 146, 60, 0.76)']], ['rgba(45, 212, 191, 0.78)', 'rgba(251, 146, 60, 0.70)', 'rgba(56, 189, 248, 0.60)']],
  ['art_fluid_electric_violet', 'Liquid Violet', ['#09021A', '#6D28D9', '#38BDF8'], [[0.22, 0.24, 0.68, 'rgba(139, 92, 246, 0.84)'], [0.78, 0.74, 0.68, 'rgba(56, 189, 248, 0.78)']], ['rgba(124, 58, 237, 0.78)', 'rgba(192, 132, 252, 0.72)', 'rgba(34, 211, 238, 0.62)']],
  ['art_fluid_coral_reef', 'Liquid Coral Reef', ['#083344', '#06B6D4', '#FB7185'], [[0.22, 0.26, 0.68, 'rgba(34, 211, 238, 0.80)'], [0.78, 0.72, 0.68, 'rgba(251, 113, 133, 0.82)']], ['rgba(6, 182, 212, 0.76)', 'rgba(244, 63, 94, 0.74)', 'rgba(253, 186, 116, 0.60)']],
  ['art_fluid_matcha_cream', 'Liquid Matcha', ['#14532D', '#4ADE80', '#FEF9C3'], [[0.22, 0.24, 0.68, 'rgba(74, 222, 128, 0.80)'], [0.78, 0.74, 0.68, 'rgba(254, 240, 138, 0.76)']], ['rgba(34, 197, 94, 0.74)', 'rgba(163, 230, 53, 0.70)', 'rgba(254, 249, 195, 0.60)']],
  ['art_fluid_ruby_flare', 'Liquid Ruby Flare', ['#2A0410', '#E11D48', '#FBBF24'], [[0.22, 0.26, 0.68, 'rgba(225, 29, 72, 0.84)'], [0.78, 0.72, 0.68, 'rgba(251, 191, 36, 0.76)']], ['rgba(244, 63, 94, 0.78)', 'rgba(251, 146, 60, 0.72)', 'rgba(253, 224, 71, 0.58)']],
  ['art_fluid_nebula_rose', 'Liquid Rose Mist', ['#3B0764', '#EC4899', '#A5F3FC'], [[0.22, 0.24, 0.68, 'rgba(236, 72, 153, 0.82)'], [0.78, 0.74, 0.68, 'rgba(103, 232, 249, 0.76)']], ['rgba(244, 114, 182, 0.78)', 'rgba(192, 132, 252, 0.72)', 'rgba(103, 232, 249, 0.60)']],
  ['art_fluid_glacier_mint', 'Liquid Glacier', ['#082F49', '#0EA5E9', '#A7F3D0'], [[0.22, 0.26, 0.68, 'rgba(56, 189, 248, 0.80)'], [0.78, 0.72, 0.68, 'rgba(110, 231, 183, 0.76)']], ['rgba(14, 165, 233, 0.76)', 'rgba(94, 234, 212, 0.72)', 'rgba(186, 230, 253, 0.62)']],
].map(buildLiquid);

// =========================================================================
// 2. 30 Classic Gradients
// =========================================================================
const CLASSIC_GRADIENTS = [
  ['aurora', 'Aurora', ['#10B981', '#06B6D4', '#3B82F6']],
  ['candy', 'Candy', ['#F43F5E', '#FB7185', '#FBBF24']],
  ['midnight', 'Midnight', ['#0F172A', '#1E293B', '#334155']],
  ['ocean', 'Ocean', ['#0284C7', '#0EA5E9', '#38BDF8']],
  ['electric', 'Electric', ['#6366F1', '#A855F7', '#EC4899']],
  ['mint', 'Mint Fresh', ['#34D399', '#059669', '#047857']],
  ['cosmic', 'Cosmic Dark', ['#18181B', '#27272A', '#3F3F46']],
  ['retroWarm', 'Retro Sunset', ['#EA580C', '#D97706', '#CA8A04']],
  ['deepBlue', 'Deep Marine', ['#1E3A8A', '#1D4ED8', '#3B82F6']],
  ['hyperPop', 'Hyper Pop', ['#EC4899', '#8B5CF6', '#3B82F6']],
  ['sunsetGlow', 'Sunset Glow', ['#FF512F', '#F09819', '#FDE047']],
  ['cyberPulse', 'Cyber Pulse', ['#06B6D4', '#3B82F6', '#9333EA']],
  ['emeraldWave', 'Emerald Wave', ['#022C22', '#059669', '#6EE7B7']],
  ['royalVelvet', 'Royal Velvet', ['#1E1B4B', '#4338CA', '#C084FC']],
  ['peachHorizon', 'Peach Horizon', ['#FB7185', '#FDBA74', '#FEF08A']],
  ['nordicIce', 'Nordic Ice', ['#0F172A', '#0284C7', '#BAE6FD']],
  ['amberFlame', 'Amber Flame', ['#450A0A', '#DC2626', '#F59E0B']],
  ['magentaRush', 'Magenta Rush', ['#701A75', '#DB2777', '#FB7185']],
  ['tealAbyss', 'Teal Abyss', ['#042F2E', '#0D9488', '#22D3EE']],
  ['slateTitanium', 'Slate Titanium', ['#09090B', '#27272A', '#71717A']],
  ['crimsonDusk', 'Crimson Dusk', ['#2A0813', '#BE123C', '#FB923C']],
  ['oceanicMint', 'Oceanic Mint', ['#0F766E', '#14B8A6', '#A7F3D0']],
  ['solarFlare', 'Solar Flare', ['#7C2D12', '#F97316', '#FEF08A']],
  ['lavenderMist', 'Lavender Mist', ['#EDE9FE', '#C4B5FD', '#7C3AED']],
  ['obsidianGold', 'Obsidian Gold', ['#09090B', '#27272A', '#F59E0B']],
  ['tropicalPunch', 'Tropical Punch', ['#06B6D4', '#10B981', '#FACC15']],
  ['arcticAurora', 'Arctic Aurora', ['#042F2E', '#38BDF8', '#818CF8']],
  ['velvetRose', 'Velvet Rose', ['#4C0519', '#DB2777', '#F9A8D4']],
  ['deepForest', 'Deep Forest', ['#052E16', '#15803D', '#86EFAC']],
  ['cobaltSky', 'Cobalt Sky', ['#172554', '#2563EB', '#93C5FD']],
].map(buildGradient);

// =========================================================================
// 3. 30 Holographic Backgrounds (Iridescent Prism & Foil Sheen)
// =========================================================================
const HOLOGRAPHIC_PRESETS = [
  ['holo_iridescent', 'Holo Iridescent', ['#0F172A', '#311042', '#082F49'], ['rgba(236, 72, 153, 0.72)', 'rgba(34, 211, 238, 0.72)', 'rgba(168, 85, 247, 0.68)'], true],
  ['holo_pearl', 'Holo Pearl', ['#F8FAFC', '#EDE9FE', '#E0F2FE'], ['rgba(244, 114, 182, 0.62)', 'rgba(56, 189, 248, 0.62)', 'rgba(167, 243, 208, 0.58)'], true],
  ['holo_chrome', 'Holo Chrome', ['#18181B', '#3F3F46', '#09090B'], ['rgba(224, 242, 254, 0.58)', 'rgba(244, 114, 182, 0.55)', 'rgba(192, 132, 252, 0.52)']],
  ['holo_cyber_foil', 'Cyber Foil', ['#020617', '#1E1B4B', '#083344'], ['rgba(34, 211, 238, 0.78)', 'rgba(232, 121, 249, 0.72)', 'rgba(59, 130, 246, 0.66)']],
  ['holo_aurora_silk', 'Aurora Foil', ['#042F2E', '#0F172A', '#1E1B4B'], ['rgba(52, 211, 153, 0.74)', 'rgba(56, 189, 248, 0.72)', 'rgba(192, 132, 252, 0.64)']],
  ['holo_sunset_prism', 'Sunset Prism', ['#4C0519', '#7C2D12', '#1E1B4B'], ['rgba(251, 113, 133, 0.76)', 'rgba(251, 191, 36, 0.70)', 'rgba(168, 85, 247, 0.64)']],
  ['holo_opal_frost', 'Opal Frost', ['#F0FDFA', '#FDF2F8', '#EFF6FF'], ['rgba(94, 234, 212, 0.66)', 'rgba(249, 168, 212, 0.64)', 'rgba(147, 197, 253, 0.62)']],
  ['holo_neon_mint', 'Holo Mint', ['#022C22', '#065F46', '#082F49'], ['rgba(110, 231, 183, 0.76)', 'rgba(34, 211, 238, 0.72)', 'rgba(163, 230, 53, 0.60)']],
  ['holo_magenta_wave', 'Magenta Foil', ['#2E1065', '#831843', '#1E1B4B'], ['rgba(244, 63, 94, 0.78)', 'rgba(232, 121, 249, 0.74)', 'rgba(56, 189, 248, 0.58)']],
  ['holo_gold_prism', 'Gold Prism', ['#18181B', '#451A03', '#27272A'], ['rgba(251, 191, 36, 0.72)', 'rgba(244, 114, 182, 0.58)', 'rgba(254, 240, 138, 0.60)']],
  ['holo_unicorn', 'Unicorn Sheen', ['#FAF5FF', '#FCE7F3', '#ECFEFF'], ['rgba(192, 132, 252, 0.66)', 'rgba(244, 114, 182, 0.64)', 'rgba(34, 211, 238, 0.62)']],
  ['holo_sapphire_glass', 'Sapphire Foil', ['#020617', '#1E3A8A', '#0F172A'], ['rgba(59, 130, 246, 0.78)', 'rgba(103, 232, 249, 0.72)', 'rgba(167, 139, 250, 0.64)']],
  ['holo_peach_chrome', 'Peach Chrome', ['#FFF7ED', '#FFE4E6', '#F3E8FF'], ['rgba(253, 186, 116, 0.72)', 'rgba(251, 113, 133, 0.66)', 'rgba(216, 180, 254, 0.60)']],
  ['holo_plasma', 'Plasma Foil', ['#140524', '#3B0764', '#0F172A'], ['rgba(236, 72, 153, 0.80)', 'rgba(251, 146, 60, 0.68)', 'rgba(124, 58, 237, 0.72)']],
  ['holo_titanium', 'Titanium Prism', ['#09090B', '#18181B', '#1E293B'], ['rgba(148, 163, 184, 0.62)', 'rgba(56, 189, 248, 0.60)', 'rgba(244, 114, 182, 0.50)']],
  ['holo_electric_lime', 'Electric Lime Foil', ['#052E16', '#042F2E', '#09090B'], ['rgba(163, 230, 53, 0.76)', 'rgba(45, 212, 191, 0.72)', 'rgba(56, 189, 248, 0.58)']],
  ['holo_cotton_silk', 'Cotton Foil', ['#EFF6FF', '#FDF2F8', '#FEFCE8'], ['rgba(96, 165, 250, 0.64)', 'rgba(244, 114, 182, 0.64)', 'rgba(253, 224, 71, 0.58)']],
  ['holo_ruby_chrome', 'Ruby Chrome', ['#1F040E', '#4C0519', '#09090B'], ['rgba(225, 29, 72, 0.78)', 'rgba(251, 113, 133, 0.68)', 'rgba(192, 132, 252, 0.58)']],
  ['holo_emerald_prism', 'Emerald Prism', ['#022C22', '#064E3B', '#0F172A'], ['rgba(16, 185, 129, 0.78)', 'rgba(94, 234, 212, 0.70)', 'rgba(250, 204, 21, 0.50)']],
  ['holo_violet_mist', 'Violet Foil', ['#1E1B4B', '#312E81', '#4C1D95'], ['rgba(139, 92, 246, 0.78)', 'rgba(232, 121, 249, 0.70)', 'rgba(103, 232, 249, 0.62)']],
  ['holo_copper_sheen', 'Copper Foil', ['#271206', '#431407', '#18181B'], ['rgba(251, 146, 60, 0.74)', 'rgba(244, 114, 182, 0.60)', 'rgba(253, 224, 71, 0.56)']],
  ['holo_ice_diamond', 'Ice Diamond', ['#F8FAFC', '#E0F2FE', '#F1F5F9'], ['rgba(125, 211, 252, 0.70)', 'rgba(196, 181, 253, 0.62)', 'rgba(255, 255, 255, 0.85)']],
  ['holo_aqua_coral', 'Aqua Coral Foil', ['#083344', '#164E63', '#4C0519'], ['rgba(34, 211, 238, 0.76)', 'rgba(251, 113, 133, 0.72)', 'rgba(253, 186, 116, 0.60)']],
  ['holo_midnight_opal', 'Midnight Opal', ['#020617', '#0F172A', '#1E1B4B'], ['rgba(99, 102, 241, 0.72)', 'rgba(45, 212, 191, 0.68)', 'rgba(244, 114, 182, 0.64)']],
  ['holo_matcha_pearl', 'Matcha Pearl', ['#F0FDF4', '#ECFDF5', '#FEFCE8'], ['rgba(134, 239, 172, 0.72)', 'rgba(94, 234, 212, 0.66)', 'rgba(254, 240, 138, 0.64)']],
  ['holo_cobalt_laser', 'Cobalt Laser', ['#090D28', '#172554', '#3B0764'], ['rgba(59, 130, 246, 0.80)', 'rgba(236, 72, 153, 0.72)', 'rgba(34, 211, 238, 0.70)']],
  ['holo_amber_prism', 'Amber Prism', ['#451A03', '#78350F', '#18181B'], ['rgba(245, 158, 11, 0.78)', 'rgba(251, 191, 36, 0.70)', 'rgba(244, 63, 94, 0.56)']],
  ['holo_rose_quartz', 'Rose Quartz Foil', ['#FFF1F2', '#FCE7F3', '#FAF5FF'], ['rgba(251, 113, 133, 0.64)', 'rgba(244, 114, 182, 0.62)', 'rgba(192, 132, 252, 0.56)']],
  ['holo_toxic_neon', 'Toxic Prism', ['#09090B', '#052E16', '#3B0764'], ['rgba(132, 204, 22, 0.76)', 'rgba(217, 70, 239, 0.70)', 'rgba(34, 211, 238, 0.64)']],
  ['holo_velvet_rainbow', 'Velvet Prism', ['#0F172A', '#311042', '#134E4A'], ['rgba(244, 63, 94, 0.70)', 'rgba(168, 85, 247, 0.70)', 'rgba(45, 212, 191, 0.70)']],
].map(buildHolo);

// =========================================================================
// 4. 30 Cyber Grid Backgrounds (Blueprint & Synthwave Neon Grids)
// =========================================================================
const CYBER_GRID_PRESETS = [
  ['grid_quantum_blue', 'Quantum Grid', ['#030712', '#0F172A'], 'rgba(59, 130, 246, 0.62)', 'rgba(168, 85, 247, 0.58)', 'rgba(148, 163, 184, 0.16)', true],
  ['grid_synthwave', 'Synthwave Grid', ['#140524', '#2E1065'], 'rgba(244, 63, 94, 0.68)', 'rgba(6, 182, 212, 0.62)', 'rgba(236, 72, 153, 0.20)', true],
  ['grid_matrix', 'Matrix Terminal', ['#020617', '#022C22'], 'rgba(16, 185, 129, 0.68)', 'rgba(132, 204, 22, 0.52)', 'rgba(52, 211, 153, 0.18)'],
  ['grid_blueprint', 'CAD Blueprint', ['#0C4A6E', '#1E3A8A'], 'rgba(56, 189, 248, 0.58)', 'rgba(125, 211, 252, 0.45)', 'rgba(224, 242, 254, 0.20)'],
  ['grid_crimson', 'Crimson Radar', ['#09090B', '#2A0410'], 'rgba(225, 29, 72, 0.68)', 'rgba(249, 115, 22, 0.55)', 'rgba(251, 113, 133, 0.18)'],
  ['grid_gold_noir', 'Obsidian Gold Grid', ['#09090B', '#18181B'], 'rgba(251, 191, 36, 0.58)', 'rgba(217, 119, 6, 0.48)', 'rgba(251, 191, 36, 0.15)'],
  ['grid_frost_paper', 'Drafting Paper', ['#F8FAFC', '#E2E8F0'], 'rgba(56, 189, 248, 0.45)', 'rgba(192, 132, 252, 0.35)', 'rgba(15, 23, 42, 0.08)'],
  ['grid_acid_volt', 'Acid Volt Grid', ['#050505', '#09090B'], 'rgba(163, 230, 53, 0.62)', 'rgba(34, 211, 238, 0.58)', 'rgba(163, 230, 53, 0.16)'],
  ['grid_ultraviolet', 'Ultraviolet Matrix', ['#09021A', '#1E0836'], 'rgba(147, 51, 234, 0.68)', 'rgba(232, 121, 249, 0.58)', 'rgba(192, 132, 252, 0.18)'],
  ['grid_ocean_sonar', 'Ocean Sonar', ['#020617', '#083344'], 'rgba(6, 182, 212, 0.68)', 'rgba(45, 212, 191, 0.56)', 'rgba(103, 232, 249, 0.18)'],
  ['grid_solar_amber', 'Solar Telemetry', ['#140604', '#290E05'], 'rgba(249, 115, 22, 0.68)', 'rgba(250, 204, 21, 0.52)', 'rgba(251, 146, 60, 0.17)'],
  ['grid_cyber_pink', 'Cyber Pink Grid', ['#09090B', '#1F071A'], 'rgba(236, 72, 153, 0.68)', 'rgba(59, 130, 246, 0.58)', 'rgba(244, 114, 182, 0.18)'],
  ['grid_mint_light', 'Mint Graph', ['#F0FDF4', '#DCFCE7'], 'rgba(52, 211, 153, 0.52)', 'rgba(94, 234, 212, 0.45)', 'rgba(6, 95, 70, 0.09)'],
  ['grid_peach_sheet', 'Peach Sheet', ['#FFF7ED', '#FFEDD5'], 'rgba(253, 186, 116, 0.60)', 'rgba(251, 113, 133, 0.45)', 'rgba(154, 52, 18, 0.08)'],
  ['grid_cobalt_wire', 'Cobalt Wireframe', ['#020617', '#172554'], 'rgba(37, 99, 235, 0.68)', 'rgba(34, 211, 238, 0.56)', 'rgba(96, 165, 250, 0.18)'],
  ['grid_emerald_hud', 'Emerald HUD', ['#022C22', '#064E3B'], 'rgba(52, 211, 153, 0.64)', 'rgba(56, 189, 248, 0.52)', 'rgba(167, 243, 208, 0.16)'],
  ['grid_magenta_pulse', 'Magenta Pulse', ['#1A061C', '#4A044E'], 'rgba(217, 70, 239, 0.66)', 'rgba(244, 63, 94, 0.58)', 'rgba(245, 208, 254, 0.16)'],
  ['grid_slate_pro', 'Slate Architect', ['#0F172A', '#1E293B'], 'rgba(148, 163, 184, 0.35)', 'rgba(56, 189, 248, 0.45)', 'rgba(226, 232, 240, 0.12)'],
  ['grid_lavender_ui', 'Lavender UI Grid', ['#FAF5FF', '#F3E8FF'], 'rgba(192, 132, 252, 0.50)', 'rgba(244, 114, 182, 0.40)', 'rgba(107, 33, 168, 0.08)'],
  ['grid_lava_core', 'Lava Core Grid', ['#18181B', '#450A0A'], 'rgba(239, 68, 68, 0.68)', 'rgba(245, 158, 11, 0.56)', 'rgba(252, 165, 165, 0.15)'],
  ['grid_arctic_ice', 'Arctic Blueprint', ['#082F49', '#0C4A6E'], 'rgba(125, 211, 252, 0.62)', 'rgba(167, 243, 208, 0.50)', 'rgba(186, 230, 253, 0.18)'],
  ['grid_indigo_dev', 'Indigo Dev Grid', ['#090D28', '#1E1B4B'], 'rgba(99, 102, 241, 0.68)', 'rgba(168, 85, 247, 0.58)', 'rgba(165, 180, 252, 0.16)'],
  ['grid_neon_teal', 'Neon Teal Grid', ['#042F2E', '#115E59'], 'rgba(20, 184, 166, 0.68)', 'rgba(163, 230, 53, 0.48)', 'rgba(94, 234, 212, 0.18)'],
  ['grid_rose_noir', 'Rose Noir Grid', ['#09090B', '#260824'], 'rgba(244, 114, 182, 0.64)', 'rgba(168, 85, 247, 0.54)', 'rgba(251, 207, 232, 0.15)'],
  ['grid_yellow_brutal', 'Brutalist Grid', ['#FEF9C3', '#FEF08A'], 'rgba(250, 204, 21, 0.65)', 'rgba(251, 146, 60, 0.45)', 'rgba(9, 9, 11, 0.10)'],
  ['grid_deep_violet', 'Deep Violet Grid', ['#0B021D', '#2E1065'], 'rgba(124, 58, 237, 0.68)', 'rgba(34, 211, 238, 0.55)', 'rgba(196, 181, 253, 0.16)'],
  ['grid_coral_cad', 'Coral CAD', ['#1F070D', '#4C0519'], 'rgba(251, 113, 133, 0.66)', 'rgba(253, 186, 116, 0.52)', 'rgba(254, 205, 211, 0.16)'],
  ['grid_sky_canvas', 'Sky Canvas Grid', ['#F0F9FF', '#E0F2FE'], 'rgba(56, 189, 248, 0.52)', 'rgba(99, 102, 241, 0.36)', 'rgba(3, 105, 161, 0.09)'],
  ['grid_carbon_fiber', 'Carbon Matrix', ['#09090B', '#18181B'], 'rgba(255, 255, 255, 0.18)', 'rgba(6, 182, 212, 0.42)', 'rgba(255, 255, 255, 0.09)'],
  ['grid_aurora_net', 'Aurora Net', ['#020617', '#064E3B'], 'rgba(16, 185, 129, 0.62)', 'rgba(168, 85, 247, 0.56)', 'rgba(110, 231, 183, 0.16)'],
].map(buildCyberGrid);

// =========================================================================
// 5. 30 Glass Prisms Backgrounds (Geometric Faceted Crystal Shards)
// =========================================================================
const GLASS_PRISMS_PRESETS = [
  ['prism_crystal_blue', 'Crystal Blue', ['#020617', '#1E3A8A', '#0284C7'], ['rgba(56, 189, 248, 0.72)', 'rgba(99, 102, 241, 0.68)', 'rgba(224, 242, 254, 0.24)'], true],
  ['prism_neon_shard', 'Neon Shard', ['#09090B', '#311042', '#1E1B4B'], ['rgba(236, 72, 153, 0.74)', 'rgba(34, 211, 238, 0.72)', 'rgba(255, 255, 255, 0.20)'], true],
  ['prism_amber_glass', 'Amber Glass', ['#18181B', '#78350F', '#B45309'], ['rgba(245, 158, 11, 0.72)', 'rgba(251, 191, 36, 0.64)', 'rgba(254, 243, 199, 0.22)']],
  ['prism_emerald_cut', 'Emerald Cut', ['#022C22', '#065F46', '#047857'], ['rgba(16, 185, 129, 0.74)', 'rgba(110, 231, 183, 0.62)', 'rgba(209, 250, 229, 0.22)']],
  ['prism_ruby_facet', 'Ruby Facet', ['#1F040E', '#881337', '#BE123C'], ['rgba(225, 29, 72, 0.76)', 'rgba(251, 113, 133, 0.66)', 'rgba(255, 228, 230, 0.20)']],
  ['prism_frost_white', 'Frost Crystal', ['#F8FAFC', '#E2E8F0', '#CBD5E1'], ['rgba(148, 163, 184, 0.42)', 'rgba(56, 189, 248, 0.42)', 'rgba(255, 255, 255, 0.72)']],
  ['prism_violet_gem', 'Violet Gem', ['#0B021D', '#4C1D95', '#6D28D9'], ['rgba(139, 92, 246, 0.76)', 'rgba(232, 121, 249, 0.66)', 'rgba(245, 208, 254, 0.22)']],
  ['prism_sunset_shard', 'Sunset Shard', ['#4C0519', '#9A3412', '#EA580C'], ['rgba(244, 63, 94, 0.74)', 'rgba(251, 146, 60, 0.72)', 'rgba(254, 240, 138, 0.24)']],
  ['prism_obsidian_ice', 'Obsidian Ice', ['#09090B', '#18181B', '#0F172A'], ['rgba(148, 163, 184, 0.48)', 'rgba(34, 211, 238, 0.56)', 'rgba(255, 255, 255, 0.18)']],
  ['prism_peach_quartz', 'Peach Quartz', ['#FFF7ED', '#FFEDD5', '#FFE4E6'], ['rgba(253, 186, 116, 0.62)', 'rgba(251, 113, 133, 0.52)', 'rgba(255, 255, 255, 0.68)']],
  ['prism_teal_diamond', 'Teal Diamond', ['#042F2E', '#0F766E', '#0D9488'], ['rgba(45, 212, 191, 0.74)', 'rgba(56, 189, 248, 0.66)', 'rgba(204, 251, 241, 0.22)']],
  ['prism_magenta_lux', 'Magenta Lux', ['#2E1065', '#701A75', '#9D174D'], ['rgba(217, 70, 239, 0.74)', 'rgba(244, 114, 182, 0.68)', 'rgba(252, 231, 243, 0.20)']],
  ['prism_cyber_lime', 'Cyber Lime', ['#052E16', '#14532D', '#166534'], ['rgba(132, 204, 22, 0.74)', 'rgba(52, 211, 153, 0.64)', 'rgba(236, 252, 203, 0.22)']],
  ['prism_cobalt_steel', 'Cobalt Steel', ['#0F172A', '#1E293B', '#1E3A8A'], ['rgba(59, 130, 246, 0.72)', 'rgba(148, 163, 184, 0.52)', 'rgba(219, 234, 254, 0.22)']],
  ['prism_lavender_ice', 'Lavender Glass', ['#FAF5FF', '#F3E8FF', '#E0E7FF'], ['rgba(192, 132, 252, 0.58)', 'rgba(129, 140, 248, 0.52)', 'rgba(255, 255, 255, 0.70)']],
  ['prism_crimson_gold', 'Crimson Gold', ['#2A0410', '#7F1D1D', '#92400E'], ['rgba(225, 29, 72, 0.74)', 'rgba(251, 191, 36, 0.66)', 'rgba(254, 243, 199, 0.20)']],
  ['prism_aqua_mint', 'Aqua Mint', ['#ECFEFF', '#CFFAFE', '#D1FAE5'], ['rgba(34, 211, 238, 0.56)', 'rgba(52, 211, 153, 0.54)', 'rgba(255, 255, 255, 0.72)']],
  ['prism_indigo_flare', 'Indigo Flare', ['#020617', '#1E1B4B', '#312E81'], ['rgba(99, 102, 241, 0.76)', 'rgba(56, 189, 248, 0.68)', 'rgba(224, 231, 255, 0.20)']],
  ['prism_solar_bronze', 'Solar Bronze', ['#1C1917', '#44403C', '#78350F'], ['rgba(217, 119, 6, 0.70)', 'rgba(251, 146, 60, 0.62)', 'rgba(254, 243, 199, 0.20)']],
  ['prism_aurora_glass', 'Aurora Glass', ['#020617', '#042F2E', '#1E1B4B'], ['rgba(52, 211, 153, 0.72)', 'rgba(168, 85, 247, 0.68)', 'rgba(204, 251, 241, 0.20)']],
  ['prism_coral_blush', 'Coral Blush', ['#FFF1F2', '#FFE4E6', '#FEF3C7'], ['rgba(251, 113, 133, 0.58)', 'rgba(253, 186, 116, 0.54)', 'rgba(255, 255, 255, 0.72)']],
  ['prism_sapphire_deep', 'Deep Sapphire', ['#020817', '#08203E', '#1D4ED8'], ['rgba(37, 99, 235, 0.76)', 'rgba(34, 211, 238, 0.68)', 'rgba(191, 219, 254, 0.22)']],
  ['prism_plum_velvet', 'Plum Velvet', ['#1A061C', '#4A044E', '#701A75'], ['rgba(192, 38, 211, 0.74)', 'rgba(244, 114, 182, 0.64)', 'rgba(250, 232, 255, 0.20)']],
  ['prism_arctic_glacier', 'Arctic Glacier', ['#0C4A6E', '#0369A1', '#0284C7'], ['rgba(125, 211, 252, 0.74)', 'rgba(186, 230, 253, 0.62)', 'rgba(240, 249, 255, 0.26)']],
  ['prism_toxic_emerald', 'Toxic Emerald', ['#09090B', '#064E3B', '#059669'], ['rgba(16, 185, 129, 0.76)', 'rgba(163, 230, 53, 0.64)', 'rgba(236, 253, 245, 0.20)']],
  ['prism_rose_gold_cut', 'Rose Gold Cut', ['#4C0519', '#9D174D', '#B45309'], ['rgba(244, 114, 182, 0.72)', 'rgba(251, 191, 36, 0.66)', 'rgba(255, 241, 242, 0.22)']],
  ['prism_slate_mono', 'Slate Mono', ['#09090B', '#27272A', '#3F3F46'], ['rgba(161, 161, 170, 0.50)', 'rgba(113, 113, 122, 0.45)', 'rgba(255, 255, 255, 0.20)']],
  ['prism_sky_cloud', 'Sky Cloud', ['#EFF6FF', '#DBEAFE', '#E0F2FE'], ['rgba(96, 165, 250, 0.58)', 'rgba(56, 189, 248, 0.54)', 'rgba(255, 255, 255, 0.74)']],
  ['prism_electric_berry', 'Electric Berry', ['#1E1B4B', '#6D28D9', '#BE123C'], ['rgba(168, 85, 247, 0.74)', 'rgba(244, 63, 94, 0.70)', 'rgba(252, 231, 243, 0.20)']],
  ['prism_golden_hour', 'Golden Hour', ['#451A03', '#B45309', '#D97706'], ['rgba(251, 191, 36, 0.76)', 'rgba(251, 146, 60, 0.68)', 'rgba(254, 249, 195, 0.24)']],
].map(buildPrisms);

// =========================================================================
// 6. 30 Retro Halftone Backgrounds (Pop-Art Dot Matrix & Aura)
// =========================================================================
const RETRO_HALFTONE_PRESETS = [
  ['halftone_brutal_yellow', 'Brutal Pop', ['#FEF08A', '#FDE047'], 'rgba(251, 146, 60, 0.55)', 'rgba(244, 63, 94, 0.40)', 'rgba(9, 9, 11, 0.14)', true],
  ['halftone_cyber_comic', 'Cyber Comic', ['#09090B', '#1E1B4B'], 'rgba(236, 72, 153, 0.72)', 'rgba(34, 211, 238, 0.68)', 'rgba(255, 255, 255, 0.16)', true],
  ['halftone_coral_pop', 'Coral Pop', ['#FFF1F2', '#FFE4E6'], 'rgba(244, 63, 94, 0.52)', 'rgba(251, 191, 36, 0.48)', 'rgba(136, 19, 55, 0.12)'],
  ['halftone_mint_soda', 'Mint Soda', ['#ECFDF5', '#D1FAE5'], 'rgba(16, 185, 129, 0.52)', 'rgba(56, 189, 248, 0.48)', 'rgba(6, 78, 59, 0.12)'],
  ['halftone_synth_sunset', 'Synth Sunset', ['#140524', '#3B0764'], 'rgba(249, 115, 22, 0.72)', 'rgba(236, 72, 153, 0.68)', 'rgba(253, 224, 71, 0.16)'],
  ['halftone_ocean_ink', 'Ocean Ink', ['#020617', '#0C4A6E'], 'rgba(14, 165, 233, 0.72)', 'rgba(45, 212, 191, 0.62)', 'rgba(186, 230, 253, 0.16)'],
  ['halftone_lavender_zine', 'Lavender Zine', ['#FAF5FF', '#EDE9FE'], 'rgba(168, 85, 247, 0.50)', 'rgba(244, 114, 182, 0.48)', 'rgba(88, 28, 135, 0.12)'],
  ['halftone_acid_arcade', 'Acid Arcade', ['#050505', '#052E16'], 'rgba(163, 230, 53, 0.72)', 'rgba(16, 185, 129, 0.60)', 'rgba(217, 249, 157, 0.16)'],
  ['halftone_crimson_manga', 'Crimson Manga', ['#09090B', '#2A0410'], 'rgba(225, 29, 72, 0.72)', 'rgba(244, 63, 94, 0.58)', 'rgba(255, 255, 255, 0.14)'],
  ['halftone_peach_retro', 'Peach Retro', ['#FFF7ED', '#FFEDD5'], 'rgba(251, 146, 60, 0.58)', 'rgba(244, 114, 182, 0.45)', 'rgba(124, 45, 18, 0.12)'],
  ['halftone_cobalt_zine', 'Cobalt Zine', ['#EFF6FF', '#DBEAFE'], 'rgba(37, 99, 235, 0.52)', 'rgba(6, 182, 212, 0.48)', 'rgba(30, 58, 138, 0.12)'],
  ['halftone_obsidian_gold', 'Noir Gold Dots', ['#09090B', '#18181B'], 'rgba(245, 158, 11, 0.64)', 'rgba(251, 191, 36, 0.52)', 'rgba(253, 230, 138, 0.15)'],
  ['halftone_violet_arcade', 'Violet Arcade', ['#0B021D', '#2E1065'], 'rgba(139, 92, 246, 0.74)', 'rgba(217, 70, 239, 0.64)', 'rgba(233, 213, 255, 0.16)'],
  ['halftone_sky_pop', 'Sky Pop', ['#F0F9FF', '#E0F2FE'], 'rgba(56, 189, 248, 0.56)', 'rgba(129, 140, 248, 0.44)', 'rgba(12, 74, 110, 0.12)'],
  ['halftone_ember_press', 'Ember Press', ['#1C1917', '#450A0A'], 'rgba(239, 68, 68, 0.72)', 'rgba(245, 158, 11, 0.62)', 'rgba(254, 215, 170, 0.15)'],
  ['halftone_teal_print', 'Teal Print', ['#042F2E', '#134E4A'], 'rgba(20, 184, 166, 0.72)', 'rgba(56, 189, 248, 0.60)', 'rgba(204, 251, 241, 0.16)'],
  ['halftone_matcha_zine', 'Matcha Zine', ['#F0FDF4', '#DCFCE7'], 'rgba(74, 222, 128, 0.54)', 'rgba(250, 204, 21, 0.46)', 'rgba(20, 83, 45, 0.12)'],
  ['halftone_magenta_ink', 'Magenta Ink', ['#1A061C', '#701A75'], 'rgba(236, 72, 153, 0.72)', 'rgba(168, 85, 247, 0.64)', 'rgba(252, 231, 243, 0.16)'],
  ['halftone_mono_news', 'Mono Newsprint', ['#F8FAFC', '#E2E8F0'], 'rgba(148, 163, 184, 0.45)', 'rgba(203, 213, 225, 0.45)', 'rgba(15, 23, 42, 0.14)'],
  ['halftone_dark_mono', 'Dark Halftone', ['#09090B', '#27272A'], 'rgba(113, 113, 122, 0.45)', 'rgba(82, 82, 91, 0.45)', 'rgba(255, 255, 255, 0.14)'],
  ['halftone_indigo_pop', 'Indigo Pop', ['#020617', '#1E1B4B'], 'rgba(79, 70, 229, 0.74)', 'rgba(236, 72, 153, 0.60)', 'rgba(199, 210, 254, 0.16)'],
  ['halftone_mango_juice', 'Mango Juice', ['#FFFBEB', '#FEF3C7'], 'rgba(245, 158, 11, 0.56)', 'rgba(249, 115, 22, 0.48)', 'rgba(120, 53, 15, 0.12)'],
  ['halftone_berry_blast', 'Berry Blast', ['#2E1065', '#831843'], 'rgba(192, 132, 252, 0.70)', 'rgba(244, 63, 94, 0.68)', 'rgba(253, 242, 248, 0.15)'],
  ['halftone_arctic_dots', 'Arctic Dots', ['#082F49', '#0369A1'], 'rgba(125, 211, 252, 0.70)', 'rgba(167, 243, 208, 0.56)', 'rgba(240, 249, 255, 0.16)'],
  ['halftone_rose_cream', 'Rose Cream', ['#FDF2F8', '#FCE7F3'], 'rgba(244, 114, 182, 0.56)', 'rgba(192, 132, 252, 0.44)', 'rgba(131, 24, 67, 0.12)'],
  ['halftone_emerald_noir', 'Emerald Noir', ['#020617', '#064E3B'], 'rgba(16, 185, 129, 0.72)', 'rgba(34, 211, 238, 0.56)', 'rgba(167, 243, 208, 0.15)'],
  ['halftone_sunset_zine', 'Sunset Zine', ['#4C0519', '#9A3412'], 'rgba(244, 63, 94, 0.72)', 'rgba(251, 191, 36, 0.66)', 'rgba(254, 243, 199, 0.15)'],
  ['halftone_lime_cream', 'Lime Cream', ['#F7FEE7', '#ECFCCB'], 'rgba(132, 204, 22, 0.54)', 'rgba(45, 212, 191, 0.44)', 'rgba(54, 83, 20, 0.12)'],
  ['halftone_sapphire_ink', 'Sapphire Ink', ['#020817', '#1D4ED8'], 'rgba(59, 130, 246, 0.74)', 'rgba(34, 211, 238, 0.64)', 'rgba(219, 234, 254, 0.16)'],
  ['halftone_candy_floss', 'Candy Floss', ['#EFF6FF', '#FDF2F8'], 'rgba(96, 165, 250, 0.56)', 'rgba(244, 114, 182, 0.56)', 'rgba(88, 28, 135, 0.11)'],
].map(buildHalftone);

export const AURA_BACKGROUND_PRESETS = [
  ...LIQUID_PRESETS,
  ...CLASSIC_GRADIENTS,
  ...HOLOGRAPHIC_PRESETS,
  ...CYBER_GRID_PRESETS,
  ...GLASS_PRISMS_PRESETS,
  ...RETRO_HALFTONE_PRESETS,
];

export const FRONT_ART_PRESETS = AURA_BACKGROUND_PRESETS.filter((p) => p.featuredFront);

export const AURA_PRESETS_MAP = Object.fromEntries(
  AURA_BACKGROUND_PRESETS.map((preset) => [preset.id, preset])
);

/**
 * Generates CSS background styling for crisp UI swatches matching the canvas render.
 */
export function getAuraCssStyle(preset) {
  if (!preset) return {};
  if (preset.pattern === 'fluid' && preset.fluidColors?.length >= 2) {
    const [f1, f2, f3 = f1] = preset.fluidColors;
    return {
      backgroundColor: preset.baseGradient[0],
      backgroundImage: [
        `radial-gradient(ellipse at 25% 30%, ${f2} 0%, transparent 58%)`,
        `radial-gradient(ellipse at 72% 66%, ${f1} 0%, transparent 56%)`,
        `radial-gradient(ellipse at 48% 52%, ${f3} 0%, transparent 62%)`,
        `linear-gradient(135deg, ${preset.baseGradient.join(', ')})`,
      ].join(', '),
    };
  }
  if (preset.pattern === 'holo' && preset.holoColors?.length >= 3) {
    const [h1, h2, h3] = preset.holoColors;
    return {
      backgroundColor: preset.baseGradient[0],
      backgroundImage: [
        `linear-gradient(125deg, transparent 15%, rgba(255,255,255,0.22) 32%, transparent 48%, rgba(255,255,255,0.18) 65%, transparent 82%)`,
        `radial-gradient(circle at 20% 25%, ${h1} 0%, transparent 62%)`,
        `radial-gradient(circle at 80% 75%, ${h2} 0%, transparent 62%)`,
        `radial-gradient(circle at 50% 45%, ${h3} 0%, transparent 58%)`,
        `linear-gradient(135deg, ${preset.baseGradient.join(', ')})`,
      ].join(', '),
    };
  }
  if (preset.pattern === 'cybergrid') {
    const gc = preset.patternColor || 'rgba(255, 255, 255, 0.14)';
    const radialLayers = preset.orbs.map((orb) => {
      const px = Math.round(orb.x * 100);
      const py = Math.round(orb.y * 100);
      const pr = Math.round(orb.r * 92);
      return `radial-gradient(circle at ${px}% ${py}%, ${orb.color} 0%, transparent ${pr}%)`;
    });
    return {
      backgroundColor: preset.baseGradient[0],
      backgroundImage: [
        `linear-gradient(${gc} 1px, transparent 1px)`,
        `linear-gradient(90deg, ${gc} 1px, transparent 1px)`,
        ...radialLayers,
        `linear-gradient(135deg, ${preset.baseGradient.join(', ')})`,
      ].join(', '),
      backgroundSize: '18px 18px, 18px 18px, 100% 100%, 100% 100%, 100% 100%',
    };
  }
  if (preset.pattern === 'prisms' && preset.prismColors?.length >= 3) {
    const [p1, p2, p3] = preset.prismColors;
    return {
      backgroundColor: preset.baseGradient[0],
      backgroundImage: [
        `linear-gradient(115deg, transparent 22%, ${p3} 22.5%, transparent 46%)`,
        `linear-gradient(245deg, transparent 35%, ${p3} 35.5%, transparent 60%)`,
        `radial-gradient(circle at 22% 24%, ${p1} 0%, transparent 62%)`,
        `radial-gradient(circle at 78% 76%, ${p2} 0%, transparent 62%)`,
        `linear-gradient(135deg, ${preset.baseGradient.join(', ')})`,
      ].join(', '),
    };
  }
  if (preset.pattern === 'halftone') {
    const dc = preset.patternColor || 'rgba(0, 0, 0, 0.14)';
    const radialLayers = preset.orbs.map((orb) => {
      const px = Math.round(orb.x * 100);
      const py = Math.round(orb.y * 100);
      const pr = Math.round(orb.r * 92);
      return `radial-gradient(circle at ${px}% ${py}%, ${orb.color} 0%, transparent ${pr}%)`;
    });
    return {
      backgroundColor: preset.baseGradient[0],
      backgroundImage: [
        `radial-gradient(${dc} 1.4px, transparent 1.4px)`,
        ...radialLayers,
        `linear-gradient(135deg, ${preset.baseGradient.join(', ')})`,
      ].join(', '),
      backgroundSize: '10px 10px, 100% 100%, 100% 100%, 100% 100%',
    };
  }

  const radialLayers = preset.orbs.map((orb) => {
    const px = Math.round(orb.x * 100);
    const py = Math.round(orb.y * 100);
    const pr = Math.round(orb.r * 92);
    return `radial-gradient(circle at ${px}% ${py}%, ${orb.color} 0%, transparent ${pr}%)`;
  });
  const baseLayer = `linear-gradient(135deg, ${preset.baseGradient.join(', ')})`;

  return {
    backgroundColor: preset.baseGradient[0],
    backgroundImage: [...radialLayers, baseLayer].join(', '),
  };
}

/**
 * Renders a multi-layered background directly onto an HTML5 2D canvas.
 */
export function drawAuraBackground(ctx, width, height, preset) {
  if (!ctx || !preset) return;

  // 1. Base diagonal gradient
  const baseGrad = ctx.createLinearGradient(0, 0, width, height);
  const colors = preset.baseGradient;
  const step = colors.length > 1 ? 1 / (colors.length - 1) : 1;
  colors.forEach((col, i) => {
    baseGrad.addColorStop(i * step, col);
  });
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. Glowing Aura / Mesh Orbs
  const maxDim = Math.max(width, height);
  for (const orb of preset.orbs) {
    const cx = width * orb.x;
    const cy = height * orb.y;
    const radius = maxDim * orb.r;
    const radGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    radGrad.addColorStop(0, orb.color);
    radGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = radGrad;
    ctx.fillRect(0, 0, width, height);
  }

  // 3. Pattern Overlays
  if (preset.pattern === 'fluid' && preset.fluidColors?.length >= 2) {
    ctx.save();
    const [f1, f2, f3 = f1] = preset.fluidColors;
    const waves = [
      { color: f1, yOff: 0.25, amp: 0.18 },
      { color: f2, yOff: 0.52, amp: 0.22 },
      { color: f3, yOff: 0.78, amp: 0.16 },
    ];
    for (const w of waves) {
      ctx.beginPath();
      ctx.moveTo(0, height * w.yOff);
      ctx.bezierCurveTo(
        width * 0.32,
        height * (w.yOff - w.amp),
        width * 0.68,
        height * (w.yOff + w.amp),
        width,
        height * (w.yOff - 0.08)
      );
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fillStyle = w.color;
      ctx.fill();
    }
    ctx.restore();
  } else if (preset.pattern === 'holo') {
    ctx.save();
    const sheenGrad = ctx.createLinearGradient(0, 0, width, height);
    sheenGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
    sheenGrad.addColorStop(0.28, 'rgba(255, 255, 255, 0.22)');
    sheenGrad.addColorStop(0.45, 'rgba(255, 255, 255, 0.02)');
    sheenGrad.addColorStop(0.65, 'rgba(255, 255, 255, 0.18)');
    sheenGrad.addColorStop(0.85, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sheenGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle iridescent ribbon arc
    ctx.beginPath();
    ctx.moveTo(0, height * 0.65);
    ctx.bezierCurveTo(width * 0.35, height * 0.15, width * 0.65, height * 0.85, width, height * 0.30);
    ctx.lineWidth = Math.max(24, maxDim * 0.08);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.stroke();
    ctx.restore();
  } else if (preset.pattern === 'cybergrid') {
    ctx.save();
    ctx.strokeStyle = preset.patternColor || 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = Math.max(1, maxDim * 0.0012);
    const gridSize = Math.max(26, Math.round(maxDim * 0.036));
    ctx.beginPath();
    for (let x = 0; x <= width; x += gridSize) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = 0; y <= height; y += gridSize) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();
    ctx.restore();
  } else if (preset.pattern === 'prisms' && preset.prismColors?.length >= 3) {
    ctx.save();
    const shardColor = preset.prismColors[2] || 'rgba(255, 255, 255, 0.2)';
    const shards = [
      [[0, 0], [width * 0.48, 0], [width * 0.22, height]],
      [[width * 0.52, 0], [width, 0], [width, height * 0.58]],
      [[width * 0.15, height], [width * 0.68, height * 0.28], [width * 0.88, height]],
    ];
    shards.forEach((pts, idx) => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.lineTo(pts[1][0], pts[1][1]);
      ctx.lineTo(pts[2][0], pts[2][1]);
      ctx.closePath();
      ctx.globalAlpha = 0.55 - idx * 0.12;
      ctx.fillStyle = shardColor;
      ctx.fill();
      ctx.globalAlpha = 0.25;
      ctx.lineWidth = Math.max(1, maxDim * 0.0015);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.stroke();
    });
    ctx.restore();
  } else if (preset.pattern === 'halftone') {
    ctx.save();
    ctx.fillStyle = preset.patternColor || 'rgba(0, 0, 0, 0.14)';
    const dotSpacing = Math.max(16, Math.round(maxDim * 0.022));
    const baseRadius = Math.max(1.4, maxDim * 0.0022);
    for (let x = dotSpacing / 2; x < width; x += dotSpacing) {
      for (let y = dotSpacing / 2; y < height; y += dotSpacing) {
        const ratio = (x / width + y / height) * 0.5;
        const r = baseRadius * (0.65 + ratio * 0.9);
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }
}
