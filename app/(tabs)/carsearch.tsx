import { StyleSheet, Text, View, TouchableOpacity, Dimensions, SafeAreaView } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router';
import CustomBottomNavigation from '../components/customBottomNavigation';
import { useTheme } from '@/hooks/useTheme';

const theme = {
  spacing: {
    sm: 8,
    md: 16,
    lg: 24,
    screenPadding: 20,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
  },
  colors: {
    primary: '#2C4EEE',
    secondary: '#6c757d',
  },
};

const { width } = Dimensions.get('window');

export default function CarSearch() {
  const router = useRouter();
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: '#fff',
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 8,
      borderBottomWidth: 1,
      borderBottomColor: '#f0f0f0',
    },
    backButton: {
      padding: 8,
      width: 40,
    },
    backButtonText: {
      fontSize: 28,
      color: theme.colors.primary,
      lineHeight: 30,
    },
    headerRight: {
      width: 40, // Same as back button for balance
    },
    container: {
      flex: 1,
      backgroundColor: '#fff',
      padding: 20,
    },
    contentContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingBottom: 40,
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      fontFamily: 'Poppins-Bold',
    color: '#2C4EEE',
      marginBottom: 40,
      textAlign: 'center',
    },
    buttonsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      maxWidth: 400,
      gap: 16,
    },
    buttonSpacer: {
      height: 20,
    },
    supportButton: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: theme.spacing.sm,
      paddingHorizontal: theme.spacing.screenPadding,
      borderRadius: theme.borderRadius.md,
      backgroundColor: theme.colors.primary,
      minWidth: 120,
    },
    buttonText: {
      color: 'white',
      fontSize: 16,
      fontWeight: '600',
      fontFamily: 'Poppins-SemiBold',
    },
  });

  const handleBack = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        {/* <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity> */}
        <View style={styles.headerRight} />
      </View>
      <View style={styles.container}>
        <View style={styles.contentContainer}>
          <Text style={styles.title}>Car Search</Text>
          <View style={styles.buttonsContainer}>
            <TouchableOpacity 
              style={styles.supportButton}
              onPress={() => router.push('/search')}
            >
              <Text style={styles.buttonText}>Search for Cars</Text>
            </TouchableOpacity>
            
            <View style={styles.buttonSpacer} />
            
            <TouchableOpacity 
              style={styles.supportButton}
              onPress={() => router.push('/deals')}
            >
              <Text style={styles.buttonText}>Deals</Text>
            </TouchableOpacity>
          </View>
        </View>
        <CustomBottomNavigation />
      </View>
    </SafeAreaView>
  )
}