// utils/fontHelper.ts
import { Platform, TextStyle } from 'react-native';

type FontWeight = 
  | 'normal' | 'bold' | '100' | '200' | '300' | '400' 
  | '500' | '600' | '700' | '800' | '900' 
  | 'semibold' | 'medium' | 'light' | 'thin' | 'black';

/**
 * Helper function to handle cross-platform font styling with platform-specific weight adjustments
 * iOS will always use one weight heavier than Android
 * 
 * @param {string} fontFamily - Base font family name
 * @param {FontWeight} fontWeight - Font weight (for Android)
 * @returns {TextStyle} - Platform specific font styling
 */
export const getFontStyle = (fontFamily = 'Montserrat', fontWeight: FontWeight = 'normal'): TextStyle => {
  if (Platform.OS === 'ios') {
    // For iOS, use one weight heavier
    let iosWeight: TextStyle['fontWeight'];
    
    switch(fontWeight) {
      case 'thin':
        iosWeight = 'light';
        break;
      case 'light':
        iosWeight = 'normal';
        break;
      case 'normal':
        iosWeight = 'medium';
        break;
      case 'medium':
        iosWeight = 'semibold';
        break;
      case 'semibold':
        iosWeight = 'bold';
        break;
      case 'bold':
        iosWeight = 'black';
        break;
      case 'black':
        iosWeight = '900'; // Heaviest possible
        break;
      // Numeric weights
      case '100':
        iosWeight = '100';
        break;
      case '200':
        iosWeight = '200';
        break;
      case '300':
        iosWeight = '300';
        break;
      case '400':
        iosWeight = '400';
        break;
      case '500':
        iosWeight = '500';
        break;
      case '600':
        iosWeight = '600';
        break;
      case '700':
        iosWeight = '700';
        break;
      case '800':
        iosWeight = '800';
        break;
      case '900':
        iosWeight = '900'; // Already at max
        break;
      default:
        iosWeight = 'normal';
    }
    
    return {
      fontFamily,
      fontWeight: iosWeight,
    };
  }

  // On Android, use specific font files for each weight
  let androidFontFamily: string;
  
  switch(fontWeight) {
    case 'black':
    case '900':
      androidFontFamily = 'Montserrat-Black';
      break;
    case 'bold':
    case '700':
    case '800':
      androidFontFamily = 'Montserrat-Bold';
      break;
    case '600':
    case 'semibold':
      androidFontFamily = 'Montserrat-SemiBold';
      break;
    case '500':
    case 'medium':
      androidFontFamily = 'Montserrat-Medium';
      break;
    case '300':
    case 'light':
      androidFontFamily = 'Montserrat-Light';
      break;
    case '200':
    case '100':
    case 'thin':
      androidFontFamily = 'Montserrat-Thin';
      break;
    case '400':
    case 'normal':
    default:
      androidFontFamily = 'Montserrat-Regular';
  }

  // Only set fontFamily on Android, not fontWeight
  return {
    fontFamily: androidFontFamily
  };
};