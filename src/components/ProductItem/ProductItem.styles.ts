import { StyleSheet, Platform } from 'react-native';
import { colors, spacing, borderRadius, shadow } from '../../styles/theme';

export default StyleSheet.create({
  swipeableContainer: {
    flex: 1,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
  },
  swipeableContainerLandscape: {
    // maxWidth: '50%',
  },

  card: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    ...Platform.select({
      ios:     { ...shadow.medium },
      android: { elevation: shadow.medium.elevation },
    }),
  },
  cardLandscape: {},
  cardSelected: {
    backgroundColor: '#FAFAFF',
  },
  selectedStripe: {
    position: 'absolute',
    left: 0, top: 0, bottom: 0,
    width: 4,
    backgroundColor: colors.primary,
    zIndex: 2,
  },
  imageWrapper: {
    width: 110,
    height: 120,
    backgroundColor: colors.borderLight,
    flexShrink: 0,
  },
  imageWrapperLandscape: {
    width: 95,
    height: 110,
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
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm + 2,
    gap: spacing.xs + 1,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.xs,
  },
  title: {
    flex: 1,
    lineHeight: 21,
    color: colors.text,
  },

  priceBadge: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    alignItems: 'center',
    backgroundColor: colors.priceBg,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xxs + 2,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: '#FFEDD5',
    gap: spacing.xxs,
  },
  priceText: {
    color: colors.price,
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: -0.3,
  },

  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  tag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs + 1,
    borderRadius: borderRadius.full,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },

  swipeActionsContainer: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  swipeAction: {
    width: 75,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.xxs,
  },
  editAction: {
    backgroundColor: colors.primary,
  },
  deleteAction: {
    backgroundColor: colors.danger,
  },
  actionText: {
    color: colors.textInverse,
    fontSize: 11,
    fontWeight: '700',
  },
});
