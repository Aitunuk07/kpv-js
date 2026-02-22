import { Image } from 'expo-image';
import { Button, Platform, StyleSheet, View } from 'react-native';
import { HelloWave } from './hello-wave';
import ParallaxScrollView from './parallax-scroll-view';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

export default function ProfileCard() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('../assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>

      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome!</ThemedText>

        <HelloWave />

        <Button
          title="Aitunuk"
          onPress={() => alert('Здравствуйте!')}
        />

      </ThemedView>

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },

  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});