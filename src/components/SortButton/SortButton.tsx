import React, { memo } from 'react';
import { useTranslation } from 'react-i18next';
import Icon from '@react-native-vector-icons/material-icons';
import CustomButton from '../../common/CustomButton/CustomButton';
import { SortState } from '../../types';
import { colors } from '../../styles/theme';

interface SortButtonProps {
  sortState: SortState;
  onPress: () => void;
  dataEmpty?: boolean;
}

const SORT_ICON = {
  none: 'sort',
  asc:  'arrow-upward',
  desc: 'arrow-downward',
} as const;

const SORT_I18N_KEY: Record<SortState, string> = {
  none: 'sort.default',
  asc:  'sort.asc',
  desc: 'sort.desc',
};

const SortButton = memo(({ sortState, onPress,dataEmpty }: SortButtonProps) => {
  const { t } = useTranslation();
  const isActive  = sortState !== 'none';
  const iconColor = isActive ? colors.textInverse : colors.primary;
console.log('check dataEmpty',dataEmpty);

return (
    <CustomButton
    dataEmpty={dataEmpty}
      label={t(SORT_I18N_KEY[sortState])}
      variant={isActive ? 'primary' : 'ghost'}
      onPress={onPress}
      disabled={dataEmpty}
      leftIcon={<Icon name={SORT_ICON[sortState]} size={15} color={iconColor} />}
    />
  );
});

export default SortButton;
