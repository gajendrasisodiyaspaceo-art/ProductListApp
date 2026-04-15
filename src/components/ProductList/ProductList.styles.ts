import { StyleSheet } from 'react-native';
import { spacing, colors } from '../../styles/theme';

export default StyleSheet.create({
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxxl + 8,
    gap: spacing.md,
  },
  listContentEmpty: {
    flexGrow: 1,
  },
  columnWrapper: {
    gap: spacing.md,
    marginHorizontal: spacing.md ,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
    gap: spacing.md,
  },
  emptyText: {
    color: colors.textMuted,
    textAlign: 'center',
    paddingHorizontal: spacing.xxxl,
  },
});
