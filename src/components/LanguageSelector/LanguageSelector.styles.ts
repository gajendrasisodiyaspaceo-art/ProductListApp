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
    borderColor: colors.headerBorder,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  btnActive: {
    borderColor: colors.primaryMid,
    backgroundColor: 'rgba(139,92,246,0.25)',
  },
  flag: {
    fontSize: 15,
  },
  label: {
    color: 'rgba(255,255,255,0.6)',
    fontWeight: '600',
    fontSize: 11,
  },
  labelActive: {
    color: colors.textInverse,
  },
  rtlBadge: {
    fontSize: 8,
    fontWeight: '800',
    color: colors.warning,
    backgroundColor: 'rgba(245,158,11,0.2)',
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 3,
    overflow: 'hidden',
    letterSpacing: 0.3,
  },
});
