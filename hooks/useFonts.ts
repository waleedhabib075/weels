// File: app/hooks/useFonts.js

import * as Font from 'expo-font';
import { useEffect, useState } from 'react';

export default function useFonts() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    async function loadFonts() {
      try {
        await Font.loadAsync({
          'Montserrat': require('../assets/fonts/Montserrat-Regular.ttf'),
          'Montserrat-Regular': require('../assets/fonts/Montserrat-Regular.ttf'),
          'Montserrat-Medium': require('../assets/fonts/Montserrat-Medium.ttf'),
          'Montserrat-SemiBold': require('../assets/fonts/Montserrat-SemiBold.ttf'),
          'Montserrat-Bold': require('../assets/fonts/Montserrat-Bold.ttf'),
          'Utendo-Regular': require('../assets/fonts/Utendo-Regular.ttf'),
          'Utendo-Bold': require('../assets/fonts/Utendo-Bold.ttf'),
          // Add more font variants as needed
        });
        setFontsLoaded(true);
      } catch (e) {
        console.warn('Error loading fonts:', e);
        // Fallback to system fonts if loading fails
        setFontsLoaded(true);
      }
    }

    loadFonts();
  }, []);

  return { fontsLoaded };
}