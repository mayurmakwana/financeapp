import React, {useState, useCallback} from 'react';
import {StatusBar, ActivityIndicator, View, StyleSheet, AppState as RNAppState} from 'react-native';
import {Provider as PaperProvider} from 'react-native-paper';
import {Provider as ReduxProvider} from 'react-redux';
import {NavigationContainer} from '@react-navigation/native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {store} from './src/redux/store';
import {AppNavigator} from './src/navigation/AppNavigator';
import {AppLockScreen} from './src/components/AppLockScreen';
import {useAppTheme} from './src/hooks/useAppTheme';
import {useHydration} from './src/hooks/useHydration';
import {useAppSelector} from './src/redux/hooks';

const AppContent = () => {
  const {paperTheme, navTheme, isDark} = useAppTheme();
  const isReady = useHydration();
  const security = useAppSelector(s => s.settings.security);
  const [unlocked, setUnlocked] = useState(!security.appLockEnabled);

  React.useEffect(() => {
    if (!security.appLockEnabled) {
      setUnlocked(true);
    }
  }, [security.appLockEnabled]);

  React.useEffect(() => {
    const sub = RNAppState.addEventListener('change', state => {
      if (state === 'background' && security.appLockEnabled) {
        setUnlocked(false);
      }
    });
    return () => sub.remove();
  }, [security.appLockEnabled]);

  const handleUnlock = useCallback(() => setUnlocked(true), []);

  if (!isReady) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (security.appLockEnabled && !unlocked) {
    return (
      <PaperProvider theme={paperTheme}>
        <AppLockScreen onUnlock={handleUnlock} />
      </PaperProvider>
    );
  }

  return (
    <PaperProvider theme={paperTheme}>
      <NavigationContainer theme={navTheme}>
        <StatusBar
          barStyle={isDark ? 'light-content' : 'dark-content'}
          backgroundColor={paperTheme.colors.background}
        />
        <AppNavigator />
      </NavigationContainer>
    </PaperProvider>
  );
};

function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <ReduxProvider store={store}>
          <AppContent />
        </ReduxProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1},
  loading: {flex: 1, justifyContent: 'center', alignItems: 'center'},
});

export default App;
