import { StyleSheet } from 'react-native';
import { colors, spacing, borderRadius } from '../../styles/theme';

export default StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs + 1,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs + 1,
    borderRadius: borderRadius.full,
    borderWidth: 1.5,
    borderColor: colors.primaryMid,
    backgroundColor: 'rgba(139,92,246,0.25)',
  },
  flag: {
    fontSize: 15,
  },
  label: {
    color: colors.textInverse,
    fontWeight: '600',
    fontSize: 11,
  },
});
