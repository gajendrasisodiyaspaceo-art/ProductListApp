import { StyleSheet } from 'react-native';
import { colors, spacing, borderRadius } from '../../styles/theme';

export default StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm + 2,
    borderRadius: borderRadius.full,
    borderWidth: 0,
    gap: spacing.xs,
    marginRight: spacing.xxl + 10,
  },

  // Variants
  primary: {
    backgroundColor: colors.primary,
  },
  success: {
    backgroundColor: colors.successLight,
  },
  danger: {
    backgroundColor: colors.dangerLight,
  },
  outline: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  ghost: {
    backgroundColor: colors.primaryLight,
  },

  // Text colours
  primaryText:  { color: colors.textInverse },
  successText:  { color: colors.successDark },
  dangerText:   { color: colors.danger },
  outlineText:  { color: colors.textSecondary },
  ghostText:    { color: colors.primary },

  disabled: { opacity: 0.42 },
});
