import React, { memo } from 'react';
import { View, TouchableOpacity } from 'react-native';
import CustomText from '../../common/CustomText/CustomText';
import useAppLanguage from '../../hooks/useAppLanguage';
import { LANGUAGES, LanguageCode } from '../../i18n';
import styles from './LanguageSelector.styles';

const LanguageSelector = memo(() => {
  const { currentLang, changeLanguage } = useAppLanguage();

  // Show language switch 
  const otherCode: LanguageCode = currentLang === 'en' ? 'ar' : 'en';
  const { flag, label } = LANGUAGES[otherCode];

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.btn}
        onPress={() => changeLanguage(otherCode)}
        activeOpacity={0.75}
      >
        <CustomText style={styles.flag}>{flag}</CustomText>
        <CustomText variant="small" style={styles.label}>
          {label}
        </CustomText>
      </TouchableOpacity>
    </View>
  );
});

export default LanguageSelector;
