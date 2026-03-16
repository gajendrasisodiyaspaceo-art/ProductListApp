import { StyleSheet } from 'react-native';
import { colors, spacing, borderRadius } from '../../styles/theme';

export default StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  chip: {
    marginHorizontal: spacing.md + 2,
    marginBottom: spacing.sm,
    backgroundColor: colors.chipSearch,
    borderRadius: borderRadius.sm + 2,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 1,
  },
  chipWarn: {
    backgroundColor: colors.chipWarn,
  },
  chipText: {
    color: colors.chipText,
  },
});
