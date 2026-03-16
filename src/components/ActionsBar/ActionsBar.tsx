import React, { memo } from 'react';
import { View } from 'react-native';
import Icon from '@react-native-vector-icons/material-icons';
import CustomButton from '../../common/CustomButton/CustomButton';
import SortButton from '../SortButton/SortButton';
import { SortState } from '../../types';
import { colors } from '../../styles/theme';
import styles from './ActionsBar.styles';

interface ActionsBarProps {
  sortState: SortState;
  onSort: () => void;
  selectedCount: number;
  allSelected: boolean;
  hasItems: boolean;
  onSelectAll: () => void;
  onDeleteSelected: () => void;
}

const ActionsBar = memo(({
  sortState,
  onSort,
  selectedCount,
  allSelected,
  hasItems,
  onSelectAll,
  onDeleteSelected,
}: ActionsBarProps) => (
  <View style={styles.container}>
    <SortButton sortState={sortState} onPress={onSort} />

    <View style={styles.rightGroup}>
      {/* Select / Deselect All */}
      <CustomButton
        label={allSelected ? 'Deselect All' : 'Select All'}
        variant={allSelected ? 'success' : 'outline'}
        onPress={onSelectAll}
        disabled={!hasItems}
        leftIcon={
          <Icon
            name={allSelected ? 'deselect' : 'select-all'}
            size={15}
            color={allSelected ? colors.successDark : colors.textSecondary}
          />
        }
      />

      {/* Delete Selected */}
      <CustomButton
        label={selectedCount > 0 ? `Delete (${selectedCount})` : 'Delete'}
        variant="danger"
        onPress={onDeleteSelected}
        disabled={selectedCount === 0}
        leftIcon={<Icon name="delete" size={15} color={colors.danger} />}
      />
    </View>
  </View>
));

export default ActionsBar;
