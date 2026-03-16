import React, { memo } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import Icon from '@react-native-vector-icons/material-icons';
import CustomText from '../../common/CustomText/CustomText';
import LanguageSelector from '../LanguageSelector/LanguageSelector';
import { colors } from '../../styles/theme';
import styles from './Header.styles';

interface HeaderProps {
  itemCount: number;
  isLandscape: boolean;
}

const Header = memo(({ itemCount, isLandscape }: HeaderProps) => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        {/* Left: icon + title */}
        <View>
          <View style={styles.titleRow}>
            <View style={styles.iconBg}>
              <Icon name="storefront" size={20} color={colors.primaryMid} />
            </View>
            <CustomText variant="heading" style={styles.title}>
              {t('header.title')}
            </CustomText>
          </View>
          <CustomText variant="caption" style={styles.subtitle}>
            {t('header.itemCount', { count: itemCount })}
            {'  ·  '}
            {isLandscape ? t('header.landscape') : t('header.portrait')}
          </CustomText>
        </View>

        {/* Right: language selector */}
        <LanguageSelector />
      </View>
    </View>
  );
});

export default Header;
