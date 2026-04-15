import { StyleSheet, Platform } from 'react-native';
import { colors, spacing, borderRadius, typography, shadow } from '../../styles/theme';

export default StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },

  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.sm,
    marginTop: spacing.xs,
  },
  sectionLabel: {
    ...typography.captionBold,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },

  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.chipSearch,
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 1,
    gap: spacing.xs,
  },
  chipWarn: {
    backgroundColor: colors.warningLight,
  },
  chipDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
  },
  chipDotWarn: {
    backgroundColor: colors.warning,
  },
  chipText: {
    color: colors.chipText,
    ...typography.small,
    fontWeight: '600',
  },

  tagFilterRow: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.sm,
  },
  tagChip: {
    paddingHorizontal: spacing.md + 2,
    paddingVertical: spacing.xs + 2,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.sm,
  },
  tagChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  tagChipText: {
    ...typography.small,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  tagChipTextActive: {
    color: colors.textInverse,
  },

  bottomBar: {
    position: 'absolute',
    bottom: spacing.xl,
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.md,
    ...Platform.select({
      ios: { ...shadow.strong },
      android: { elevation: 8 },
    }),
  },
  bottomBarClose: {
    padding: spacing.xs,
  },
  bottomBarCount: {
    color: colors.text,
  },
  bottomBarAction: {
    padding: spacing.sm,
  },
});
