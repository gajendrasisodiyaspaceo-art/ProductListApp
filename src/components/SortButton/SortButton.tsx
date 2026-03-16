import React, { memo } from 'react';
import Icon from '@react-native-vector-icons/material-icons';
import CustomButton from '../../common/CustomButton/CustomButton';
import { SortState } from '../../types';
import { SORT_LABEL } from '../../utils/sortUtils';
import { colors } from '../../styles/theme';

interface SortButtonProps {
  sortState: SortState;
  onPress: () => void;
}

const SORT_ICON: Record<SortState, string> = {
  none: 'sort',
  asc:  'arrow-upward',
  desc: 'arrow-downward',
};

const SortButton = memo(({ sortState, onPress }: SortButtonProps) => {
  const isActive = sortState !== 'none';
  const iconColor = isActive ? colors.textInverse : colors.primary;

  return (
    <CustomButton
      label={SORT_LABEL[sortState]}
      variant={isActive ? 'primary' : 'ghost'}
      onPress={onPress}
      leftIcon={<Icon name={SORT_ICON[sortState]} size={15} color={iconColor} />}
    />
  );
});

export default SortButton;
