# Weels Notification System - Implementation Guide

## Overview
This notification system provides multi-channel notifications (in-app, SMS, email) with granular user preferences and real-time delivery for the Weels app.

## Architecture

### Database Schema
- **user_notification_preferences**: Stores user notification preferences per channel and event type
- **notifications**: Stores notification history and delivery status
- **notification_templates**: Stores reusable notification templates

### Services
- **Notification Service**: Core notification management and delivery logic
- **SMS Service**: Twilio integration for SMS notifications
- **Email Service**: Resend integration for email notifications
- **Notification Context**: React context for real-time notification management

### Components
- **NotificationBell**: Bell icon with unread count badge
- **Notifications Screen**: Main notification list and management
- **Preferences Screen**: User notification preference management

## Setup Instructions

### 1. Database Migration
Run the SQL migration to create notification tables:
```sql
-- Execute the contents of supabase/migrations/20241122_create_notification_system.sql
```

### 2. Environment Variables
Add these to your `.env.local` file:
```env
# Twilio Configuration (for SMS)
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number

# Resend Configuration (for Email)
RESEND_API_KEY=your_resend_api_key
FROM_EMAIL=noreply@weels.app
```

### 3. Install Dependencies
```bash
# Install SMS service (optional)
npm install twilio

# Email service is already included in package.json as 'resend'
```

### 4. Update Layout
Integrate the NotificationProvider and NotificationBell into your app layout:

```tsx
// In your root layout (_layout.tsx)
import { NotificationProvider } from '../lib/notification-context';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <CarSearchProvider>
        <NotificationProvider>
          {/* Your existing layout code */}
        </NotificationProvider>
      </CarSearchProvider>
    </ThemeProvider>
  );
}
```

### 5. Add Notification Bell to Header
```tsx
// In your header component
import NotificationBell from '../components/NotificationBell';

// Add to your header
<NotificationBell />
```

### 6. Add Notifications Tab
```tsx
// In your tabs layout, add:
<Stack.Screen 
  name="notifications" 
  options={{ headerShown: false }} 
/>
```

## Usage Examples

### Creating Notifications
```tsx
import { notificationService } from '../lib/notification-service';

// For customers
await notificationService.createNotification({
  title: '🚗 New Car Match Found!',
  message: 'We found a perfect car match: BMW 3 Series at $35,000',
  type: 'car_offer',
  priority: 'normal',
  data: { carId: '123', price: 35000 }
});

// For mechanics
await notificationService.createNotification({
  title: '📋 New Job Request',
  message: 'You have received a new brake repair request',
  type: 'job_request',
  priority: 'high',
  data: { jobId: '456', serviceType: 'brake_repair' }
});

// For service updates
await notificationService.createNotification({
  title: '🔧 Service Update',
  message: 'Your oil change has been completed',
  type: 'service_update',
  priority: 'normal',
  data: { serviceId: '789', status: 'completed' }
});
```

### Managing User Preferences
```tsx
// Get user preferences
const preferences = await notificationService.getUserPreferences();

// Update preferences
await notificationService.updatePreferences({
  sms_car_offers: true,
  email_payments: false,
  // ... other preferences
});
```

### Real-time Notifications
```tsx
// Subscribe to real-time notifications (handled automatically by context)
const { subscribeToNotifications } = useNotifications();

// This will automatically:
- Listen for new notifications from database
- Show notification alerts
- Update unread count
- Refresh notification list
```

## Notification Types

### Event Types
1. **car_offer**: New car matches and offers
2. **service_update**: Status updates for ongoing services
3. **job_request**: New job requests for mechanics
4. **payment**: Payment confirmations and receipts
5. **appointment**: Appointment reminders and confirmations
6. **system_alert**: System maintenance and important announcements

### Priority Levels
- **low**: Non-urgent notifications
- **normal**: Standard notifications
- **high**: Important notifications
- **urgent**: Critical notifications (always delivered)

## Channel Management

### In-App Notifications
- Always enabled by default
- Delivered immediately when created
- Real-time updates via Supabase subscriptions
- Stored in database for history

### SMS Notifications
- Requires Twilio setup
- Best for urgent notifications
- Limited to 160 characters
- Additional costs apply

### Email Notifications
- Requires Resend setup
- Rich HTML formatting
- Best for detailed notifications
- Delivery confirmation tracking

## Configuration

### Quiet Hours
Users can set quiet hours (default: 10 PM - 8 AM) to pause non-urgent notifications during sleep time.

### Template System
Use notification templates for consistent messaging:
```sql
INSERT INTO notification_templates (template_key, title_template, message_template) VALUES
('service_started', 'Service Started', 'Your {service_type} has been started by {mechanic_name}');
```

## Testing

### Test Notifications
The notifications screen includes test buttons to send sample notifications for each type:
- Car offers
- Service updates
- Job requests
- Payments
- Appointments
- System alerts

### Development Mode
In development, the system runs in mock mode:
- SMS and email notifications are logged to console
- No actual messages are sent
- Database operations work normally

## Security

### Row Level Security (RLS)
All notification tables have RLS enabled:
- Users can only access their own notifications
- Preferences are user-specific
- Templates are read-only for authenticated users

### Data Privacy
- Notifications are user-specific
- Sensitive data is stored in the `data` JSONB field
- User preferences are encrypted at rest

## Performance Considerations

### Database Indexes
Optimized indexes for:
- User notification queries
- Notification type filtering
- Real-time subscriptions

### Real-time Updates
- Supabase subscriptions for instant notifications
- Efficient diff-based updates
- Automatic reconnection handling

### Caching
- Notification preferences cached locally
- Unread count cached in context
- Efficient state management

## Monitoring

### Delivery Tracking
Each notification tracks delivery status:
```json
{
  "delivery_status": {
    "in_app": "sent",
    "sms": "pending", 
    "email": "failed"
  }
}
```

### Error Handling
- Failed deliveries are logged
- Retry mechanisms for temporary failures
- User feedback for critical failures

## Deployment Checklist

- [ ] Run database migration
- [ ] Configure environment variables
- [ ] Install Twilio and Resend dependencies
- [ ] Update app layout with NotificationProvider
- [ ] Add NotificationBell to header
- [ ] Add notifications route
- [ ] Test all notification types
- [ ] Verify real-time functionality
- [ ] Test SMS/Email delivery (if configured)
- [ ] Set up monitoring and alerting

## Support

For issues or questions about the notification system:
1. Check the console logs for delivery status
2. Verify environment variables are set correctly
3. Test individual notification types using the test interface
4. Check database connectivity and RLS policies

The notification system is designed to be robust and user-friendly while providing powerful customization options for both customers and mechanics.