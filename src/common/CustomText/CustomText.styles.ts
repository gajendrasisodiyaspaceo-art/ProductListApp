import { StyleSheet } from 'react-native';
import { colors, typography } from '../../styles/theme';

export default StyleSheet.create({
  heading:     { ...typography.heading,     color: colors.text },
  subheading:  { ...typography.subheading,  color: colors.text },
  body:        { ...typography.body,        color: colors.text },
  bodyBold:    { ...typography.bodyBold,    color: colors.text },
  caption:     { ...typography.caption,     color: colors.textSecondary },
  captionBold: { ...typography.captionBold, color: colors.text },
  small:       { ...typography.small,       color: colors.textMuted },
  tag:         { ...typography.tag,         color: colors.textTag, textTransform: 'uppercase', letterSpacing: 0.4 },
  price:       { ...typography.price,       color: colors.price },
});
