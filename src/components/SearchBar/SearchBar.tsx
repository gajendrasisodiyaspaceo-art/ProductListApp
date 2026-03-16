import React, { memo } from 'react';
import { View, TextInput, TouchableOpacity, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';
import Icon from '@react-native-vector-icons/material-icons';
import { colors } from '../../styles/theme';
import styles from './SearchBar.styles';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
}

const SearchBar = memo(({ value, onChangeText }: SearchBarProps) => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Icon name="search" size={20} color={colors.textPlaceholder} style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholder={t('search.placeholder')}
        placeholderTextColor={colors.textPlaceholder}
        value={value}
        onChangeText={onChangeText}
        autoCorrect={false}
        autoCapitalize="none"
        clearButtonMode={Platform.OS === 'ios' ? 'while-editing' : 'never'}
      />
      {value.length > 0 && (
        <TouchableOpacity
          onPress={() => onChangeText('')}
          style={styles.clearBtn}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Icon name="close" size={18} color={colors.textPlaceholder} />
        </TouchableOpacity>
      )}
    </View>
  );
});

export default SearchBar;
