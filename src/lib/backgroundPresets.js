/**
 * MakeAPost — 81 Creative Neon, Modern Aura, Mesh, AI-Style, Studio Art, Liquid & Classic Backgrounds
 * Vector-rendered on HTML5 Canvas for infinite HD resolution and rendered in CSS
 * for crisp, zero-lag modal swatches.
 */

export const AURA_BACKGROUND_PRESETS = [
  {
    id: 'aura_cyber_pink',
    name: 'Cyber Neon',
    category: 'Neon Dark',
    baseGradient: ['#09090B', '#111827'],
    orbs: [
      { x: 0.15, y: 0.20, r: 0.65, color: 'rgba(236, 72, 153, 0.65)' },
      { x: 0.85, y: 0.80, r: 0.70, color: 'rgba(6, 182, 212, 0.60)' },
      { x: 0.50, y: 0.50, r: 0.55, color: 'rgba(124, 58, 237, 0.45)' },
    ],
    pattern: 'none',
  },
  {
    id: 'aura_quantum_grid',
    name: 'Quantum Grid',
    category: 'AI Studio',
    baseGradient: ['#030712', '#0F172A'],
    orbs: [
      { x: 0.20, y: 0.25, r: 0.65, color: 'rgba(59, 130, 246, 0.55)' },
      { x: 0.82, y: 0.72, r: 0.65, color: 'rgba(168, 85, 247, 0.55)' },
      { x: 0.50, y: 0.90, r: 0.50, color: 'rgba(34, 211, 238, 0.40)' },
    ],
    pattern: 'grid',
    patternColor: 'rgba(148, 163, 184, 0.13)',
  },
  {
    id: 'aura_acid_volt',
    name: 'Acid Volt',
    category: 'Neon Dark',
    baseGradient: ['#050505', '#09090B'],
    orbs: [
      { x: 0.18, y: 0.82, r: 0.65, color: 'rgba(163, 230, 53, 0.58)' },
      { x: 0.82, y: 0.18, r: 0.65, color: 'rgba(34, 211, 238, 0.55)' },
      { x: 0.50, y: 0.50, r: 0.60, color: 'rgba(16, 185, 129, 0.35)' },
    ],
    pattern: 'none',
  },
  {
    id: 'aura_synthwave_sun',
    name: 'Synthwave',
    category: 'Neon Dark',
    baseGradient: ['#140524', '#1E0B36'],
    orbs: [
      { x: 0.50, y: 0.20, r: 0.65, color: 'rgba(244, 63, 94, 0.65)' },
      { x: 0.80, y: 0.35, r: 0.50, color: 'rgba(251, 146, 60, 0.50)' },
      { x: 0.20, y: 0.85, r: 0.65, color: 'rgba(6, 182, 212, 0.55)' },
    ],
    pattern: 'grid',
    patternColor: 'rgba(236, 72, 153, 0.14)',
  },
  {
    id: 'aura_emerald_pulse',
    name: 'Matrix Pulse',
    category: 'AI Studio',
    baseGradient: ['#020617', '#022C22'],
    orbs: [
      { x: 0.20, y: 0.25, r: 0.68, color: 'rgba(16, 185, 129, 0.65)' },
      { x: 0.82, y: 0.78, r: 0.65, color: 'rgba(45, 212, 191, 0.50)' },
      { x: 0.75, y: 0.15, r: 0.45, color: 'rgba(132, 204, 22, 0.35)' },
    ],
    pattern: 'dots',
    patternColor: 'rgba(52, 211, 153, 0.18)',
  },
  {
    id: 'aura_ultraviolet',
    name: 'Ultraviolet',
    category: 'Neon Dark',
    baseGradient: ['#09021A', '#13072E'],
    orbs: [
      { x: 0.22, y: 0.78, r: 0.68, color: 'rgba(147, 51, 234, 0.68)' },
      { x: 0.80, y: 0.20, r: 0.62, color: 'rgba(232, 121, 249, 0.55)' },
      { x: 0.50, y: 0.50, r: 0.58, color: 'rgba(37, 99, 235, 0.50)' },
    ],
    pattern: 'none',
  },
  {
    id: 'aura_obsidian_gold',
    name: 'Obsidian Gold',
    category: 'AI Studio',
    baseGradient: ['#09090B', '#18181B'],
    orbs: [
      { x: 0.82, y: 0.18, r: 0.65, color: 'rgba(251, 191, 36, 0.48)' },
      { x: 0.18, y: 0.82, r: 0.65, color: 'rgba(217, 119, 6, 0.42)' },
      { x: 0.50, y: 0.50, r: 0.50, color: 'rgba(254, 243, 199, 0.18)' },
    ],
    pattern: 'beams',
    patternColor: 'rgba(251, 191, 36, 0.08)',
  },
  {
    id: 'aura_arctic_aurora',
    name: 'Arctic Aurora',
    category: 'Mesh Aura',
    baseGradient: ['#042F2E', '#0F172A'],
    orbs: [
      { x: 0.15, y: 0.20, r: 0.70, color: 'rgba(52, 211, 153, 0.62)' },
      { x: 0.85, y: 0.35, r: 0.65, color: 'rgba(56, 189, 248, 0.58)' },
      { x: 0.45, y: 0.85, r: 0.60, color: 'rgba(129, 140, 248, 0.50)' },
    ],
    pattern: 'none',
  },
  {
    id: 'aura_sunset_vapor',
    name: 'Vapor Dusk',
    category: 'Mesh Aura',
    baseGradient: ['#1E1B4B', '#311042'],
    orbs: [
      { x: 0.15, y: 0.18, r: 0.62, color: 'rgba(251, 146, 60, 0.65)' },
      { x: 0.80, y: 0.75, r: 0.68, color: 'rgba(236, 72, 153, 0.62)' },
      { x: 0.20, y: 0.85, r: 0.60, color: 'rgba(99, 102, 241, 0.55)' },
    ],
    pattern: 'none',
  },
  {
    id: 'aura_ruby_violet',
    name: 'Neon Velvet',
    category: 'Mesh Aura',
    baseGradient: ['#1A051D', '#09090B'],
    orbs: [
      { x: 0.82, y: 0.22, r: 0.65, color: 'rgba(244, 63, 94, 0.65)' },
      { x: 0.18, y: 0.78, r: 0.68, color: 'rgba(139, 92, 246, 0.65)' },
      { x: 0.15, y: 0.18, r: 0.45, color: 'rgba(251, 191, 36, 0.32)' },
    ],
    pattern: 'none',
  },
  {
    id: 'aura_ai_nebula',
    name: 'AI Nebula',
    category: 'AI Studio',
    baseGradient: ['#090518', '#0F172A'],
    orbs: [
      { x: 0.25, y: 0.30, r: 0.65, color: 'rgba(217, 70, 239, 0.58)' },
      { x: 0.78, y: 0.72, r: 0.65, color: 'rgba(56, 189, 248, 0.58)' },
      { x: 0.50, y: 0.50, r: 0.60, color: 'rgba(79, 70, 229, 0.50)' },
    ],
    pattern: 'dots',
    patternColor: 'rgba(255, 255, 255, 0.12)',
  },
  {
    id: 'aura_holo_prism',
    name: 'Holo Prism',
    category: 'Pastel & Light',
    baseGradient: ['#FAF5FF', '#F0F9FF'],
    orbs: [
      { x: 0.15, y: 0.20, r: 0.65, color: 'rgba(103, 232, 249, 0.70)' },
      { x: 0.85, y: 0.25, r: 0.65, color: 'rgba(249, 168, 212, 0.70)' },
      { x: 0.75, y: 0.85, r: 0.62, color: 'rgba(110, 231, 183, 0.65)' },
      { x: 0.20, y: 0.80, r: 0.55, color: 'rgba(192, 132, 252, 0.50)' },
    ],
    pattern: 'none',
  },
  {
    id: 'aura_peach_cloud',
    name: 'Peach Aura',
    category: 'Pastel & Light',
    baseGradient: ['#FFF7ED', '#FEF2F2'],
    orbs: [
      { x: 0.18, y: 0.22, r: 0.68, color: 'rgba(253, 186, 116, 0.75)' },
      { x: 0.82, y: 0.78, r: 0.65, color: 'rgba(251, 113, 133, 0.55)' },
      { x: 0.80, y: 0.18, r: 0.55, color: 'rgba(216, 180, 254, 0.55)' },
    ],
    pattern: 'none',
  },
  {
    id: 'aura_studio_frost',
    name: 'Studio Frost',
    category: 'Pastel & Light',
    baseGradient: ['#F8FAFC', '#E2E8F0'],
    orbs: [
      { x: 0.50, y: 0.30, r: 0.70, color: 'rgba(255, 255, 255, 0.90)' },
      { x: 0.15, y: 0.20, r: 0.60, color: 'rgba(186, 230, 253, 0.65)' },
      { x: 0.85, y: 0.85, r: 0.60, color: 'rgba(148, 163, 184, 0.35)' },
    ],
    pattern: 'grid',
    patternColor: 'rgba(15, 23, 42, 0.06)',
  },
  {
    id: 'aura_matcha_silk',
    name: 'Matcha Silk',
    category: 'Pastel & Light',
    baseGradient: ['#F0FDF4', '#ECFDF5'],
    orbs: [
      { x: 0.20, y: 0.20, r: 0.68, color: 'rgba(134, 239, 172, 0.75)' },
      { x: 0.82, y: 0.80, r: 0.65, color: 'rgba(94, 234, 212, 0.58)' },
      { x: 0.78, y: 0.18, r: 0.55, color: 'rgba(254, 240, 138, 0.60)' },
    ],
    pattern: 'none',
  },
  // =========================================================================
  // 15 Studio Art Backgrounds (5 Variants for Each of the 3 Custom Styles)
  // =========================================================================
  // Style 1: Pastel Silk Mesh (5 variants, 2 featured in front)
  {
    id: 'art_silk_prism',
    name: 'Silk Prism',
    category: 'Studio Art',
    featuredFront: true,
    baseGradient: ['#FF007F', '#8B5CF6', '#22D3EE'],
    orbs: [
      { x: 0.14, y: 0.28, r: 0.72, color: 'rgba(255, 0, 128, 0.85)' },
      { x: 0.88, y: 0.14, r: 0.68, color: 'rgba(253, 224, 71, 0.88)' },
      { x: 0.18, y: 0.88, r: 0.65, color: 'rgba(109, 40, 217, 0.80)' },
      { x: 0.88, y: 0.86, r: 0.62, color: 'rgba(34, 211, 238, 0.82)' },
    ],
    pattern: 'none',
  },
  {
    id: 'art_silk_peach',
    name: 'Peach Sorbet',
    category: 'Studio Art',
    featuredFront: true,
    baseGradient: ['#FB7185', '#FDBA74', '#DDD6FE'],
    orbs: [
      { x: 0.18, y: 0.25, r: 0.70, color: 'rgba(244, 63, 94, 0.75)' },
      { x: 0.85, y: 0.22, r: 0.68, color: 'rgba(253, 224, 71, 0.75)' },
      { x: 0.82, y: 0.82, r: 0.66, color: 'rgba(167, 139, 250, 0.70)' },
    ],
    pattern: 'none',
  },
  {
    id: 'art_silk_aurora',
    name: 'Aurora Silk',
    category: 'Studio Art',
    baseGradient: ['#34D399', '#38BDF8', '#E879F9'],
    orbs: [
      { x: 0.16, y: 0.22, r: 0.70, color: 'rgba(52, 211, 153, 0.80)' },
      { x: 0.85, y: 0.18, r: 0.68, color: 'rgba(254, 240, 138, 0.78)' },
      { x: 0.80, y: 0.84, r: 0.68, color: 'rgba(217, 70, 239, 0.72)' },
    ],
    pattern: 'none',
  },
  {
    id: 'art_silk_candy',
    name: 'Candy Cloud',
    category: 'Studio Art',
    baseGradient: ['#F472B6', '#A78BFA', '#7DD3FC'],
    orbs: [
      { x: 0.18, y: 0.24, r: 0.72, color: 'rgba(236, 72, 153, 0.78)' },
      { x: 0.84, y: 0.20, r: 0.66, color: 'rgba(196, 181, 253, 0.80)' },
      { x: 0.82, y: 0.84, r: 0.66, color: 'rgba(56, 189, 248, 0.80)' },
    ],
    pattern: 'none',
  },
  {
    id: 'art_silk_sunburst',
    name: 'Sunburst Silk',
    category: 'Studio Art',
    baseGradient: ['#F43F5E', '#FB923C', '#FEF08A'],
    orbs: [
      { x: 0.18, y: 0.25, r: 0.70, color: 'rgba(225, 29, 72, 0.78)' },
      { x: 0.86, y: 0.18, r: 0.68, color: 'rgba(254, 240, 138, 0.86)' },
      { x: 0.76, y: 0.84, r: 0.64, color: 'rgba(251, 146, 60, 0.76)' },
    ],
    pattern: 'none',
  },

  // Style 3: Velvet Prism Dark (5 variants, 2 featured in front)
  {
    id: 'art_velvet_rgb',
    name: 'Velvet Prism',
    category: 'Studio Art',
    featuredFront: true,
    baseGradient: ['#060312', '#13072E', '#09090B'],
    orbs: [
      { x: 0.54, y: 0.22, r: 0.65, color: 'rgba(124, 58, 237, 0.78)' },
      { x: 0.74, y: 0.34, r: 0.62, color: 'rgba(37, 99, 235, 0.82)' },
      { x: 0.94, y: 0.24, r: 0.58, color: 'rgba(239, 68, 68, 0.85)' },
      { x: 0.16, y: 0.78, r: 0.62, color: 'rgba(49, 46, 129, 0.55)' },
    ],
    pattern: 'none',
  },
  {
    id: 'art_velvet_emerald',
    name: 'Velvet Emerald',
    category: 'Studio Art',
    featuredFront: true,
    baseGradient: ['#020617', '#042F2E', '#09090B'],
    orbs: [
      { x: 0.56, y: 0.24, r: 0.64, color: 'rgba(16, 185, 129, 0.72)' },
      { x: 0.78, y: 0.34, r: 0.60, color: 'rgba(6, 182, 212, 0.76)' },
      { x: 0.92, y: 0.24, r: 0.52, color: 'rgba(163, 230, 53, 0.70)' },
    ],
    pattern: 'none',
  },
  {
    id: 'art_velvet_magenta',
    name: 'Velvet Magenta',
    category: 'Studio Art',
    baseGradient: ['#090212', '#1E062A', '#05050A'],
    orbs: [
      { x: 0.54, y: 0.24, r: 0.64, color: 'rgba(168, 85, 247, 0.76)' },
      { x: 0.78, y: 0.34, r: 0.60, color: 'rgba(236, 72, 153, 0.82)' },
      { x: 0.92, y: 0.22, r: 0.52, color: 'rgba(251, 146, 60, 0.68)' },
    ],
    pattern: 'none',
  },
  {
    id: 'art_velvet_gold',
    name: 'Velvet Gold',
    category: 'Studio Art',
    baseGradient: ['#09090B', '#181007', '#050507'],
    orbs: [
      { x: 0.56, y: 0.24, r: 0.64, color: 'rgba(217, 119, 6, 0.70)' },
      { x: 0.78, y: 0.34, r: 0.60, color: 'rgba(250, 204, 21, 0.72)' },
      { x: 0.92, y: 0.22, r: 0.52, color: 'rgba(239, 68, 68, 0.65)' },
    ],
    pattern: 'none',
  },
  {
    id: 'art_velvet_arctic',
    name: 'Velvet Arctic',
    category: 'Studio Art',
    baseGradient: ['#020617', '#0B1120', '#030712'],
    orbs: [
      { x: 0.55, y: 0.22, r: 0.65, color: 'rgba(79, 70, 229, 0.72)' },
      { x: 0.78, y: 0.34, r: 0.62, color: 'rgba(34, 211, 238, 0.78)' },
      { x: 0.92, y: 0.22, r: 0.52, color: 'rgba(244, 114, 182, 0.64)' },
    ],
    pattern: 'none',
  },

  // =========================================================================
  // 31 Liquid Fluid Marble Backgrounds (4 featured in front)
  // =========================================================================
  {
    id: 'art_fluid_electric',
    name: 'Liquid Neon',
    category: 'Liquid',
    featuredFront: true,
    baseGradient: ['#0284C7', '#2563EB', '#EC4899'],
    orbs: [
      { x: 0.22, y: 0.26, r: 0.68, color: 'rgba(34, 211, 238, 0.82)' },
      { x: 0.78, y: 0.72, r: 0.68, color: 'rgba(236, 72, 153, 0.85)' },
      { x: 0.50, y: 0.48, r: 0.58, color: 'rgba(37, 99, 235, 0.72)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(236, 72, 153, 0.78)', 'rgba(34, 211, 238, 0.75)', 'rgba(37, 99, 235, 0.65)'],
  },
  {
    id: 'art_fluid_lava',
    name: 'Liquid Lava',
    category: 'Liquid',
    featuredFront: true,
    baseGradient: ['#18181B', '#991B1B', '#F97316'],
    orbs: [
      { x: 0.22, y: 0.26, r: 0.68, color: 'rgba(249, 115, 22, 0.80)' },
      { x: 0.78, y: 0.72, r: 0.68, color: 'rgba(225, 29, 72, 0.82)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(251, 146, 60, 0.78)', 'rgba(225, 29, 72, 0.75)', 'rgba(250, 204, 21, 0.55)'],
  },
  {
    id: 'art_fluid_emerald',
    name: 'Liquid Jade',
    category: 'Liquid',
    baseGradient: ['#042F2E', '#059669', '#A3E635'],
    orbs: [
      { x: 0.22, y: 0.26, r: 0.68, color: 'rgba(16, 185, 129, 0.80)' },
      { x: 0.78, y: 0.72, r: 0.68, color: 'rgba(163, 230, 53, 0.72)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(52, 211, 153, 0.75)', 'rgba(163, 230, 53, 0.68)', 'rgba(6, 182, 212, 0.60)'],
  },
  {
    id: 'art_fluid_amethyst',
    name: 'Liquid Amethyst',
    category: 'Liquid',
    baseGradient: ['#1E1B4B', '#7C3AED', '#F472B6'],
    orbs: [
      { x: 0.22, y: 0.26, r: 0.68, color: 'rgba(139, 92, 246, 0.82)' },
      { x: 0.78, y: 0.72, r: 0.68, color: 'rgba(244, 114, 182, 0.78)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(168, 85, 247, 0.78)', 'rgba(244, 114, 182, 0.74)', 'rgba(59, 130, 246, 0.60)'],
  },
  {
    id: 'art_fluid_oceanic',
    name: 'Liquid Ocean',
    category: 'Liquid',
    baseGradient: ['#0C4A6E', '#0284C7', '#5EEAD4'],
    orbs: [
      { x: 0.22, y: 0.26, r: 0.68, color: 'rgba(56, 189, 248, 0.82)' },
      { x: 0.78, y: 0.72, r: 0.68, color: 'rgba(94, 234, 212, 0.78)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(56, 189, 248, 0.78)', 'rgba(94, 234, 212, 0.72)', 'rgba(37, 99, 235, 0.62)'],
  },
  {
    id: 'art_fluid_sunset',
    name: 'Liquid Sunset',
    category: 'Liquid',
    featuredFront: true,
    baseGradient: ['#4C0519', '#E11D48', '#F59E0B'],
    orbs: [
      { x: 0.20, y: 0.25, r: 0.68, color: 'rgba(251, 113, 133, 0.80)' },
      { x: 0.80, y: 0.75, r: 0.68, color: 'rgba(251, 191, 36, 0.78)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(244, 63, 94, 0.78)', 'rgba(251, 146, 60, 0.74)', 'rgba(250, 204, 21, 0.62)'],
  },
  {
    id: 'art_fluid_aurora',
    name: 'Liquid Aurora',
    category: 'Liquid',
    featuredFront: true,
    baseGradient: ['#022C22', '#0D9488', '#38BDF8'],
    orbs: [
      { x: 0.24, y: 0.22, r: 0.68, color: 'rgba(45, 212, 191, 0.80)' },
      { x: 0.78, y: 0.76, r: 0.68, color: 'rgba(56, 189, 248, 0.78)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(16, 185, 129, 0.76)', 'rgba(34, 211, 238, 0.72)', 'rgba(129, 140, 248, 0.60)'],
  },
  {
    id: 'art_fluid_rose_gold',
    name: 'Liquid Rose Gold',
    category: 'Liquid',
    baseGradient: ['#4A044E', '#DB2777', '#FDE68A'],
    orbs: [
      { x: 0.22, y: 0.28, r: 0.66, color: 'rgba(244, 114, 182, 0.80)' },
      { x: 0.78, y: 0.72, r: 0.66, color: 'rgba(251, 191, 36, 0.72)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(244, 114, 182, 0.76)', 'rgba(253, 186, 116, 0.72)', 'rgba(192, 132, 252, 0.58)'],
  },
  {
    id: 'art_fluid_midnight',
    name: 'Liquid Midnight',
    category: 'Liquid',
    baseGradient: ['#020617', '#1E3A8A', '#60A5FA'],
    orbs: [
      { x: 0.24, y: 0.24, r: 0.68, color: 'rgba(59, 130, 246, 0.80)' },
      { x: 0.76, y: 0.74, r: 0.68, color: 'rgba(147, 197, 253, 0.70)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(37, 99, 235, 0.78)', 'rgba(56, 189, 248, 0.70)', 'rgba(129, 140, 248, 0.62)'],
  },
  {
    id: 'art_fluid_mango',
    name: 'Liquid Mango',
    category: 'Liquid',
    baseGradient: ['#7C2D12', '#EA580C', '#FACC15'],
    orbs: [
      { x: 0.22, y: 0.24, r: 0.68, color: 'rgba(249, 115, 22, 0.82)' },
      { x: 0.78, y: 0.76, r: 0.68, color: 'rgba(250, 204, 21, 0.78)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(251, 146, 60, 0.78)', 'rgba(253, 224, 71, 0.72)', 'rgba(244, 63, 94, 0.58)'],
  },
  {
    id: 'art_fluid_berry',
    name: 'Liquid Berry',
    category: 'Liquid',
    baseGradient: ['#2E1065', '#9333EA', '#F43F5E'],
    orbs: [
      { x: 0.22, y: 0.26, r: 0.68, color: 'rgba(168, 85, 247, 0.82)' },
      { x: 0.78, y: 0.74, r: 0.68, color: 'rgba(244, 63, 94, 0.78)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(192, 132, 252, 0.76)', 'rgba(244, 63, 94, 0.74)', 'rgba(236, 72, 153, 0.62)'],
  },
  {
    id: 'art_fluid_arctic',
    name: 'Liquid Arctic',
    category: 'Liquid',
    baseGradient: ['#0F172A', '#0284C7', '#E0F2FE'],
    orbs: [
      { x: 0.24, y: 0.24, r: 0.68, color: 'rgba(125, 211, 252, 0.82)' },
      { x: 0.78, y: 0.74, r: 0.68, color: 'rgba(224, 242, 254, 0.74)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(56, 189, 248, 0.74)', 'rgba(186, 230, 253, 0.72)', 'rgba(99, 102, 241, 0.55)'],
  },
  {
    id: 'art_fluid_obsidian',
    name: 'Liquid Obsidian',
    category: 'Liquid',
    baseGradient: ['#09090B', '#27272A', '#D97706'],
    orbs: [
      { x: 0.22, y: 0.26, r: 0.68, color: 'rgba(245, 158, 11, 0.74)' },
      { x: 0.78, y: 0.72, r: 0.68, color: 'rgba(251, 191, 36, 0.65)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(245, 158, 11, 0.70)', 'rgba(217, 119, 6, 0.66)', 'rgba(82, 82, 91, 0.65)'],
  },
  {
    id: 'art_fluid_mint',
    name: 'Liquid Mint',
    category: 'Liquid',
    baseGradient: ['#064E3B', '#10B981', '#A7F3D0'],
    orbs: [
      { x: 0.22, y: 0.24, r: 0.68, color: 'rgba(52, 211, 153, 0.80)' },
      { x: 0.78, y: 0.74, r: 0.68, color: 'rgba(110, 231, 183, 0.75)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(16, 185, 129, 0.76)', 'rgba(94, 234, 212, 0.72)', 'rgba(56, 189, 248, 0.56)'],
  },
  {
    id: 'art_fluid_crimson',
    name: 'Liquid Crimson',
    category: 'Liquid',
    baseGradient: ['#18020A', '#BE123C', '#FB7185'],
    orbs: [
      { x: 0.22, y: 0.26, r: 0.68, color: 'rgba(225, 29, 72, 0.82)' },
      { x: 0.78, y: 0.72, r: 0.68, color: 'rgba(251, 113, 133, 0.76)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(225, 29, 72, 0.78)', 'rgba(244, 63, 94, 0.72)', 'rgba(168, 85, 247, 0.56)'],
  },
  {
    id: 'art_fluid_volcanic',
    name: 'Liquid Volcanic',
    category: 'Liquid',
    baseGradient: ['#09090B', '#7F1D1D', '#F59E0B'],
    orbs: [
      { x: 0.20, y: 0.28, r: 0.68, color: 'rgba(239, 68, 68, 0.82)' },
      { x: 0.80, y: 0.72, r: 0.68, color: 'rgba(245, 158, 11, 0.76)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(220, 38, 38, 0.78)', 'rgba(249, 115, 22, 0.74)', 'rgba(251, 191, 36, 0.58)'],
  },
  {
    id: 'art_fluid_cyber_lime',
    name: 'Liquid Cyber Lime',
    category: 'Liquid',
    baseGradient: ['#052E16', '#16A34A', '#D9F99D'],
    orbs: [
      { x: 0.22, y: 0.24, r: 0.68, color: 'rgba(132, 204, 22, 0.84)' },
      { x: 0.78, y: 0.74, r: 0.68, color: 'rgba(34, 211, 238, 0.72)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(163, 230, 53, 0.78)', 'rgba(16, 185, 129, 0.72)', 'rgba(6, 182, 212, 0.60)'],
  },
  {
    id: 'art_fluid_royal_indigo',
    name: 'Liquid Royal Indigo',
    category: 'Liquid',
    baseGradient: ['#1E1B4B', '#4338CA', '#38BDF8'],
    orbs: [
      { x: 0.24, y: 0.26, r: 0.68, color: 'rgba(99, 102, 241, 0.82)' },
      { x: 0.76, y: 0.74, r: 0.68, color: 'rgba(56, 189, 248, 0.78)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(79, 70, 229, 0.78)', 'rgba(56, 189, 248, 0.74)', 'rgba(168, 85, 247, 0.62)'],
  },
  {
    id: 'art_fluid_peach_fuzz',
    name: 'Liquid Peach',
    category: 'Liquid',
    baseGradient: ['#7C2D12', '#FB7185', '#FDE68A'],
    orbs: [
      { x: 0.22, y: 0.24, r: 0.68, color: 'rgba(253, 186, 116, 0.84)' },
      { x: 0.78, y: 0.74, r: 0.68, color: 'rgba(251, 113, 133, 0.78)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(251, 146, 60, 0.76)', 'rgba(244, 114, 182, 0.72)', 'rgba(254, 240, 138, 0.65)'],
  },
  {
    id: 'art_fluid_sapphire',
    name: 'Liquid Sapphire',
    category: 'Liquid',
    baseGradient: ['#020617', '#1D4ED8', '#22D3EE'],
    orbs: [
      { x: 0.22, y: 0.26, r: 0.68, color: 'rgba(37, 99, 235, 0.84)' },
      { x: 0.78, y: 0.72, r: 0.68, color: 'rgba(34, 211, 238, 0.80)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(59, 130, 246, 0.78)', 'rgba(34, 211, 238, 0.75)', 'rgba(99, 102, 241, 0.62)'],
  },
  {
    id: 'art_fluid_magma_gold',
    name: 'Liquid Magma Gold',
    category: 'Liquid',
    baseGradient: ['#18181B', '#B45309', '#FDE047'],
    orbs: [
      { x: 0.22, y: 0.24, r: 0.68, color: 'rgba(245, 158, 11, 0.82)' },
      { x: 0.78, y: 0.76, r: 0.68, color: 'rgba(253, 224, 71, 0.74)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(217, 119, 6, 0.78)', 'rgba(251, 191, 36, 0.74)', 'rgba(239, 68, 68, 0.56)'],
  },
  {
    id: 'art_fluid_northern_lights',
    name: 'Liquid Borealis',
    category: 'Liquid',
    baseGradient: ['#020617', '#059669', '#A855F7'],
    orbs: [
      { x: 0.22, y: 0.26, r: 0.68, color: 'rgba(52, 211, 153, 0.80)' },
      { x: 0.78, y: 0.72, r: 0.68, color: 'rgba(168, 85, 247, 0.78)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(16, 185, 129, 0.76)', 'rgba(56, 189, 248, 0.70)', 'rgba(168, 85, 247, 0.64)'],
  },
  {
    id: 'art_fluid_velvet_plum',
    name: 'Liquid Velvet Plum',
    category: 'Liquid',
    baseGradient: ['#1A061C', '#701A75', '#E879F9'],
    orbs: [
      { x: 0.24, y: 0.24, r: 0.68, color: 'rgba(192, 38, 211, 0.80)' },
      { x: 0.76, y: 0.74, r: 0.68, color: 'rgba(244, 114, 182, 0.76)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(162, 28, 175, 0.78)', 'rgba(232, 121, 249, 0.72)', 'rgba(124, 58, 237, 0.62)'],
  },
  {
    id: 'art_fluid_tropical_teal',
    name: 'Liquid Tropical',
    category: 'Liquid',
    baseGradient: ['#042F2E', '#0F766E', '#FB923C'],
    orbs: [
      { x: 0.22, y: 0.26, r: 0.68, color: 'rgba(20, 184, 166, 0.82)' },
      { x: 0.78, y: 0.72, r: 0.68, color: 'rgba(251, 146, 60, 0.76)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(45, 212, 191, 0.78)', 'rgba(251, 146, 60, 0.70)', 'rgba(56, 189, 248, 0.60)'],
  },
  {
    id: 'art_fluid_electric_violet',
    name: 'Liquid Violet',
    category: 'Liquid',
    baseGradient: ['#09021A', '#6D28D9', '#38BDF8'],
    orbs: [
      { x: 0.22, y: 0.24, r: 0.68, color: 'rgba(139, 92, 246, 0.84)' },
      { x: 0.78, y: 0.74, r: 0.68, color: 'rgba(56, 189, 248, 0.78)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(124, 58, 237, 0.78)', 'rgba(192, 132, 252, 0.72)', 'rgba(34, 211, 238, 0.62)'],
  },
  {
    id: 'art_fluid_coral_reef',
    name: 'Liquid Coral Reef',
    category: 'Liquid',
    baseGradient: ['#083344', '#06B6D4', '#FB7185'],
    orbs: [
      { x: 0.22, y: 0.26, r: 0.68, color: 'rgba(34, 211, 238, 0.80)' },
      { x: 0.78, y: 0.72, r: 0.68, color: 'rgba(251, 113, 133, 0.82)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(6, 182, 212, 0.76)', 'rgba(244, 63, 94, 0.74)', 'rgba(253, 186, 116, 0.60)'],
  },
  {
    id: 'art_fluid_matcha_cream',
    name: 'Liquid Matcha',
    category: 'Liquid',
    baseGradient: ['#14532D', '#4ADE80', '#FEF9C3'],
    orbs: [
      { x: 0.22, y: 0.24, r: 0.68, color: 'rgba(74, 222, 128, 0.80)' },
      { x: 0.78, y: 0.74, r: 0.68, color: 'rgba(254, 240, 138, 0.76)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(34, 197, 94, 0.74)', 'rgba(163, 230, 53, 0.70)', 'rgba(254, 249, 195, 0.60)'],
  },
  {
    id: 'art_fluid_ruby_flare',
    name: 'Liquid Ruby Flare',
    category: 'Liquid',
    baseGradient: ['#2A0410', '#E11D48', '#FBBF24'],
    orbs: [
      { x: 0.22, y: 0.26, r: 0.68, color: 'rgba(225, 29, 72, 0.84)' },
      { x: 0.78, y: 0.72, r: 0.68, color: 'rgba(251, 191, 36, 0.76)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(244, 63, 94, 0.78)', 'rgba(251, 146, 60, 0.72)', 'rgba(253, 224, 71, 0.58)'],
  },
  {
    id: 'art_fluid_nebula_rose',
    name: 'Liquid Rose Mist',
    category: 'Liquid',
    baseGradient: ['#3B0764', '#EC4899', '#A5F3FC'],
    orbs: [
      { x: 0.22, y: 0.24, r: 0.68, color: 'rgba(236, 72, 153, 0.82)' },
      { x: 0.78, y: 0.74, r: 0.68, color: 'rgba(103, 232, 249, 0.76)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(244, 114, 182, 0.78)', 'rgba(192, 132, 252, 0.72)', 'rgba(103, 232, 249, 0.60)'],
  },
  {
    id: 'art_fluid_glacier_mint',
    name: 'Liquid Glacier',
    category: 'Liquid',
    baseGradient: ['#082F49', '#0EA5E9', '#A7F3D0'],
    orbs: [
      { x: 0.22, y: 0.26, r: 0.68, color: 'rgba(56, 189, 248, 0.80)' },
      { x: 0.78, y: 0.72, r: 0.68, color: 'rgba(110, 231, 183, 0.76)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(14, 165, 233, 0.76)', 'rgba(94, 234, 212, 0.72)', 'rgba(186, 230, 253, 0.62)'],
  },
  {
    id: 'art_fluid_obsidian_emerald',
    name: 'Liquid Jade Noir',
    category: 'Liquid',
    baseGradient: ['#09090B', '#065F46', '#34D399'],
    orbs: [
      { x: 0.22, y: 0.24, r: 0.68, color: 'rgba(16, 185, 129, 0.78)' },
      { x: 0.78, y: 0.74, r: 0.68, color: 'rgba(52, 211, 153, 0.72)' },
    ],
    pattern: 'fluid',
    fluidColors: ['rgba(5, 150, 105, 0.76)', 'rgba(52, 211, 153, 0.70)', 'rgba(39, 39, 42, 0.65)'],
  },

  // Style 5: Dusk Silk Diagonal (5 variants, 2 featured in front)
  {
    id: 'art_dusk_champagne',
    name: 'Dusk Silk',
    category: 'Studio Art',
    featuredFront: true,
    baseGradient: ['#16090F', '#063B3A', '#FEF3C7'],
    orbs: [
      { x: 0.18, y: 0.24, r: 0.65, color: 'rgba(127, 29, 29, 0.55)' },
      { x: 0.45, y: 0.85, r: 0.68, color: 'rgba(244, 63, 94, 0.78)' },
      { x: 0.88, y: 0.75, r: 0.72, color: 'rgba(254, 243, 199, 0.90)' },
    ],
    pattern: 'beams',
    patternColor: 'rgba(254, 243, 199, 0.12)',
  },
  {
    id: 'art_dusk_plum',
    name: 'Plum Glow',
    category: 'Studio Art',
    featuredFront: true,
    baseGradient: ['#180822', '#4C1D95', '#FDBA74'],
    orbs: [
      { x: 0.44, y: 0.84, r: 0.68, color: 'rgba(219, 39, 119, 0.78)' },
      { x: 0.88, y: 0.72, r: 0.72, color: 'rgba(254, 215, 170, 0.88)' },
    ],
    pattern: 'beams',
    patternColor: 'rgba(254, 215, 170, 0.12)',
  },
  {
    id: 'art_dusk_nordic',
    name: 'Nordic Dusk',
    category: 'Studio Art',
    baseGradient: ['#0F172A', '#065F46', '#E0F2FE'],
    orbs: [
      { x: 0.44, y: 0.84, r: 0.68, color: 'rgba(20, 184, 166, 0.72)' },
      { x: 0.88, y: 0.72, r: 0.72, color: 'rgba(224, 242, 254, 0.88)' },
    ],
    pattern: 'beams',
    patternColor: 'rgba(224, 242, 254, 0.12)',
  },
  {
    id: 'art_dusk_amber',
    name: 'Amber Dusk',
    category: 'Studio Art',
    baseGradient: ['#1C1917', '#7C2D12', '#FDE68A'],
    orbs: [
      { x: 0.44, y: 0.84, r: 0.68, color: 'rgba(234, 88, 12, 0.76)' },
      { x: 0.88, y: 0.72, r: 0.72, color: 'rgba(254, 240, 138, 0.88)' },
    ],
    pattern: 'beams',
    patternColor: 'rgba(254, 240, 138, 0.12)',
  },
  {
    id: 'art_dusk_cyber',
    name: 'Cyber Dusk',
    category: 'Studio Art',
    baseGradient: ['#09090B', '#312E81', '#A5F3FC'],
    orbs: [
      { x: 0.44, y: 0.84, r: 0.68, color: 'rgba(139, 92, 246, 0.76)' },
      { x: 0.88, y: 0.72, r: 0.72, color: 'rgba(165, 243, 252, 0.88)' },
    ],
    pattern: 'beams',
    patternColor: 'rgba(165, 243, 252, 0.12)',
  },

  // =========================================================================
  // 20 Classic Gradients
  // =========================================================================
  {
    id: 'aurora',
    name: 'Aurora',
    category: 'Classic Gradients',
    baseGradient: ['#10B981', '#06B6D4', '#3B82F6'],
    orbs: [],
    pattern: 'none',
  },
  {
    id: 'candy',
    name: 'Candy',
    category: 'Classic Gradients',
    baseGradient: ['#F43F5E', '#FB7185', '#FBBF24'],
    orbs: [],
    pattern: 'none',
  },
  {
    id: 'midnight',
    name: 'Midnight',
    category: 'Classic Gradients',
    baseGradient: ['#0F172A', '#1E293B', '#334155'],
    orbs: [],
    pattern: 'none',
  },
  {
    id: 'ocean',
    name: 'Ocean',
    category: 'Classic Gradients',
    baseGradient: ['#0284C7', '#0EA5E9', '#38BDF8'],
    orbs: [],
    pattern: 'none',
  },
  {
    id: 'electric',
    name: 'Electric',
    category: 'Classic Gradients',
    baseGradient: ['#6366F1', '#A855F7', '#EC4899'],
    orbs: [],
    pattern: 'none',
  },
  {
    id: 'mint',
    name: 'Mint Fresh',
    category: 'Classic Gradients',
    baseGradient: ['#34D399', '#059669', '#047857'],
    orbs: [],
    pattern: 'none',
  },
  {
    id: 'cosmic',
    name: 'Cosmic Dark',
    category: 'Classic Gradients',
    baseGradient: ['#18181B', '#27272A', '#3F3F46'],
    orbs: [],
    pattern: 'none',
  },
  {
    id: 'retroWarm',
    name: 'Retro Sunset',
    category: 'Classic Gradients',
    baseGradient: ['#EA580C', '#D97706', '#CA8A04'],
    orbs: [],
    pattern: 'none',
  },
  {
    id: 'deepBlue',
    name: 'Deep Marine',
    category: 'Classic Gradients',
    baseGradient: ['#1E3A8A', '#1D4ED8', '#3B82F6'],
    orbs: [],
    pattern: 'none',
  },
  {
    id: 'hyperPop',
    name: 'Hyper Pop',
    category: 'Classic Gradients',
    baseGradient: ['#EC4899', '#8B5CF6', '#3B82F6'],
    orbs: [],
    pattern: 'none',
  },
  {
    id: 'sunsetGlow',
    name: 'Sunset Glow',
    category: 'Classic Gradients',
    baseGradient: ['#FF512F', '#F09819', '#FDE047'],
    orbs: [],
    pattern: 'none',
  },
  {
    id: 'cyberPulse',
    name: 'Cyber Pulse',
    category: 'Classic Gradients',
    baseGradient: ['#06B6D4', '#3B82F6', '#9333EA'],
    orbs: [],
    pattern: 'none',
  },
  {
    id: 'emeraldWave',
    name: 'Emerald Wave',
    category: 'Classic Gradients',
    baseGradient: ['#022C22', '#059669', '#6EE7B7'],
    orbs: [],
    pattern: 'none',
  },
  {
    id: 'royalVelvet',
    name: 'Royal Velvet',
    category: 'Classic Gradients',
    baseGradient: ['#1E1B4B', '#4338CA', '#C084FC'],
    orbs: [],
    pattern: 'none',
  },
  {
    id: 'peachHorizon',
    name: 'Peach Horizon',
    category: 'Classic Gradients',
    baseGradient: ['#FB7185', '#FDBA74', '#FEF08A'],
    orbs: [],
    pattern: 'none',
  },
  {
    id: 'nordicIce',
    name: 'Nordic Ice',
    category: 'Classic Gradients',
    baseGradient: ['#0F172A', '#0284C7', '#BAE6FD'],
    orbs: [],
    pattern: 'none',
  },
  {
    id: 'amberFlame',
    name: 'Amber Flame',
    category: 'Classic Gradients',
    baseGradient: ['#450A0A', '#DC2626', '#F59E0B'],
    orbs: [],
    pattern: 'none',
  },
  {
    id: 'magentaRush',
    name: 'Magenta Rush',
    category: 'Classic Gradients',
    baseGradient: ['#701A75', '#DB2777', '#FB7185'],
    orbs: [],
    pattern: 'none',
  },
  {
    id: 'tealAbyss',
    name: 'Teal Abyss',
    category: 'Classic Gradients',
    baseGradient: ['#042F2E', '#0D9488', '#22D3EE'],
    orbs: [],
    pattern: 'none',
  },
  {
    id: 'slateTitanium',
    name: 'Slate Titanium',
    category: 'Classic Gradients',
    baseGradient: ['#09090B', '#27272A', '#71717A'],
    orbs: [],
    pattern: 'none',
  },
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
  if (preset.pattern === 'ribbons' && preset.ribbonColors?.length >= 2) {
    const [c1, c2, c3 = c1, c4 = c2] = preset.ribbonColors;
    return {
      backgroundColor: c1,
      backgroundImage: `linear-gradient(148deg, ${c1} 0%, ${c1} 28%, ${c2} 28.5%, ${c3} 48%, ${c4} 58%, ${c3} 68%, ${c2} 72%, ${c4} 100%)`,
    };
  }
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
  const radialLayers = preset.orbs.map((orb) => {
    const px = Math.round(orb.x * 100);
    const py = Math.round(orb.y * 100);
    const pr = Math.round(orb.r * 92);
    return `radial-gradient(circle at ${px}% ${py}%, ${orb.color} 0%, transparent ${pr}%)`;
  });
  const baseLayer = `linear-gradient(135deg, ${preset.baseGradient.join(', ')})`;
  const starLayers =
    preset.pattern === 'stars'
      ? [
          'radial-gradient(1px 1px at 14% 22%, rgba(255,255,255,0.9) 100%, transparent)',
          'radial-gradient(1.5px 1.5px at 78% 18%, rgba(255,255,255,0.8) 100%, transparent)',
          'radial-gradient(1px 1px at 42% 68%, rgba(255,255,255,0.75) 100%, transparent)',
          'radial-gradient(1.5px 1.5px at 86% 74%, rgba(255,255,255,0.85) 100%, transparent)',
          'radial-gradient(1px 1px at 26% 84%, rgba(255,255,255,0.7) 100%, transparent)',
        ]
      : [];

  return {
    backgroundColor: preset.baseGradient[0],
    backgroundImage: [...starLayers, ...radialLayers, baseLayer].join(', '),
  };
}

/**
 * Renders a multi-layered Neon / Aura Mesh background directly onto an HTML5 2D canvas.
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

  // 3. Optional crisp texture pattern
  if (preset.pattern === 'grid') {
    ctx.save();
    ctx.strokeStyle = preset.patternColor || 'rgba(255, 255, 255, 0.06)';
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
  } else if (preset.pattern === 'dots') {
    ctx.save();
    ctx.fillStyle = preset.patternColor || 'rgba(255, 255, 255, 0.1)';
    const dotSpacing = Math.max(18, Math.round(maxDim * 0.025));
    const dotRadius = Math.max(1.2, maxDim * 0.0016);
    for (let x = dotSpacing / 2; x < width; x += dotSpacing) {
      for (let y = dotSpacing / 2; y < height; y += dotSpacing) {
        ctx.beginPath();
        ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  } else if (preset.pattern === 'beams') {
    ctx.save();
    const beamGrad = ctx.createLinearGradient(0, 0, width, height);
    beamGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
    beamGrad.addColorStop(0.45, preset.patternColor || 'rgba(255, 255, 255, 0.06)');
    beamGrad.addColorStop(0.55, preset.patternColor || 'rgba(255, 255, 255, 0.06)');
    beamGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = beamGrad;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  } else if (preset.pattern === 'stars') {
    ctx.save();
    const starColor = preset.patternColor || 'rgba(255, 255, 255, 0.85)';
    const starCount = 95;
    for (let i = 1; i <= starCount; i++) {
      // Deterministic pseudo-random coordinates & sizes for crisp, consistent HD exports
      const rx = ((Math.sin(i * 12.9898 + 78.233) * 43758.5453) % 1 + 1) % 1;
      const ry = ((Math.sin(i * 93.989 + 19.133) * 24634.6345) % 1 + 1) % 1;
      const rs = ((Math.sin(i * 41.231) * 15731.743) % 1 + 1) % 1;
      const x = rx * width;
      const y = ry * height;
      const radius = Math.max(0.8, (0.6 + rs * 1.4) * (maxDim / 1000));
      ctx.globalAlpha = 0.25 + rs * 0.7;
      ctx.fillStyle = starColor;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  } else if (preset.pattern === 'ribbons' && preset.ribbonColors?.length >= 2) {
    ctx.save();
    const [c1, c2, c3 = c1, c4 = c2] = preset.ribbonColors;
    const diagGrad = ctx.createLinearGradient(0, 0, width, height);
    diagGrad.addColorStop(0, c1);
    diagGrad.addColorStop(0.32, c1);
    diagGrad.addColorStop(0.33, c2);
    diagGrad.addColorStop(0.52, c3);
    diagGrad.addColorStop(0.62, c4);
    diagGrad.addColorStop(0.71, c3);
    diagGrad.addColorStop(0.73, c2);
    diagGrad.addColorStop(1, c4);
    ctx.fillStyle = diagGrad;
    ctx.fillRect(0, 0, width, height);

    // Soft layered diagonal fold highlights
    ctx.globalAlpha = 0.35;
    const foldGrad = ctx.createLinearGradient(0, height * 0.15, width, height * 0.85);
    foldGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
    foldGrad.addColorStop(0.45, 'rgba(255, 255, 255, 0.35)');
    foldGrad.addColorStop(0.55, 'rgba(0, 0, 0, 0.28)');
    foldGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = foldGrad;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  } else if (preset.pattern === 'fluid' && preset.fluidColors?.length >= 2) {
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
  }
}
