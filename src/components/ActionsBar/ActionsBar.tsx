import React, { memo } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import Icon from '@react-native-vector-icons/material-icons';
import CustomButton from '../../common/CustomButton/CustomButton';
import SortButton from '../SortButton/SortButton';
import { SortState } from '../../types';
import { colors } from '../../styles/theme';
import styles from './ActionsBar.styles';

interface ActionsBarProps {
  sortState:        SortState;
  onSort:           () => void;
  selectedCount:    number;
  allSelected:      boolean;
  hasItems:         boolean;
  onSelectAll:      () => void;
  onDeleteSelected: () => void;
}

const ActionsBar = memo(({
  sortState, onSort,
  selectedCount, allSelected, hasItems,
  onSelectAll, onDeleteSelected,
}: ActionsBarProps) => {
  const { t } = useTranslation();

  const deleteLabel = selectedCount > 0
    ? t('actions.deleteCount', { count: selectedCount })
    : t('actions.delete');

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <SortButton sortState={sortState} onPress={onSort} />

        <View style={styles.rightGroup}>
          <CustomButton
            label={allSelected ? t('actions.deselectAll') : t('actions.selectAll')}
            variant={allSelected ? 'success' : 'outline'}
            onPress={onSelectAll}
            disabled={!hasItems}
            leftIcon={
              <Icon
                name={allSelected ? 'deselect' : 'select-all'}
                size={14}
                color={allSelected ? colors.successDark : colors.textSecondary}
              />
            }
          />
          <CustomButton
            label={deleteLabel}
            variant="danger"
            onPress={onDeleteSelected}
            disabled={selectedCount === 0}
            leftIcon={<Icon name="delete" size={14} color={colors.danger} />}
          />
        </View>
      </View>
    </View>
  );
});

export default ActionsBar;
