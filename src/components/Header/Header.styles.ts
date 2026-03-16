import { StyleSheet, Platform } from 'react-native';
import { colors, spacing } from '../../styles/theme';

export default StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.headerBg,
    borderBottomWidth: 1,
    borderBottomColor: colors.headerBorder,
    ...Platform.select({
      ios:     { paddingTop: spacing.sm },
      android: { paddingTop: spacing.md },
    }),
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xxs + 1,
  },
  title: {
    color: colors.headerText,
  },
  subtitle: {
    color: colors.headerSub,
  },
});
