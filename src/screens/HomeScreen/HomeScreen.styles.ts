import { StyleSheet } from 'react-native';
import { colors, spacing, borderRadius } from '../../styles/theme';

export default StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  chip: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    backgroundColor: colors.chipSearch,
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 1,
    alignSelf: 'flex-start',
  },
  chipWarn: {
    backgroundColor: colors.warningLight,
  },
  chipText: {
    color: colors.chipText,
    fontWeight: '600',
  },
});
