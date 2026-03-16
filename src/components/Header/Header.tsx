import React, { memo } from 'react';
import { View } from 'react-native';
import Icon from '@react-native-vector-icons/material-icons';
import CustomText from '../../common/CustomText/CustomText';
import { colors } from '../../styles/theme';
import styles from './Header.styles';

interface HeaderProps {
  itemCount: number;
  isLandscape: boolean;
}

const Header = memo(({ itemCount, isLandscape }: HeaderProps) => (
  <View style={styles.container}>
    <View style={styles.titleRow}>
      <Icon name="storefront" size={22} color={colors.primary} />
      <CustomText variant="heading" style={styles.title}>
        My Store
      </CustomText>
    </View>
    <CustomText variant="caption">
      {/* {itemCount} item{itemCount !== 1 ? 's' : ''} · {isLandscape ? 'Landscape' : 'Portrait'} */}
      {itemCount} item{itemCount !== 1 ? 's' : ''} 
    </CustomText>
  </View>
));

export default Header;
