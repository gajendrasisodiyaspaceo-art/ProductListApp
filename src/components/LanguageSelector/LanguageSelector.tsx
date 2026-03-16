import React, { memo } from 'react';
import { View, TouchableOpacity } from 'react-native';
import CustomText from '../../common/CustomText/CustomText';
import useAppLanguage from '../../hooks/useAppLanguage';
import { LANGUAGES, LanguageCode } from '../../i18n';
import styles from './LanguageSelector.styles';

const LanguageSelector = memo(() => {
  const { currentLang, changeLanguage } = useAppLanguage();

  return (
    <View style={styles.container}>
      {(Object.keys(LANGUAGES) as LanguageCode[]).map(code => {
        const { flag, isRTL } = LANGUAGES[code];
        const isActive = currentLang === code;

        return (
          <TouchableOpacity
            key={code}
            style={[styles.btn, isActive && styles.btnActive]}
            onPress={() => changeLanguage(code)}
            activeOpacity={0.75}
          >
            <CustomText style={styles.flag}>{flag}</CustomText>
            <CustomText
              variant="small"
              style={[styles.label, isActive && styles.labelActive]}
            >
              {code.toUpperCase()}
            </CustomText>
            {isRTL && (
              <CustomText style={styles.rtlBadge}>RTL</CustomText>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
});

export default LanguageSelector;
