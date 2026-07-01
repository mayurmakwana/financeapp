import React from 'react';
import {ScrollView, StyleSheet, ViewStyle} from 'react-native';
import {useTheme} from 'react-native-paper';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

interface Props {
  children: React.ReactNode;
  scrollable?: boolean;
  style?: ViewStyle;
  padded?: boolean;
}

export const ScreenContainer: React.FC<Props> = ({
  children,
  scrollable = true,
  style,
  padded = true,
}) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const content = (
    <ScrollView
      style={[styles.container, {backgroundColor: theme.colors.background}, style]}
      contentContainerStyle={[
        padded && styles.padded,
        {paddingBottom: insets.bottom + 16},
      ]}
      showsVerticalScrollIndicator={false}>
      {children}
    </ScrollView>
  );

  if (!scrollable) {
    return (
      <ScrollView
        scrollEnabled={false}
        style={[styles.container, {backgroundColor: theme.colors.background}, style]}
        contentContainerStyle={[
          padded && styles.padded,
          {paddingBottom: insets.bottom + 16, flex: 1},
        ]}>
        {children}
      </ScrollView>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  container: {flex: 1},
  padded: {padding: 16},
});
