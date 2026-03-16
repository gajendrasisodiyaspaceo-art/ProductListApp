import { StyleSheet, Platform } from 'react-native';
import { colors, spacing, borderRadius, shadow } from '../../styles/theme';

export default StyleSheet.create({
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    padding: spacing.md + 2,
    borderWidth: 1.5,
    borderColor: colors.border,
    ...Platform.select({
      ios:     { ...shadow.medium },
      android: { elevation: shadow.medium.elevation },
    }),
  },
  cardLandscape: {
    minHeight: 120,
  },
  cardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },

  content: {
    flex: 1,
    marginLeft: spacing.sm + 2,
  },
  title: {
    marginBottom: spacing.xs,
    lineHeight: 20,
  },
  price: {
    marginBottom: spacing.sm,
  },

  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs + 1,
  },
  tag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs + 1,
    borderRadius: borderRadius.sm,
  },
});
