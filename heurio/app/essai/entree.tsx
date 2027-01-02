import '@expo/metro-runtime';
import { ExpoRoot } from 'expo-router';
import { ctx } from 'expo-router/_ctx';
import Head from 'expo-router/head';
import { renderRootComponent } from 'expo-router/build/renderRootComponent';

const linking = { getInitialURL: () => '/' } as object;
function App() {
  return <Head.Provider><ExpoRoot context={ctx} location="/" linking={linking} /></Head.Provider>;
}
renderRootComponent(App);
