-- Notification System Database Schema
-- Created: 2025-11-22

-- 1. User Notification Preferences Table
CREATE TABLE IF NOT EXISTS user_notification_preferences (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    
    -- In-App Notifications
    in_app_car_offers BOOLEAN DEFAULT true,
    in_app_service_updates BOOLEAN DEFAULT true,
    in_app_job_requests BOOLEAN DEFAULT true,
    in_app_payments BOOLEAN DEFAULT true,
    in_app_appointments BOOLEAN DEFAULT true,
    in_app_system_alerts BOOLEAN DEFAULT true,
    
    -- SMS Notifications
    sms_car_offers BOOLEAN DEFAULT false,
    sms_service_updates BOOLEAN DEFAULT false,
    sms_job_requests BOOLEAN DEFAULT false,
    sms_payments BOOLEAN DEFAULT false,
    sms_appointments BOOLEAN DEFAULT false,
    sms_system_alerts BOOLEAN DEFAULT false,
    
    -- Email Notifications
    email_car_offers BOOLEAN DEFAULT true,
    email_service_updates BOOLEAN DEFAULT true,
    email_job_requests BOOLEAN DEFAULT true,
    email_payments BOOLEAN DEFAULT true,
    email_appointments BOOLEAN DEFAULT true,
    email_system_alerts BOOLEAN DEFAULT true,
    
    -- Global Settings
    quiet_hours_start TIME DEFAULT '22:00:00',
    quiet_hours_end TIME DEFAULT '08:00:00',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Notifications Table
CREATE TABLE IF NOT EXISTS notifications (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    
    -- Notification Content
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50) NOT NULL, -- 'car_offer', 'service_update', 'job_request', 'payment', 'appointment', 'system_alert'
    priority VARCHAR(20) DEFAULT 'normal', -- 'low', 'normal', 'high', 'urgent'
    
    -- Notification Data (JSON for flexible data storage)
    data JSONB DEFAULT '{}',
    
    -- Delivery Tracking
    delivery_status JSONB DEFAULT '{}', -- Tracks delivery status for each channel
    read_status JSONB DEFAULT '{}',     -- Tracks read status for each channel
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    scheduled_at TIMESTAMP WITH TIME ZONE, -- For scheduled notifications
    sent_at TIMESTAMP WITH TIME ZONE,      -- When actually sent
    read_at TIMESTAMP WITH TIME ZONE       -- When read by user
);

-- 3. Notification Templates Table (for consistent messaging)
CREATE TABLE IF NOT EXISTS notification_templates (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    template_key VARCHAR(100) UNIQUE NOT NULL, -- 'car_offer_match', 'service_started', etc.
    title_template TEXT NOT NULL,
    message_template TEXT NOT NULL,
    variables JSONB DEFAULT '[]', -- Available template variables
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Indexes for performance
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_type ON notifications(type);
CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON notifications(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_notifications_read_status ON notifications USING GIN(read_status);
CREATE INDEX IF NOT EXISTS idx_user_preferences_user_id ON user_notification_preferences(user_id);

-- 5. Enable Row Level Security
ALTER TABLE user_notification_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE notification_templates ENABLE ROW LEVEL SECURITY;

-- 6. RLS Policies
CREATE POLICY "Users can view their own notification preferences" 
    ON user_notification_preferences FOR SELECT 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own notification preferences" 
    ON user_notification_preferences FOR UPDATE 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own notification preferences" 
    ON user_notification_preferences FOR INSERT 
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own notifications" 
    ON notifications FOR SELECT 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own notifications" 
    ON notifications FOR UPDATE 
    USING (auth.uid() = user_id);

CREATE POLICY "Authenticated users can view templates" 
    ON notification_templates FOR SELECT 
    TO authenticated;

-- 7. Insert Default Notification Templates
INSERT INTO notification_templates (template_key, title_template, message_template, variables) VALUES
('car_offer_match', 'New Car Match Found!', 'We found a perfect car match for your preferences: {car_model} at {price}', '["car_model", "price", "dealer_name"]'),
('service_started', 'Service Started', 'Your {service_type} for {car_model} has been started by {mechanic_name}', '["service_type", "car_model", "mechanic_name", "estimated_time"]'),
('service_completed', 'Service Completed', 'Your {service_type} for {car_model} has been completed!', '["service_type", "car_model", "total_cost"]'),
('job_request_received', 'New Job Request', 'You have received a new job request for {service_type}', '["service_type", "car_model", "customer_name", "budget"]'),
('payment_received', 'Payment Confirmed', 'Payment of ${amount} for {service_type} has been received', '["amount", "service_type", "payment_method"]'),
('appointment_reminder', 'Appointment Reminder', 'Reminder: You have an appointment for {service_type} tomorrow at {time}', '["service_type", "time", "location"]')
ON CONFLICT (template_key) DO NOTHING;

-- 8. Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_user_notification_preferences_updated_at 
    BEFORE UPDATE ON user_notification_preferences 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_notification_templates_updated_at 
    BEFORE UPDATE ON notification_templates 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();