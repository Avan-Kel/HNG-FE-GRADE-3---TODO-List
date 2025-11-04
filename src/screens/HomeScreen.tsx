import React from 'react';
import { ImageBackground, Text } from 'react-native';
import styled, { useTheme } from 'styled-components/native';
// import TodoPanel from '../components/TodoPanel';

const Container = styled.View`
  flex: 1;
`;

const Hero = styled(ImageBackground)`
  height: 160px;
  width: 100%;
  justify-content: center;
  align-items: center;
`;

export default function HomeScreen() {
  const theme = useTheme();

  return (
    <Container>
      <Hero source={require('../../assets/hero.jpg')} style={{ resizeMode: 'cover' }}>
        <Text style={{ color: theme.text, fontSize: 26, letterSpacing: 6 }}>TODO</Text>
      </Hero>
      {/* <TodoPanel /> */}
    </Container>
  );
}
