// Notification Context and Provider
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Alert } from 'react-native';
import { notificationService, NotificationData } from './notification-service';
import { getSupabaseClient } from '../config/supabase';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  priority: string;
  data: Record<string, any>;
  created_at: string;
  read_status: {
    in_app: boolean;
    sms: boolean;
    email: boolean;
  };
  delivery_status: {
    in_app: string;
    sms: string;
    email: string;
  };
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  
  // Notification actions
  refreshNotifications: () => Promise<void>;
  markAsRead: (notificationId: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  deleteNotification: (notificationId: string) => Promise<void>;
  
  // Send test notification
  sendTestNotification: (type: NotificationData['type']) => Promise<void>;
  
  // Subscribe to real-time notifications
  subscribeToNotifications: () => void;
  unsubscribeFromNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

interface NotificationProviderProps {
  children: ReactNode;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [subscription, setSubscription] = useState<any>(null);

  // Load notifications on mount
  useEffect(() => {
    refreshNotifications();
  }, []);

  // Subscribe to real-time notifications when component mounts
  useEffect(() => {
    subscribeToNotifications();

    return () => {
      unsubscribeFromNotifications();
    };
  }, []);

  // Refresh notifications from database
  const refreshNotifications = async () => {
    try {
      setLoading(true);
      const data = await notificationService.getUserNotifications();
      
      setNotifications(data);
      
      // Calculate unread count
      const unread = data.filter(n => !n.read_status?.in_app).length;
      setUnreadCount(unread);
    } catch (error) {
      console.error('Error refreshing notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  // Mark notification as read
  const markAsRead = async (notificationId: string) => {
    try {
      const success = await notificationService.markAsRead(notificationId);
      if (success) {
        setNotifications(prev => 
          prev.map(n => 
            n.id === notificationId 
              ? { ...n, read_status: { ...n.read_status, in_app: true } }
              : n
          )
        );
        setUnreadCount(prev => Math.max(0, prev - 1));
      }
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  // Mark all notifications as read
  const markAllAsRead = async () => {
    try {
      const unreadNotifications = notifications.filter(n => !n.read_status?.in_app);
      
      for (const notification of unreadNotifications) {
        await notificationService.markAsRead(notification.id);
      }
      
      setNotifications(prev => 
        prev.map(n => ({ ...n, read_status: { ...n.read_status, in_app: true } }))
      );
      setUnreadCount(0);
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
    }
  };

  // Delete notification
  const deleteNotification = async (notificationId: string) => {
    try {
      const success = await notificationService.deleteNotification(notificationId);
      if (success) {
        const notification = notifications.find(n => n.id === notificationId);
        setNotifications(prev => prev.filter(n => n.id !== notificationId));
        
        // Update unread count if deleting unread notification
        if (notification && !notification.read_status?.in_app) {
          setUnreadCount(prev => Math.max(0, prev - 1));
        }
      }
    } catch (error) {
      console.error('Error deleting notification:', error);
    }
  };

  // Send test notification
  const sendTestNotification = async (type: NotificationData['type']) => {
    try {
      const testMessages = {
        car_offer: {
          title: '🚗 New Car Match Found!',
          message: 'We found a perfect car match for your preferences: BMW 3 Series at $35,000'
        },
        service_update: {
          title: '🔧 Service Update',
          message: 'Your oil change service has been completed. Your car is ready for pickup!'
        },
        job_request: {
          title: '📋 New Job Request',
          message: 'You have received a new job request for brake repair. View details to accept or decline.'
        },
        payment: {
          title: '💳 Payment Confirmed',
          message: 'Payment of $150.00 for your recent service has been received successfully.'
        },
        appointment: {
          title: '📅 Appointment Reminder',
          message: 'Reminder: You have an appointment for car inspection tomorrow at 2:00 PM.'
        },
        system_alert: {
          title: '⚠️ System Maintenance',
          message: 'Weels will be undergoing scheduled maintenance tonight from 2-4 AM.'
        }
      };

      const message = testMessages[type];
      if (!message) {
        throw new Error('Invalid notification type');
      }

      const notificationId = await notificationService.createNotification({
        ...message,
        type,
        priority: 'normal'
      });

      if (notificationId) {
        Alert.alert('Test Notification Sent!', `Check your ${type} notifications.`);
        await refreshNotifications(); // Refresh to show the new notification
      }
    } catch (error) {
      console.error('Error sending test notification:', error);
      Alert.alert('Error', 'Failed to send test notification');
    }
  };

  // Subscribe to real-time notifications
  const subscribeToNotifications = () => {
    const channel = notificationService.subscribeToNotifications((payload) => {
      console.log('New notification received:', payload);
      
      // Add new notification to the list
      setNotifications(prev => [payload.new, ...prev]);
      
      // Update unread count
      setUnreadCount(prev => prev + 1);
      
      // Show in-app notification alert (optional)
      Alert.alert(
        payload.new.title,
        payload.new.message,
        [
          { text: 'View', onPress: () => markAsRead(payload.new.id) },
          { text: 'Dismiss', style: 'cancel' }
        ]
      );
    });

    setSubscription(channel);
  };

  // Unsubscribe from real-time notifications
  const unsubscribeFromNotifications = () => {
    if (subscription) {
      const supabase = getSupabaseClient();
      supabase.removeChannel(subscription);
      setSubscription(null);
    }
  };

  const value: NotificationContextType = {
    notifications,
    unreadCount,
    loading,
    refreshNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    sendTestNotification,
    subscribeToNotifications,
    unsubscribeFromNotifications
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};