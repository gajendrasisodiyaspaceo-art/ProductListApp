import { StyleSheet } from 'react-native';
import { colors, spacing, borderRadius } from '../../styles/theme';

export default StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 1,
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    gap: spacing.xs,
  },

  // Variants
  primary: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  success: {
    backgroundColor: colors.successLight,
    borderColor: colors.success,
  },
  danger: {
    backgroundColor: colors.dangerLight,
    borderColor: colors.dangerBorder,
  },
  outline: {
    backgroundColor: colors.surface,
    borderColor: colors.borderLight,
  },
  ghost: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },

  // Text colours per variant
  primaryText: { color: colors.textInverse },
  successText: { color: colors.successDark },
  dangerText:  { color: colors.danger },
  outlineText: { color: colors.text },
  ghostText:   { color: colors.primary },

  disabled: { opacity: 0.45 },
});
