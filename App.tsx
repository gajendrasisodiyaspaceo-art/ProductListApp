import React, { useEffect, useState } from 'react';
import { I18nextProvider } from 'react-i18next';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import i18n from './src/i18n';
import { loadSavedLanguage } from './src/hooks/useAppLanguage';
import { HomeScreen } from './src/screens';
import { colors } from './src/styles/theme';

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    loadSavedLanguage().finally(() => setReady(true));
  }, []);

  if (!ready) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <I18nextProvider i18n={i18n}>
      <HomeScreen />
    </I18nextProvider>
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
});
