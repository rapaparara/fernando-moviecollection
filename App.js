import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './src/screen/HomeScreen'
import TryCodeScreen from './src/screen/TryCodeScreen'

const App = () => {
    return (
        <SafeAreaProvider>
              <HomeScreen/>
        </SafeAreaProvider>
    )
}

export default App