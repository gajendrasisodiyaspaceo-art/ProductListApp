import { StyleSheet, Platform } from 'react-native';
import { colors, spacing, borderRadius, typography, shadow } from '../../styles/theme';

export default StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },

  backButton: {
    position: 'absolute',
    top: spacing.xl + 40,
    left: spacing.lg,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: { ...shadow.medium },
      android: { elevation: shadow.medium.elevation },
    }),
  },

  imageContainer: {
    width: '100%',
    height: 320,
    backgroundColor: colors.borderLight,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageFallback: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.borderLight,
  },

  content: {
    flex: 1,
    backgroundColor: colors.surface,
    borderTopLeftRadius: borderRadius.xxl,
    borderTopRightRadius: borderRadius.xxl,
    marginTop: -24,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xxxl,
    ...Platform.select({
      ios: { ...shadow.strong },
      android: { elevation: shadow.strong.elevation },
    }),
  },

  title: {
    ...typography.heading,
    color: colors.text,
    marginBottom: spacing.md,
  },

  priceBadge: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    alignItems: 'center',
    backgroundColor: colors.priceBg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: '#FFEDD5',
    marginBottom: spacing.lg,
  },
  priceText: {
    color: colors.price,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.3,
  },

  sectionTitle: {
    ...typography.captionBold,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: spacing.sm,
  },

  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.xxl,
  },
  tag: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: borderRadius.full,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },

  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  detailLabel: {
    ...typography.caption,
    color: colors.textMuted,
    width: 80,
  },
  detailValue: {
    ...typography.bodyBold,
    color: colors.text,
    flex: 1,
  },
});
