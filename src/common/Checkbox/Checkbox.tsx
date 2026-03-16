import React, { memo } from 'react';
import { TouchableOpacity } from 'react-native';
import Icon from '@react-native-vector-icons/material-icons';
import { colors } from '../../styles/theme';
import styles from './Checkbox.styles';

interface CheckboxProps {
  checked: boolean;
  onToggle: () => void;
  size?: number;
}

const Checkbox = memo(({ checked, onToggle, size = 24 }: CheckboxProps) => (
  <TouchableOpacity
    onPress={onToggle}
    style={styles.container}
    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
    activeOpacity={0.7}
  >
    <Icon
      name={checked ? 'check-box' : 'check-box-outline-blank'}
      size={size}
      color={checked ? colors.primary : colors.checkboxBorder}
    />
  </TouchableOpacity>
));

export default Checkbox;
