import { StyleSheet, Platform } from 'react-native';
import { colors, spacing, borderRadius, shadow } from '../../styles/theme';

export default StyleSheet.create({
  wrapper: {
    marginHorizontal: spacing.xl,
    marginTop: -(spacing.xxl + spacing.sm),   
    marginBottom: spacing.sm,
    zIndex: 20,
    ...Platform.select({
      android: { elevation: 12 },
    }),
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.lg,
    height: 52,
    ...Platform.select({
      ios:     { ...shadow.medium },
      android: { elevation: 12 },
    }),
  },
  icon: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    paddingVertical: 0,
    letterSpacing: 0.1,
  },
  clearBtn: {
    padding: spacing.xs,
    marginLeft: spacing.xs,
    backgroundColor: colors.borderLight,
    borderRadius: borderRadius.full,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
