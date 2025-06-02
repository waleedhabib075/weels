import React, { useState } from 'react';
import { View, Text, FlatList, Image, TextInput, TouchableOpacity, StyleSheet, ViewStyle, Platform, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { useTheme, createThemedStyles } from '../../hooks/useTheme';
import { cars } from '../../constants/cars';
import { getFontStyle } from '@/utils/fontHelper';

export default function SavedCarsScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('saved');
  const { theme } = useTheme();
  const styles = useStyles();

  const filteredCars = cars.filter(car =>
    car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    car.manufacturer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Fixed header section */}
      <View style={styles.headerContainer}>
        <View style={styles.topContainer}>
          <View>
            <Text style={styles.headerText}>Hey John!</Text>
          </View>
          <Ionicons 
            name="heart-outline" 
            size={20} 
          />
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color={theme.colors.text.light} />
          <TextInput 
            placeholder="Search..." 
            style={styles.searchInput} 
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={theme.colors.text.light}
          />
          <TouchableOpacity 
            onPress={() => router.push('/filters')}
          >
            <Ionicons name="filter-outline" size={20} color={theme.colors.text.light} />
          </TouchableOpacity>
        </View>

        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'saved' && styles.activeTab]} 
            onPress={() => setActiveTab('saved')}
          >
            <Text style={[styles.tabText, activeTab === 'saved' && styles.activeTabText]}>Saved Searches</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'new' && styles.activeTab]} 
            onPress={() => setActiveTab('new')}
          >
            <Text style={[styles.tabText, activeTab === 'new' && styles.activeTabText]}>New Searches</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Scrollable content */}
      <FlatList
        data={filteredCars}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card as ViewStyle}
            onPress={() => router.push('/carDetails')}
          >
            <View style={styles.details}>
              <Text style={styles.carName}>{item.name}</Text>
              <Text style={styles.carInfo}>Made: {item.manufacturer}</Text>
            </View>

            <View style={styles.priceCont}>
              <Text style={styles.carName}>$220,000</Text>
            </View>
            <Image             
              source={require('../../assets/images/porshe.png')}
              style={styles.image} 
            />
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const useStyles = createThemedStyles((theme) => {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    headerContainer: {
      paddingHorizontal: theme.spacing.screenPadding,
      paddingTop: 30,
      backgroundColor: theme.colors.background,
    },
    topContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: theme.spacing.md,
    },
    headerText: {
      fontSize: theme.typography.fontSize.xl,
      ...getFontStyle('Montserrat', '600'),
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: Platform.OS === 'android' ? 0 : theme.spacing.sm,
      marginBottom: theme.spacing.md,
      shadowColor: theme.shadows.sm.shadowColor,
      shadowOffset: theme.shadows.sm.shadowOffset,
      shadowOpacity: theme.shadows.sm.shadowOpacity,
      shadowRadius: theme.shadows.sm.shadowRadius,
    },
    searchInput: {
      flex: 1,
      marginLeft: theme.spacing.sm,
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text.primary,
      ...getFontStyle('Montserrat', '400'),
    },
    tabContainer: {
      flexDirection: 'row',
      marginBottom: theme.spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    tab: {
      flex: 1,
      paddingVertical: theme.spacing.sm,
      alignItems: 'center',
    },
    activeTab: {
      borderBottomWidth: 2,
      borderBottomColor: theme.colors.primary,
    },
    tabText: {
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text.secondary,
      ...getFontStyle('Montserrat', '400'),
    },
    activeTabText: {
      color: theme.colors.primary,
      ...getFontStyle('Montserrat', '600'),
    },
    card: {
      flexDirection: 'row',
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.xs,
      marginBottom: theme.spacing.sm,
      alignItems: 'center',
      width: '100%' as const,
      position: 'relative',
      height: 110,
      shadowColor: theme.shadows.sm.shadowColor,
      shadowOffset: theme.shadows.sm.shadowOffset,
      shadowOpacity: theme.shadows.sm.shadowOpacity,
      shadowRadius: theme.shadows.sm.shadowRadius,
      elevation: theme.shadows.sm.elevation,
    },
    image: {
      position: 'absolute',
      bottom: 5,
      right: 10,
      width: 150,
      height: 80,
    },
    details: {
      flex: 1,
      justifyContent: 'space-between',
      top: theme.spacing.md,
      left: theme.spacing.md,
      position: 'absolute'
    },
    priceCont: {
      flex: 1,
      bottom: theme.spacing.md,
      left: theme.spacing.md,
      position: 'absolute'
    },
    carName: {
      fontSize: theme.typography.fontSize.lg,
      ...getFontStyle('Montserrat', '500'),
      color: theme.colors.text.primary,
    },
    carInfo: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.text.secondary,
      ...getFontStyle('Montserrat', '400'),
    },
    listContent: {
      paddingHorizontal: theme.spacing.screenPadding,
      paddingBottom: theme.spacing.md,
    },
  });

  return styles;
});