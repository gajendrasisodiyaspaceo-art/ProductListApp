import { StyleSheet } from 'react-native';
import { colors, spacing, borderRadius } from '../../styles/theme';

export default StyleSheet.create({
  container: {
    paddingHorizontal: spacing.xl,
    paddingTop: 0,
    paddingBottom: spacing.xxl + spacing.xl,  
    backgroundColor: colors.headerBg,
    borderBottomLeftRadius:  borderRadius.xxl + 6,
    borderBottomRightRadius: borderRadius.xxl + 6,
    zIndex: 10,
  
    shadowColor: colors.headerBg,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 10,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xxs + 2,
  },
  iconBg: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.md,
    backgroundColor: 'rgba(139,92,246,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: colors.headerText,
    letterSpacing: -0.5,
  },
  subtitle: {
    color: colors.headerSub,
    marginLeft: 2,
  },
});
