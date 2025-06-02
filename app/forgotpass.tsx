import { View, Text, Image, TextInput, TouchableOpacity, Platform, Animated } from 'react-native'
import React, { useRef, useEffect } from 'react'
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { createThemedStyles } from '../hooks/useTheme';
import { StyleSheet } from 'react-native';
import { getFontStyle } from '@/utils/fontHelper';

const forgotpass = () => {
  const styles = useStyles();
  const router = useRouter();
  const cardAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.spring(cardAnim, {
      toValue: 1,
      useNativeDriver: true,
      friction: 6,
    }).start();
  }, []);
  return (
    <LinearGradient
      colors={["#f3f7fa", "#e0e7ef", "#f3f7fa"]}
      style={styles.bg}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <TouchableOpacity style={styles.backButton} activeOpacity={0.7} onPress={() => router.back()}>
        <Text style={styles.backButtonIcon}>{'←'}</Text>
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>
      <View style={styles.logoWrap}>
        <Image source={require('../assets/images/weelzLogo.png')} style={styles.logo} resizeMode="contain" />
      </View>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: cardAnim,
            transform: [
              {
                translateY: cardAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [60, 0],
                }),
              },
            ],
          },
        ]}
      >
        <Text style={styles.title}>Forgot Password</Text>
        <Text style={styles.description}>Enter your email address and we'll send you a link to reset your password.</Text>
        <View style={styles.inputContainer}>
          <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#aaa" />
        </View>
        <TouchableOpacity style={styles.button} activeOpacity={0.85}>
          <Text style={styles.buttonText}>Send Reset Link</Text>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
}


const useStyles = createThemedStyles((theme) => StyleSheet.create({
  bg: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    marginTop: Platform.OS === 'android' ? 50 : 10,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    maxHeight: 40,
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing.lg,
    gap: 5
  },

  logoWrap: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 10,
    borderRadius: 20,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },

  text: {
    fontSize: theme.typography.fontSize.md,
    ...getFontStyle('Montserrat', '600'),
  },
  inputContainer: {
    marginTop: theme.spacing.md,
    width: '100%',
    alignItems: 'center',
  },
  input: {
    borderColor: theme.colors.border,
    borderWidth: 1,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    fontSize: theme.typography.fontSize.md,
    ...getFontStyle('Montserrat', '400'),
    height: 55,
    width: '100%',
    backgroundColor: '#f9f9f9',
  },
  button: {
    marginTop: theme.spacing.md,
    backgroundColor: theme.colors.primary,
    paddingVertical: 16,
    width: '100%',
    borderRadius: 100,
    alignItems: 'center',
    shadowColor: theme.colors.primary,
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: theme.typography.fontSize.lg,
    ...getFontStyle('Montserrat', '700'),
    letterSpacing: 1.2,
  },

  content: {
    width: '90%',
    maxWidth: 400,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 24,
    elevation: 8,
  },
  title: {
    fontSize: theme.typography.fontSize.xxxl,
    ...getFontStyle('Montserrat', '700'),
    lineHeight: 38,
    marginBottom: 8,
    color: theme.colors.primary,
    letterSpacing: 0.5,
  },
  description: {
    fontSize: theme.typography.fontSize.md,
    ...getFontStyle('Montserrat', '400'),
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.md + 6,
    textAlign: 'center',
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'android' ? 48 : 60,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.85)',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
    zIndex: 10,
  },
  backButtonIcon: {
    fontSize: 20,
    marginRight: 4,
    color: '#222',
  },
  backButtonText: {
    fontSize: 16,
    color: '#222',
    ...getFontStyle('Montserrat', '600'),
  },
}))

export default forgotpass