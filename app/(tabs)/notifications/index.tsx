// Main Notifications Screen
import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { useNotifications } from '../../../lib/notification-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import NotificationBell from '../../../components/NotificationBell';

export default function NotificationsScreen() {
  const {
    notifications,
    unreadCount,
    loading,
    refreshNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    sendTestNotification,
  } = useNotifications();
  
  const router = useRouter();

  const handleRefresh = () => {
    refreshNotifications();
  };

  const handleNotificationPress = (notification: any) => {
    markAsRead(notification.id);
  };

  const handleDeleteNotification = (notificationId: string) => {
    Alert.alert(
      'Delete Notification',
      'Are you sure you want to delete this notification?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => deleteNotification(notificationId)
        },
      ]
    );
  };

  const formatTimeAgo = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const getNotificationIcon = (type: string) => {
    const icons = {
      car_offer: 'car-outline',
      service_update: 'build-outline',
      job_request: 'document-text-outline',
      payment: 'card-outline',
      appointment: 'calendar-outline',
      system_alert: 'warning-outline',
    };
    return icons[type as keyof typeof icons] || 'notifications-outline';
  };

  const getNotificationColor = (type: string) => {
    const colors = {
      car_offer: '#2196F3',
      service_update: '#FF9800',
      job_request: '#9C27B0',
      payment: '#4CAF50',
      appointment: '#00BCD4',
      system_alert: '#F44336',
    };
    return colors[type as keyof typeof colors] || '#666';
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🔔 Notifications</Text>
        <View style={styles.headerActions}>
          {unreadCount > 0 && (
            <TouchableOpacity onPress={markAllAsRead} style={styles.headerButton}>
              <Text style={styles.headerButtonText}>Mark all read</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity 
            onPress={() => router.push('/(tabs)/notifications/preferences')} 
            style={styles.headerButton}
          >
            <Ionicons name="settings-outline" size={20} color="#4CAF50" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Summary */}
      {unreadCount > 0 && (
        <View style={styles.summary}>
          <Text style={styles.summaryText}>
            You have {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
          </Text>
        </View>
      )}

      {/* Notifications List */}
      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={handleRefresh} />
        }
      >
        {notifications.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="notifications-off-outline" size={64} color="#ccc" />
            <Text style={styles.emptyTitle}>No notifications yet</Text>
            <Text style={styles.emptySubtitle}>
              We'll notify you when something important happens
            </Text>
          </View>
        ) : (
          notifications.map((notification) => {
            const isUnread = !notification.read_status?.in_app;
            const timeAgo = formatTimeAgo(notification.created_at);
            const iconName = getNotificationIcon(notification.type);
            const iconColor = getNotificationColor(notification.type);

            return (
              <TouchableOpacity
                key={notification.id}
                style={[
                  styles.notificationCard,
                  isUnread && styles.unreadNotification,
                ]}
                onPress={() => handleNotificationPress(notification)}
                onLongPress={() => handleDeleteNotification(notification.id)}
              >
                <View style={styles.notificationHeader}>
                  <View style={styles.notificationIconContainer}>
                    <Ionicons
                      name={iconName as any}
                      size={24}
                      color={iconColor}
                    />
                  </View>
                  <View style={styles.notificationContent}>
                    <Text style={styles.notificationTitle}>{notification.title}</Text>
                    <Text style={styles.notificationMessage} numberOfLines={2}>
                      {notification.message}
                    </Text>
                    <Text style={styles.notificationTime}>{timeAgo}</Text>
                  </View>
                  {isUnread && (
                    <View style={styles.unreadDot} />
                  )}
                </View>
              </TouchableOpacity>
            );
          })
        )}

        {/* Test Notifications Section */}
        <View style={styles.testSection}>
          <Text style={styles.testSectionTitle}>Send Test Notifications</Text>
          <Text style={styles.testSectionDescription}>
            Test the notification system by sending different types of notifications
          </Text>
          
          <View style={styles.testButtons}>
            {['car_offer', 'service_update', 'job_request', 'payment', 'appointment', 'system_alert'].map((type) => (
              <TouchableOpacity
                key={type}
                style={styles.testButton}
                onPress={() => sendTestNotification(type as any)}
              >
                <Text style={styles.testButtonText}>
                  {type.replace('_', ' ').toUpperCase()}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.spacer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  headerButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#f0f0f0',
    borderRadius: 15,
  },
  headerButtonText: {
    color: '#4CAF50',
    fontSize: 14,
    fontWeight: '500',
  },
  summary: {
    backgroundColor: '#e8f5e8',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#c8e6c9',
  },
  summaryText: {
    color: '#2e7d32',
    fontSize: 14,
    fontWeight: '500',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 80,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#999',
    marginTop: 15,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#bbb',
    textAlign: 'center',
    lineHeight: 22,
  },
  notificationCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  unreadNotification: {
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  notificationIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  notificationMessage: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
  notificationTime: {
    fontSize: 12,
    color: '#999',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF50',
    marginTop: 4,
  },
  testSection: {
    marginTop: 30,
    padding: 20,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  testSectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  testSectionDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    lineHeight: 20,
  },
  testButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  testButton: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  testButtonText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '500',
  },
  spacer: {
    height: 40,
  },
});