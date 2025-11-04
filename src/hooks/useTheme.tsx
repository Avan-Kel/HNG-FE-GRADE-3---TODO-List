import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';
import { Appearance } from 'react-native';
import { dark, light } from '../styles/theme';

const THEME_KEY = 'todo_theme_pref_v1';

const ThemeContext = createContext({
  themeName: 'light',
  toggle: () => {},
  themeObject: light,
});

export const ThemeProviderLocal = ThemeContext.Provider;

export const useThemeProvider = () => {
  const [themeName, setThemeName] = useState<'light' | 'dark'>(Appearance.getColorScheme() === 'dark' ? 'dark' : 'light');

  useEffect(() => {
    (async () => {
      const stored = await AsyncStorage.getItem(THEME_KEY);
      if (stored === 'light' || stored === 'dark') setThemeName(stored as 'light' | 'dark');
    })();
  }, []);

  const toggle = async () => {
    const next = themeName === 'light' ? 'dark' : 'light';
    setThemeName(next);
    await AsyncStorage.setItem(THEME_KEY, next);
  };

  const themeObject = themeName === 'light' ? light : dark;
  return { themeName, toggle, themeObject } as const;
};

export const useTheme = () => useContext(ThemeContext);
