// Notification Bell Component with Badge
import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useNotifications } from '../lib/notification-context';

interface NotificationBellProps {
  size?: number;
  color?: string;
}

export default function NotificationBell({ size = 24, color = '#333' }: NotificationBellProps) {
  const router = useRouter();
  const { unreadCount } = useNotifications();
  const [hasUnread, setHasUnread] = useState(false);

  useEffect(() => {
    setHasUnread(unreadCount > 0);
  }, [unreadCount]);
  
  const handlePress = () => {
    // For now, we'll console.log since routing might need configuration
    console.log('Navigate to notifications');
    // When the notifications tab is properly set up, use:
    // router.push('/(tabs)/notifications');
  };

  return (
    <TouchableOpacity style={styles.container} onPress={handlePress}>
      <Ionicons 
        name="notifications-outline" 
        size={size} 
        color={hasUnread ? '#FF6B35' : color} 
      />
      {hasUnread && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {unreadCount > 99 ? '99+' : unreadCount.toString()}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 8,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: '#FF6B35',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
});
