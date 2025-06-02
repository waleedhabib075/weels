import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Pressable,
  TextInput,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  FadeIn,
  FadeOut,
  Layout,
} from 'react-native-reanimated';
import { useTheme, createThemedStyles } from '../hooks/useTheme';
import { useCarSearch } from '../context/preferencesContext';
import { cars } from '../constants/cars';
import { filterCars } from '../utils/carFilterUtils';
import { getFontStyle } from '@/utils/fontHelper';

export default function AnswersScreen() {
  const { theme } = useTheme();
  const styles = useStyles();
  const router = useRouter();
  const { filters, updateFilter } = useCarSearch();
  
  const [matchingCars, setMatchingCars] = useState<number>(0);
  const [editingField, setEditingField] = useState<keyof typeof filters | null>(null);

  useEffect(() => {
    const matchedCars = filterCars(cars, filters);
    setMatchingCars(matchedCars.length);
  }, [filters]);

  const handleEditPress = (field: keyof typeof filters) => {
    setEditingField(editingField === field ? null : field);
  };

  const formatFieldName = (field: string): string => {
    return field.charAt(0).toUpperCase() + field.slice(1);
  };

  const displayFilterValue = (field: keyof typeof filters, value: any): string => {
    if (field === 'minPrice' || field === 'maxPrice') {
      return `$${Number(value).toLocaleString()}`;
    }
    if (Array.isArray(value)) {
      return value.join(', ');
    }
    return value;
  };

  const getOptions = (fieldName: string) => {
    switch (fieldName) {
      case 'category':
        return ['SUV', 'Sedan', 'Hatchback', 'Sports Car', 'Muscle Car', 'Truck', 'Luxury', 'Electric', 'Convertible'];
      case 'engine':
        return ['Gas - 4 Cylinder', 'Gas - V6', 'Gas - V8', 'Gas - Turbo/Supercharged', 'Electric', 'Hybrid'];
      case 'transmission':
        return ['Automatic', 'Manual'];
      case 'drivetrain':
        return ['FWD', 'RWD', 'AWD', '4WD'];
      case 'manufacturer':
        return ['Toyota', 'Ford', 'Honda', 'Chevrolet', 'Ferrari', 'Nissan', 'BMW', 'Mercedes-Benz', 'Volkswagen', 'Lamborghini', 'Mazda', 'Rolls-Royce', 'Hyundai', 'Ram', 'Bentley', 'Subaru', 'Kia', 'Tesla'];
      case 'color':
        return ['Red', 'Blue', 'Green', 'Yellow', 'Black', 'White', 'Grey', 'Silver', 'Orange', 'Purple', 'Brown', 'Pink'];
      default:
        return [];
    }
  };

  const renderDropdownEditor = (field: keyof typeof filters) => {
    if (editingField !== field) return null;

    const isMultiSelect = ['category', 'manufacturer', 'engine', 'transmission', 'drivetrain', 'color'].includes(field);
    const isPriceInput = field === 'minPrice' || field === 'maxPrice';
    const options = getOptions(field);
    
    const handleOptionToggle = (option: string) => {
      const currentValues = filters[field] as string[];
      const newValues = currentValues.includes(option)
        ? currentValues.filter(v => v !== option)
        : [...currentValues, option];
      
      updateFilter(field, newValues);
    };

    const handleOptionSelect = (option: string) => {
      updateFilter(field, [option]);
    };

    const isOptionSelected = (option: string) => {
      const currentValues = filters[field] as string[];
      return currentValues.includes(option);
    };

    return (
      <Animated.View 
        style={styles.dropdownEditor}
        layout={Layout.duration(300)}
        entering={FadeIn.duration(300)}
        exiting={FadeOut.duration(300)}
      >
        {isPriceInput ? (
          <View style={styles.priceInputContainer}>
            <View style={styles.priceInputRow}>
              <TextInput
                style={styles.priceInput}
                value={filters[field].toString()}
                onChangeText={(text) => updateFilter(field, Number(text) || 0)}
                keyboardType="numeric"
                placeholder={`${field === 'minPrice' ? 'Min' : 'Max'} Price`}
                placeholderTextColor={theme.colors.text.light}
              />
            </View>
          </View>
        ) : field === 'color' ? (
          <ScrollView style={styles.optionsScrollView} horizontal={false}>
            <View style={styles.colorGridContainer}>
              {options.map((color) => (
                <Pressable
                  key={color}
                  style={[
                    styles.colorGridItem,
                    { backgroundColor: color.toLowerCase() },
                    isOptionSelected(color) ? styles.selectedColorOption : null
                  ]}
                  onPress={() => handleOptionSelect(color)}
                >
                  {isOptionSelected(color) && (
                    <View style={styles.checkmark}>
                      <Text style={styles.checkmarkText}>✓</Text>
                    </View>
                  )}
                </Pressable>
              ))}
            </View>
          </ScrollView>
        ) : (
          <ScrollView style={styles.optionsScrollView} horizontal={false}>
            {options.map((option) => (
              <Pressable
                key={option}
                style={[
                  styles.optionButton,
                  isMultiSelect 
                    ? isOptionSelected(option) 
                      ? styles.selectedOption 
                      : null
                    : filters[field][0] === option 
                      ? styles.selectedOption 
                      : null
                ]}
                onPress={() => isMultiSelect 
                  ? handleOptionToggle(option) 
                  : handleOptionSelect(option)
                }
              >
                <Text style={[
                  styles.optionText,
                  isMultiSelect 
                    ? isOptionSelected(option) 
                      ? styles.selectedOptionText 
                      : null
                    : filters[field][0] === option 
                      ? styles.selectedOptionText 
                      : null
                ]}>
                  {option}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        )}
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <Image source={require('../assets/images/back.png')} style={styles.icon} />
        </TouchableOpacity>
        <Text style={styles.headerText}>Your Preferences</Text>
        <TouchableOpacity onPress={() => router.push('/deals')}>
          <Text>Skip</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.contentContainer}>
          <Text style={styles.subtitle}>Review and edit your car preferences</Text>
          
          {Object.entries(filters).map(([key, value]) => {
            const field = key as keyof typeof filters;
            
            if (['price', 'body'].includes(field)) return null;

            return (
              <View key={field}>
                <Animated.View 
                  style={[
                    styles.filterItem,
                    editingField === field && styles.activeFilterItem
                  ]}
                  entering={FadeIn.duration(300).delay(150 * Object.keys(filters).indexOf(field))}
                  layout={Layout.duration(300)}
                >
                  <TouchableOpacity 
                    style={styles.filterItemTouchable}
                    onPress={() => handleEditPress(field)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.filterHeader}>
                      <Text style={styles.filterLabel}>{formatFieldName(field)}</Text>
                    </View>
                    <Text style={styles.filterValue}>
                      {displayFilterValue(field, value)}
                    </Text>
                  </TouchableOpacity>
                </Animated.View>
                
                {renderDropdownEditor(field)}
              </View>
            );
          })}
        </View>
      </ScrollView>
      
      <View style={styles.footer}>
        <Text style={styles.matchCount}>
          {matchingCars} {matchingCars === 1 ? 'car matches' : 'cars match'} your preferences
        </Text>
        <TouchableOpacity 
          style={styles.showCarsButton}
          onPress={() => router.push('/carsSwipers')}
        >
          <Text style={styles.showCarsButtonText}>Show Vehicles</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const useStyles = createThemedStyles((theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.spacing.screenPadding,
    paddingTop: 50,
    paddingBottom: theme.spacing.sm,
  },
  icon: {
    width: 24,
    height: 24,
  },
  headerText: {
    ...getFontStyle('Montserrat', '500'),
    fontSize: theme.typography.fontSize.lg,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: theme.spacing.screenPadding,
    paddingBottom: theme.spacing.xl,
  },
  subtitle: {
    ...getFontStyle('Montserrat', '400'),
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  filterItem: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.xs,
    ...theme.shadows.sm,
  },
  activeFilterItem: {
    backgroundColor: theme.colors.background,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    marginBottom: 0,
  },
  filterItemTouchable: {
    padding: theme.spacing.lg,
    width: '100%',
  },
  filterHeader: {
    marginBottom: theme.spacing.sm,
  },
  filterLabel: {
    ...getFontStyle('Montserrat', '600'),
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.primary,
  },
  filterValue: {
    ...getFontStyle('Montserrat', '400'),
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.secondary,
  },
  footer: {
    padding: theme.spacing.lg,
    paddingTop: theme.spacing.md,
    backgroundColor: theme.colors.background,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  matchCount: {
    ...getFontStyle('Montserrat', '400'),
    textAlign: 'center',
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.lg,
  },
  showCarsButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: Platform.OS === 'android' ? 10 : 15,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
  },
  showCarsButtonText: {
    color: theme.colors.text.inverse,
    fontSize: theme.typography.fontSize.md,
    ...getFontStyle('Montserrat', '600'),
  },
  dropdownEditor: {
    backgroundColor: theme.colors.card,
    borderBottomLeftRadius: theme.borderRadius.md,
    borderBottomRightRadius: theme.borderRadius.md,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.xs,
    ...theme.shadows.sm,
    borderTopWidth: 0,
    paddingBottom: theme.spacing.xs,
  },
  optionsScrollView: {
    maxHeight: 200,
  },
  optionButton: {
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.sm,
    backgroundColor: theme.colors.background,
  },
  selectedOption: {
    backgroundColor: theme.colors.primary,
  },
  optionText: {
    ...getFontStyle('Montserrat', '400'),
    fontSize: theme.typography.fontSize.md,
  },
  selectedOptionText: {
    ...getFontStyle('Montserrat', '600'),
    color: theme.colors.text.inverse,
  },
  colorGridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  colorGridItem: {
    width: '23%',
    height:10,
    aspectRatio: 1,
    marginBottom: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  selectedColorOption: {
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },
  checkmark: {
    backgroundColor: 'rgba(255,255,255,0.8)',
    width: 24,
    height: 24,
    borderRadius: theme.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    ...getFontStyle('Montserrat', '600'),
    color: theme.colors.primary,
  },
  priceInputContainer: {
    marginBottom: theme.spacing.md,
    width: "100%",
  },
  priceInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceInput: {
    ...getFontStyle('Montserrat', '400'),
    flex: 1,
    height: theme.components.input.height,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.primary,
  },
  priceSeparator: {
    marginHorizontal: theme.spacing.md,
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.primary,
  },
}));