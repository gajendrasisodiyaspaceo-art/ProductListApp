import React, { memo } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import Icon from '@react-native-vector-icons/material-icons';
import CustomText from '../../common/CustomText/CustomText';
import LanguageSelector from '../LanguageSelector/LanguageSelector';
import { colors, spacing } from '../../styles/theme';
import styles from './Header.styles';

interface HeaderProps {
  itemCount: number;
  isLandscape: boolean;
}

const Header = memo(({ itemCount, isLandscape }: HeaderProps) => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing.md }]}>
      <View style={styles.topRow}>
        <View>
          <View style={styles.titleRow}>
            <View style={styles.iconBg}>
              <Icon name="storefront" size={20} color={colors.primaryMid} />
            </View>
            <CustomText variant="heading" style={styles.title}>
              {t('header.title')}
            </CustomText>
          </View>
         
        </View>

        <LanguageSelector />
      </View>
    </View>
  );
});

export default Header;
