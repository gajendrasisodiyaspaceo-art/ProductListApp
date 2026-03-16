// ─── Global Theme ─────────────────────────────────────────────────────────────

export const colors = {
  // Brand — Violet
  primary:       '#7C3AED',
  primaryLight:  '#EDE9FE',
  primaryDark:   '#5B21B6',
  primaryMid:    '#8B5CF6',

  // Price Accent — Orange
  price:         '#EA580C',
  priceBg:       '#FFF7ED',

  // Semantic
  success:       '#10B981',
  successLight:  '#D1FAE5',
  successDark:   '#059669',
  danger:        '#EF4444',
  dangerLight:   '#FEE2E2',
  dangerBorder:  '#FCA5A5',
  warning:       '#F59E0B',
  warningLight:  '#FEF9C3',

  // Surface
  background:    '#F1F5F9',
  surface:       '#FFFFFF',
  border:        '#E2E8F0',
  borderLight:   '#F1F5F9',
  borderMuted:   '#CBD5E1',

  // Header (Dark Violet-Navy)
  headerBg:      '#1E1B4B',
  headerBgLight: '#2D2A6E',
  headerText:    '#FFFFFF',
  headerSub:     '#A5B4FC',
  headerBorder:  '#312E81',

  // Text
  text:            '#0F172A',
  textSecondary:   '#64748B',
  textMuted:       '#94A3B8',
  textPlaceholder: '#CBD5E1',
  textTag:         '#374151',
  textInverse:     '#FFFFFF',

  // Misc
  checkboxBorder:  '#CBD5E1',
  chipSearch:      '#EDE9FE',
  chipWarn:        '#FEF9C3',
  chipText:        '#5B21B6',
  selectedStripe:  '#7C3AED',
  overlay:         'rgba(0,0,0,0.04)',
};

export const spacing = {
  xxs:  2,
  xs:   4,
  sm:   8,
  md:   12,
  lg:   16,
  xl:   20,
  xxl:  24,
  xxxl: 32,
};

export const typography = {
  heading:     { fontSize: 24, fontWeight: '800' as const, letterSpacing: -0.6 },
  subheading:  { fontSize: 18, fontWeight: '700' as const },
  body:        { fontSize: 15, fontWeight: '400' as const },
  bodyBold:    { fontSize: 15, fontWeight: '600' as const },
  caption:     { fontSize: 13, fontWeight: '500' as const },
  captionBold: { fontSize: 13, fontWeight: '700' as const },
  small:       { fontSize: 12, fontWeight: '500' as const },
  tag:         { fontSize: 10, fontWeight: '700' as const },
  price:       { fontSize: 16, fontWeight: '800' as const },
};

export const borderRadius = {
  sm:   6,
  md:   10,
  lg:   14,
  xl:   18,
  xxl:  26,
  full: 999,
};

export const shadow = {
  light: {
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  medium: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.10,
    shadowRadius: 14,
    elevation: 5,
  },
  strong: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
    elevation: 8,
  },
  header: {
    shadowColor: '#1E1B4B',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
};
