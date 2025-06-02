import React, { useState, useEffect, useRef } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  Image, 
  TouchableOpacity, 
  SafeAreaView, 
  ScrollView, 
  StatusBar,
  Animated, 
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { useTheme, createThemedStyles } from '../../hooks/useTheme';
import { getFontStyle } from '@/utils/fontHelper';

export default function EditProfileScreen() {
  const [username, setUsername] = useState('yANCHUI');
  const [email, setEmail] = useState('yanchui@gmail.com');
  const [phone, setPhone] = useState('+14987589909');
  const [password, setPassword] = useState('evFTpyVVCd');
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const { theme } = useTheme();
  const styles = useStyles();
  const router = useRouter();

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: theme.animation.normal,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <TouchableOpacity style={styles.shareButton}>
          <Ionicons name="share-social-outline" size={24}/>
        </TouchableOpacity>
      </View>

      {/* Profile Picture */}
      <View style={styles.editProfileImageSection}>
        <View style={styles.profileImageContainer}>
          {/* You can uncomment this and add your placeholder image */}
          {/* <Image 
            source={require('../assets/images/profile-placeholder.jpg')} 
            style={styles.profileImage}
          /> */}
        </View>
        <TouchableOpacity>
          <Text style={styles.changePictureText}>Change Picture</Text>
        </TouchableOpacity>
      </View>

      {/* Form Fields */}
      <Animated.ScrollView 
        style={[styles.formContainer, { opacity: fadeAnim }]}
        contentContainerStyle={styles.formContentContainer}
      >
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Username</Text>
          <TextInput
            style={styles.input}
            value={username}
            onChangeText={setUsername}
            placeholder="Username"
            placeholderTextColor={theme.colors.text.light}
          />
        </View>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email Id</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor={theme.colors.text.light}
          />
        </View>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="Phone Number"
            keyboardType="phone-pad"
            placeholderTextColor={theme.colors.text.light}
          />
        </View>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            secureTextEntry
            placeholderTextColor={theme.colors.text.light}
          />
        </View>
        
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Update</Text>
        </TouchableOpacity>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    marginTop: Platform.OS === 'android' ? 30 : 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 15,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    ...getFontStyle('Montserrat', '500'),
    fontSize: theme.typography.fontSize.lg,
  },
  shareButton: {
    padding: 5,
  },
  editProfileImageSection: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  profileImageContainer: {
    width: 120,
    height: 120,
    borderRadius: theme.borderRadius.full,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: 'white',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  changePictureText: {
    marginTop: 10,
    fontSize: theme.typography.fontSize.md,
    ...getFontStyle('Montserrat', '500'),
  },
  formContainer: {
    flex: 1,
    padding: theme.spacing.lg,
  },
  formContentContainer: {
    paddingBottom: theme.spacing.xl,
  },
  inputContainer: {
    width: "100%",
    marginBottom: theme.spacing.lg,
  },
  label: {
    ...getFontStyle('Montserrat', '400'),
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.secondary,
    marginBottom: 5,
  },
  input: {
    width: "100%",
    height: 45,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.lg,
    backgroundColor: 'white',
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.primary,
    ...getFontStyle('Montserrat', '400'),
  },
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.components.button.paddingHorizontal,
    height: theme.components.button.height,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  buttonText: {
    color: theme.colors.text.inverse,
    fontSize: theme.typography.fontSize.md,
    ...getFontStyle('Montserrat', '600'),
  },
}));