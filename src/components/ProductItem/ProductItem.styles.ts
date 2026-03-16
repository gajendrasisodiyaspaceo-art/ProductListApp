import { StyleSheet, Platform } from 'react-native';
import { colors, spacing, borderRadius, shadow } from '../../styles/theme';

const IMAGE_WIDTH = 100;
const IMAGE_HEIGHT = 115;

export default StyleSheet.create({
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'stretch',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: colors.border,
    ...Platform.select({
      ios:     { ...shadow.medium },
      android: { elevation: shadow.medium.elevation },
    }),
  },
  cardLandscape: {
    minHeight: 130,
  },
  cardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },

  // Image wrapper — fixed size container
  imageWrapper: {
    width: IMAGE_WIDTH,
    height: IMAGE_HEIGHT,
    backgroundColor: colors.background,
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
    backgroundColor: colors.background,
  },

  // Right side content
  content: {
    flex: 1,
    padding: spacing.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.xs,
    marginBottom: spacing.xs,
  },
  title: {
    flex: 1,
    lineHeight: 20,
  },
  price: {
    marginBottom: spacing.sm,
  },

  // Tags
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs + 1,
  },
  tag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs + 1,
    borderRadius: borderRadius.sm,
  },
});
