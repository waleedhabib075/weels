import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { createThemedStyles, useTheme } from '../hooks/useTheme';

export interface SubscriptionCardProps {
  title: string;
  price: string;
  description: string;
  isSelected?: boolean;
  isPopular?: boolean;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}

export const SubscriptionCard: React.FC<SubscriptionCardProps> = ({
  title,
  price,
  description,
  isSelected = false,
  isPopular = false,
  onPress,
  style,
}) => {
  const { theme } = useTheme();
  const styles = useStyles();

  return (
    <TouchableOpacity
      style={[
        styles.container,
        isSelected && styles.selectedContainer,
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {isPopular && (
        <View style={styles.popularBadge}>
          <Text style={styles.popularText}>POPULAR</Text>
        </View>
      )}
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.price}>{price}</Text>
      </View>
      <Text style={styles.description}>{description}</Text>
      <View style={styles.checkContainer}>
        <View style={[styles.checkBox, isSelected && styles.checkedBox]}>
          {isSelected && (
            <Ionicons name="checkmark" size={16} color={theme.colors.primary} />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      padding: 12,
      paddingTop: 14,
      marginBottom: 10,
      borderWidth: 1,
      borderColor: theme.colors.border,
      position: 'relative',
      overflow: 'hidden',
      minHeight: 100,
    },
    selectedContainer: {
      borderColor: theme.colors.primary,
      borderWidth: 2,
    },
    popularBadge: {
      position: 'absolute',
      top: 0,
      left: 0,
      backgroundColor: theme.colors.primary,
      paddingVertical: 2,
      paddingHorizontal: 10,
      borderBottomRightRadius: 6,
      borderTopLeftRadius: 10,
      borderWidth: 0,
      zIndex: 1,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.2,
      shadowRadius: 1.5,
      elevation: 2,
    },
    popularText: {
      color: theme.colors.background,
      fontSize: 12,
      fontWeight: '600',
      letterSpacing: 0.5,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 4,
      width: '100%',
    },
    title: {
      fontSize: 15,
      fontWeight: '600',
      color: theme.colors.text.primary,
      marginRight: 8,
      flex: 1,
      paddingTop: 4,
    },
    price: {
      fontSize: 14,
      fontWeight: '500',
      color: theme.colors.primary,
      marginLeft: 4,
    },
    description: {
      fontSize: 13,
      color: theme.colors.text.secondary,
      marginBottom: 6,
      lineHeight: 18,
      paddingRight: 4,
    },
    checkContainer: {
      alignItems: 'flex-end',
    },
    checkBox: {
      width: 24,
      height: 24,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: theme.colors.border,
      justifyContent: 'center',
      alignItems: 'center',
    },
    checkedBox: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary,
    },
  })
);
