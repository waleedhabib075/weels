// Notification Service
// Handles notification creation, delivery, and management

import { getSupabaseClient } from '../config/supabase';

export interface NotificationData {
  title: string;
  message: string;
  type: 'car_offer' | 'service_update' | 'job_request' | 'payment' | 'appointment' | 'system_alert';
  priority?: 'low' | 'normal' | 'high' | 'urgent';
  data?: Record<string, any>;
  userId?: string; // If not provided, will use current user
}

export interface NotificationPreferences {
  // In-App Notifications
  in_app_car_offers: boolean;
  in_app_service_updates: boolean;
  in_app_job_requests: boolean;
  in_app_payments: boolean;
  in_app_appointments: boolean;
  in_app_system_alerts: boolean;
  
  // SMS Notifications
  sms_car_offers: boolean;
  sms_service_updates: boolean;
  sms_job_requests: boolean;
  sms_payments: boolean;
  sms_appointments: boolean;
  sms_system_alerts: boolean;
  
  // Email Notifications
  email_car_offers: boolean;
  email_service_updates: boolean;
  email_job_requests: boolean;
  email_payments: boolean;
  email_appointments: boolean;
  email_system_alerts: boolean;
  
  // Global Settings
  quiet_hours_start: string;
  quiet_hours_end: string;
}

class NotificationService {
  private getClient() {
    return getSupabaseClient();
  }

  // Get current user's notification preferences
  async getUserPreferences(userId?: string): Promise<NotificationPreferences | null> {
    try {
      const { data: { user } } = await this.getClient().auth.getUser();
      const targetUserId = userId || user?.id;
      
      if (!targetUserId) {
        throw new Error('User ID is required');
      }

      const { data, error } = await this.getClient()
        .from('user_notification_preferences')
        .select('*')
        .eq('user_id', targetUserId)
        .single();

      if (error && error.code !== 'PGRST116') {
        throw error;
      }

      return data;
    } catch (error) {
      console.error('Error fetching user preferences:', error);
      return null;
    }
  }

  // Update user's notification preferences
  async updatePreferences(preferences: Partial<NotificationPreferences>, userId?: string): Promise<boolean> {
    try {
      const { data: { user } } = await this.getClient().auth.getUser();
      const targetUserId = userId || user?.id;
      
      if (!targetUserId) {
        throw new Error('User ID is required');
      }

      const { error } = await this.getClient()
        .from('user_notification_preferences')
        .upsert({
          user_id: targetUserId,
          ...preferences,
          updated_at: new Date().toISOString()
        });

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error updating preferences:', error);
      return false;
    }
  }

  // Create a new notification
  async createNotification(notification: NotificationData, targetUserId?: string): Promise<string | null> {
    try {
      const { data: { user } } = await this.getClient().auth.getUser();
      const userId = targetUserId || user?.id;
      
      if (!userId) {
        throw new Error('User ID is required');
      }

      // Get user preferences to check if notification should be sent
      const preferences = await this.getUserPreferences(userId);
      if (!preferences) {
        console.warn('No preferences found, using defaults');
      }

      // Check if notification type is enabled for any channel
      const shouldSend = this.shouldSendNotification(notification, preferences);
      if (!shouldSend) {
        console.log('Notification blocked by user preferences');
        return null;
      }

      // Create notification record
      const { data, error } = await this.getClient()
        .from('notifications')
        .insert({
          user_id: userId,
          title: notification.title,
          message: notification.message,
          type: notification.type,
          priority: notification.priority || 'normal',
          data: notification.data || {},
          delivery_status: {
            in_app: 'pending',
            sms: 'pending',
            email: 'pending'
          },
          read_status: {
            in_app: false,
            sms: false,
            email: false
          }
        })
        .select('id')
        .single();

      if (error) throw error;

      // Trigger actual delivery (async)
      this.deliverNotification(data.id, notification, preferences).catch(console.error);

      return data.id;
    } catch (error) {
      console.error('Error creating notification:', error);
      return null;
    }
  }

  // Check if notification should be sent based on preferences
  private shouldSendNotification(notification: NotificationData, preferences: NotificationPreferences | null): boolean {
    if (!preferences) return true; // Default to sending if no preferences

    const type = notification.type;
    
    // Check if any channel is enabled for this notification type
    const inAppKey = `in_app_${type}` as keyof NotificationPreferences;
    const smsKey = `sms_${type}` as keyof NotificationPreferences;
    const emailKey = `email_${type}` as keyof NotificationPreferences;

    return (
      (preferences[inAppKey] as boolean) ||
      (preferences[smsKey] as boolean) ||
      (preferences[emailKey] as boolean)
    );
  }

  // Deliver notification through appropriate channels
  private async deliverNotification(
    notificationId: string,
    notification: NotificationData,
    preferences: NotificationPreferences | null
  ): Promise<void> {
    try {
      if (!preferences) return;

      const type = notification.type;
      
      // Deliver through enabled channels
      const promises = [];

      // In-app notification
      const inAppKey = `in_app_${type}` as keyof NotificationPreferences;
      if (preferences[inAppKey] as boolean) {
        promises.push(this.deliverInApp(notificationId, notification));
      }

      // SMS notification
      const smsKey = `sms_${type}` as keyof NotificationPreferences;
      if (preferences[smsKey] as boolean) {
        promises.push(this.deliverSMS(notificationId, notification));
      }

      // Email notification
      const emailKey = `email_${type}` as keyof NotificationPreferences;
      if (preferences[emailKey] as boolean) {
        promises.push(this.deliverEmail(notificationId, notification));
      }

      await Promise.allSettled(promises);
    } catch (error) {
      console.error('Error delivering notification:', error);
    }
  }

  // Deliver in-app notification (already created in database, just update status)
  private async deliverInApp(notificationId: string, notification: NotificationData): Promise<void> {
    try {
      await this.getClient()
        .from('notifications')
        .update({
          delivery_status: {
            in_app: 'sent',
            sms: 'pending',
            email: 'pending'
          },
          sent_at: new Date().toISOString()
        })
        .eq('id', notificationId);
    } catch (error) {
      console.error('Error delivering in-app notification:', error);
    }
  }

  // Send SMS notification
  private async deliverSMS(notificationId: string, notification: NotificationData): Promise<void> {
    try {
      // This would integrate with your SMS service (Twilio, etc.)
      // For now, we'll just update the delivery status
      await this.getClient()
        .from('notifications')
        .update({
          delivery_status: {
            in_app: 'sent',
            sms: 'sent',
            email: 'pending'
          }
        })
        .eq('id', notificationId);

      console.log('SMS notification would be sent:', notification.title, notification.message);
    } catch (error) {
      console.error('Error delivering SMS notification:', error);
    }
  }

  // Send email notification
  private async deliverEmail(notificationId: string, notification: NotificationData): Promise<void> {
    try {
      // This would integrate with your email service (Resend, SendGrid, etc.)
      // For now, we'll just update the delivery status
      await this.getClient()
        .from('notifications')
        .update({
          delivery_status: {
            in_app: 'sent',
            sms: 'sent',
            email: 'sent'
          }
        })
        .eq('id', notificationId);

      console.log('Email notification would be sent:', notification.title, notification.message);
    } catch (error) {
      console.error('Error delivering email notification:', error);
    }
  }

  // Get user's notifications
  async getUserNotifications(userId?: string, limit: number = 50): Promise<any[]> {
    try {
      const { data: { user } } = await this.getClient().auth.getUser();
      const targetUserId = userId || user?.id;
      
      if (!targetUserId) {
        throw new Error('User ID is required');
      }

      const { data, error } = await this.getClient()
        .from('notifications')
        .select('*')
        .eq('user_id', targetUserId)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching notifications:', error);
      return [];
    }
  }

  // Mark notification as read
  async markAsRead(notificationId: string, userId?: string): Promise<boolean> {
    try {
      const { data: { user } } = await this.getClient().auth.getUser();
      const targetUserId = userId || user?.id;
      
      if (!targetUserId) {
        throw new Error('User ID is required');
      }

      const { error } = await this.getClient()
        .from('notifications')
        .update({
          read_status: {
            in_app: true,
            sms: true,
            email: true
          },
          read_at: new Date().toISOString()
        })
        .eq('id', notificationId)
        .eq('user_id', targetUserId);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error marking notification as read:', error);
      return false;
    }
  }

  // Delete notification
  async deleteNotification(notificationId: string, userId?: string): Promise<boolean> {
    try {
      const { data: { user } } = await this.getClient().auth.getUser();
      const targetUserId = userId || user?.id;
      
      if (!targetUserId) {
        throw new Error('User ID is required');
      }

      const { error } = await this.getClient()
        .from('notifications')
        .delete()
        .eq('id', notificationId)
        .eq('user_id', targetUserId);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error deleting notification:', error);
      return false;
    }
  }

  // Subscribe to real-time notifications
  async subscribeToNotifications(callback: (notification: any) => void, userId?: string) {
    const { data: { user } } = await this.getClient().auth.getUser();
    const targetUserId = userId || user?.id;
    
    if (!targetUserId) {
      console.error('No user ID available for subscription');
      return null;
    }

    const subscription = this.getClient()
      .channel(`notifications:${targetUserId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'notifications',
          filter: `user_id=eq.${targetUserId}`,
        },
        callback
      )
      .subscribe();

    return subscription;
  }
}

export const notificationService = new NotificationService();
export default notificationService;