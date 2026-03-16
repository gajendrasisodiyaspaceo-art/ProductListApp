import { StyleSheet } from 'react-native';
import { spacing, colors } from '../../styles/theme';

export default StyleSheet.create({
  listContent: {
    paddingHorizontal: spacing.md + 2,
    paddingBottom: spacing.xxxl,
    gap: spacing.sm + 2,
  },
  listContentEmpty: {
    flexGrow: 1,
  },
  columnWrapper: {
    gap: spacing.sm + 2,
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
