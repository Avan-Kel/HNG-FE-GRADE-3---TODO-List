import { DefaultTheme } from 'styled-components/native';

export const lightTheme: DefaultTheme = {
  background: '#fff',
  text: '#000',
};

export const darkTheme: DefaultTheme = {
  background: '#000',
  text: '#fff',
};


export const light = {
  name: 'light',
  background: '#F6F8FB',
  heroBg: 'linear-gradient(180deg, #8E7BFF 0%, #B07BFF 100%)',
  card: '#FFFFFF',
  input: '#F1F3F6',
  text: '#111827',
  subdued: '#6B7280',
  accent: '#6B4FFF',
  shadow: 'rgba(16,24,40,0.06)',
  statusBar: 'dark-content',
};

export const dark = {
  name: 'dark',
  background: '#0B0D10',
  heroBg: 'linear-gradient(180deg, #3B1C6D 0%, #6D2D8E 100%)',
  card: '#0E1114',
  input: '#16181B',
  text: '#EEF2FF',
  subdued: '#9AA0A6',
  accent: '#7C66FF',
  shadow: 'rgba(0,0,0,0.6)',
  statusBar: 'light-content',
};