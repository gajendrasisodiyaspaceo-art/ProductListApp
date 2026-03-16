// ─── Global Theme ─────────────────────────────────────────────────────────────

export const colors = {
  // Brand
  primary:       '#6366F1',
  primaryLight:  '#F5F5FF',
  primaryDark:   '#4F46E5',

  // Semantic
  success:       '#10B981',
  successLight:  '#ECFDF5',
  successDark:   '#059669',
  danger:        '#EF4444',
  dangerLight:   '#FFF5F5',
  dangerBorder:  '#F87171',
  warning:       '#F59E0B',
  warningLight:  '#FFF7ED',

  // Surface
  background:    '#F8F9FA',
  surface:       '#FFFFFF',
  border:        '#EAECEF',
  borderLight:   '#DDE2E8',
  borderMuted:   '#E2E8F0',

  // Text
  text:          '#1A1D23',
  textSecondary: '#6B7684',
  textMuted:     '#9CA3AF',
  textPlaceholder: '#AAB4BD',
  textTag:       '#4B5563',
  textInverse:   '#FFFFFF',

  // Misc
  checkboxBorder: '#CBD5E1',
  chipSearch:    '#EEF2FF',
  chipWarn:      '#FFF7ED',
  chipText:      '#4B5563',
  overlay:       'rgba(0,0,0,0.04)',
};

export const spacing = {
  xxs: 2,
  xs:  4,
  sm:  8,
  md:  12,
  lg:  16,
  xl:  20,
  xxl: 24,
  xxxl: 32,
};

export const typography = {
  heading:    { fontSize: 22, fontWeight: '700' as const, letterSpacing: -0.3 },
  subheading: { fontSize: 18, fontWeight: '600' as const },
  body:       { fontSize: 15, fontWeight: '400' as const },
  bodyBold:   { fontSize: 15, fontWeight: '600' as const },
  caption:    { fontSize: 13, fontWeight: '500' as const },
  captionBold:{ fontSize: 13, fontWeight: '600' as const },
  small:      { fontSize: 12, fontWeight: '500' as const },
  tag:        { fontSize: 11, fontWeight: '600' as const },
  price:      { fontSize: 16, fontWeight: '700' as const },
};

export const borderRadius = {
  sm:  6,
  md:  10,
  lg:  12,
  xl:  14,
  full: 999,
};

export const shadow = {
  light: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
};
