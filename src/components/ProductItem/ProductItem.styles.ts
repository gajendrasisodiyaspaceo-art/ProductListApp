import { StyleSheet, Platform } from 'react-native';
import { colors, spacing, borderRadius, shadow } from '../../styles/theme';

const IMAGE_WIDTH   = 105;
const IMAGE_HEIGHT  = 120;

export default StyleSheet.create({
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'stretch',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    borderWidth: 0,
    ...Platform.select({
      ios:     { ...shadow.medium },
      android: { elevation: shadow.medium.elevation },
    }),
  },
  cardLandscape: {
    minHeight: 130,
  },
  cardSelected: {
    backgroundColor: colors.primaryLight,
  },

  // Left violet stripe shown when selected
  selectedStripe: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: colors.selectedStripe,
    borderTopLeftRadius: borderRadius.xl,
    borderBottomLeftRadius: borderRadius.xl,
    zIndex: 1,
  },

  // Image
  imageWrapper: {
    width: IMAGE_WIDTH,
    height: IMAGE_HEIGHT,
    backgroundColor: colors.borderLight,
    flexShrink: 0,
  },
  imageWrapperLandscape: {
    width: 90,
    height: '100%' as unknown as number,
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

  // Content
  content: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md - 1,
    justifyContent: 'space-between',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.xs,
  },
  title: {
    flex: 1,
    lineHeight: 21,
    color: colors.text,
  },
  price: {
    marginTop: spacing.xs,
    letterSpacing: -0.3,
  },

  // Tags
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  tag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
});
