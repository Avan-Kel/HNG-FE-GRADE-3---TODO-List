import React from 'react';
import { Switch } from 'react-native';
import { useThemeProvider } from '../hooks/useTheme';

export default function ThemeToggle() {
  const { themeName, toggle } = useThemeProvider();
  return <Switch value={themeName === 'dark'} onValueChange={toggle} />;
}
