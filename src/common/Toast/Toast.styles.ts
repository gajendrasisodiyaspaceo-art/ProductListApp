import { StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, shadow } from '../../styles/theme';

export default StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 36,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm + 4,
    borderRadius: borderRadius.full,
    gap: spacing.sm,
    zIndex: 999,
    ...shadow.strong,
  },
  success: { backgroundColor: '#1A1035' },
  error:   { backgroundColor: '#2D0A0A' },
  info:    { backgroundColor: '#0D1535' },

  successIcon: colors.success as unknown as never,
  errorIcon:   colors.danger  as unknown as never,
  infoIcon:    colors.primary as unknown as never,

  message: {
    color: colors.textInverse,
    flexShrink: 1,
    letterSpacing: 0.2,
  },
});
