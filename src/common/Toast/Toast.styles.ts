import { StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, shadow } from '../../styles/theme';

export default StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 32,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 2,
    borderRadius: borderRadius.full,
    gap: spacing.sm,
    zIndex: 999,
    ...shadow.medium,
  },

  success: {
    backgroundColor: '#1A2E22',
  },
  error: {
    backgroundColor: '#2E1A1A',
  },
  info: {
    backgroundColor: '#1A1D2E',
  },

  successIcon: colors.success as unknown as never,
  errorIcon:   colors.danger  as unknown as never,
  infoIcon:    colors.primary as unknown as never,

  message: {
    color: colors.textInverse,
    flexShrink: 1,
  },
});
