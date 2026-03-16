import { StyleSheet, Platform } from 'react-native';
import { colors, spacing, borderRadius, shadow } from '../../styles/theme';

export default StyleSheet.create({
  wrapper: {
    marginHorizontal: spacing.xl,
    marginBottom: spacing.sm,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    gap: spacing.sm,
    ...Platform.select({
      ios:     { ...shadow.light },
      android: { elevation: 3 },
    }),
  },
  rightGroup: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'flex-end',
    gap: spacing.sm,
  },
});
