import { StyleSheet } from 'react-native';
import { spacing } from '../../styles/theme';

export default StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md + 2,
    paddingBottom: spacing.sm,
    gap: spacing.sm,
  },
  rightGroup: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'flex-end',
    gap: spacing.sm,
  },
});
