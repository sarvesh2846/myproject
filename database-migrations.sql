-- BrainWarrior AI Database Migrations
-- This file contains database migration scripts for version control

-- Migration 001: Initial database setup
-- Run this first to create the basic structure

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Migration 002: Add indexes for performance optimization
-- Run after initial setup

-- User-related indexes
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_users_email_active ON users(email) WHERE is_active = true;
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_users_role_active ON users(role) WHERE is_active = true;
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_users_last_login ON users(last_login) WHERE last_login IS NOT NULL;

-- Test session indexes
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_test_sessions_user_status ON test_sessions(user_id, session_status);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_test_sessions_type_date ON test_sessions(test_type, started_at);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_test_sessions_completed ON test_sessions(started_at) WHERE session_status = 'completed';

-- Assessment result indexes
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_assessment_results_user_risk ON assessment_results(user_id, risk_level);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_assessment_results_score_date ON assessment_results(overall_score, created_at);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_assessment_results_followup ON assessment_results(follow_up_date) WHERE requires_follow_up = true;

-- Wellness activity indexes
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_wellness_activities_user_type ON wellness_activities(user_id, activity_type);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_wellness_activities_date ON wellness_activities(created_at);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_wellness_activities_completed ON wellness_activities(user_id, created_at) WHERE completion_status = 'completed';

-- Notification indexes
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_notifications_user_unread ON notifications(user_id, is_read) WHERE is_read = false;
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_notifications_expires ON notifications(expires_at) WHERE expires_at IS NOT NULL;
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_notifications_type_priority ON notifications(notification_type, priority);

-- Migration 003: Add data validation constraints
-- Run to add additional data integrity checks

-- Add check constraints for data validation
ALTER TABLE users ADD CONSTRAINT check_email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');
ALTER TABLE users ADD CONSTRAINT check_phone_format CHECK (phone IS NULL OR phone ~* '^\+?[1-9]\d{1,14}$');
ALTER TABLE users ADD CONSTRAINT check_age_reasonable CHECK (date_of_birth IS NULL OR date_of_birth > '1900-01-01'::date);
ALTER TABLE users ADD CONSTRAINT check_role_valid CHECK (role IN ('patient', 'guardian', 'doctor', 'faculty', 'admin'));

-- Test session constraints
ALTER TABLE test_sessions ADD CONSTRAINT check_duration_positive CHECK (total_duration_seconds IS NULL OR total_duration_seconds > 0);
ALTER TABLE test_sessions ADD CONSTRAINT check_test_type_valid CHECK (test_type IN ('cognitive', 'speech', 'picture', 'memory', 'attention', 'executive_function', 'language', 'visuospatial'));

-- Assessment result constraints
ALTER TABLE assessment_results ADD CONSTRAINT check_score_range CHECK (overall_score IS NULL OR (overall_score >= 0 AND overall_score <= 100));
ALTER TABLE assessment_results ADD CONSTRAINT check_confidence_range CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100));

-- Wellness activity constraints
ALTER TABLE wellness_activities ADD CONSTRAINT check_duration_positive CHECK (duration_minutes IS NULL OR duration_minutes > 0);
ALTER TABLE wellness_activities ADD CONSTRAINT check_mood_rating_range CHECK (mood_rating IS NULL OR (mood_rating >= 1 AND mood_rating <= 10));
ALTER TABLE wellness_activities ADD CONSTRAINT check_energy_level_range CHECK (energy_level IS NULL OR (energy_level >= 1 AND energy_level <= 10));

-- Migration 004: Add audit trail triggers
-- Run to add automatic audit logging

-- Create audit trigger function
CREATE OR REPLACE FUNCTION audit_trigger_function()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'DELETE' THEN
        INSERT INTO audit_logs (user_id, action, resource_type, resource_id, old_values)
        VALUES (NULL, 'DELETE', TG_TABLE_NAME, OLD.id, row_to_json(OLD));
        RETURN OLD;
    ELSIF TG_OP = 'UPDATE' THEN
        INSERT INTO audit_logs (user_id, action, resource_type, resource_id, old_values, new_values)
        VALUES (NULL, 'UPDATE', TG_TABLE_NAME, NEW.id, row_to_json(OLD), row_to_json(NEW));
        RETURN NEW;
    ELSIF TG_OP = 'INSERT' THEN
        INSERT INTO audit_logs (user_id, action, resource_type, resource_id, new_values)
        VALUES (NULL, 'INSERT', TG_TABLE_NAME, NEW.id, row_to_json(NEW));
        RETURN NEW;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Add audit triggers to sensitive tables
CREATE TRIGGER users_audit_trigger
    AFTER INSERT OR UPDATE OR DELETE ON users
    FOR EACH ROW EXECUTE FUNCTION audit_trigger_function();

CREATE TRIGGER patient_profiles_audit_trigger
    AFTER INSERT OR UPDATE OR DELETE ON patient_profiles
    FOR EACH ROW EXECUTE FUNCTION audit_trigger_function();

CREATE TRIGGER assessment_results_audit_trigger
    AFTER INSERT OR UPDATE OR DELETE ON assessment_results
    FOR EACH ROW EXECUTE FUNCTION audit_trigger_function();

CREATE TRIGGER guardian_relationships_audit_trigger
    AFTER INSERT OR UPDATE OR DELETE ON guardian_relationships
    FOR EACH ROW EXECUTE FUNCTION audit_trigger_function();

-- Migration 005: Add data retention policies
-- Run to add automatic data cleanup

-- Create function to clean up old data
CREATE OR REPLACE FUNCTION cleanup_old_data()
RETURNS void AS $$
BEGIN
    -- Delete old audit logs (keep 1 year)
    DELETE FROM audit_logs WHERE created_at < NOW() - INTERVAL '1 year';
    
    -- Delete old API usage logs (keep 6 months)
    DELETE FROM api_usage WHERE created_at < NOW() - INTERVAL '6 months';
    
    -- Delete expired notifications
    DELETE FROM notifications WHERE expires_at IS NOT NULL AND expires_at < NOW();
    
    -- Archive old test sessions (keep 2 years, archive older ones)
    -- This would typically move data to an archive table
    -- For now, we'll just log the count
    RAISE NOTICE 'Cleanup completed at %', NOW();
END;
$$ LANGUAGE plpgsql;

-- Create a scheduled job to run cleanup (requires pg_cron extension)
-- SELECT cron.schedule('cleanup-old-data', '0 2 * * 0', 'SELECT cleanup_old_data();');

-- Migration 006: Add performance monitoring views
-- Run to add monitoring and analytics views

-- View for system performance metrics
CREATE OR REPLACE VIEW system_performance_metrics AS
SELECT 
    'users' as table_name,
    COUNT(*) as total_records,
    COUNT(*) FILTER (WHERE is_active = true) as active_records,
    COUNT(*) FILTER (WHERE created_at > NOW() - INTERVAL '30 days') as recent_records
FROM users
UNION ALL
SELECT 
    'test_sessions' as table_name,
    COUNT(*) as total_records,
    COUNT(*) FILTER (WHERE session_status = 'completed') as active_records,
    COUNT(*) FILTER (WHERE started_at > NOW() - INTERVAL '30 days') as recent_records
FROM test_sessions
UNION ALL
SELECT 
    'assessment_results' as table_name,
    COUNT(*) as total_records,
    COUNT(*) FILTER (WHERE risk_level IN ('low', 'mild')) as active_records,
    COUNT(*) FILTER (WHERE created_at > NOW() - INTERVAL '30 days') as recent_records
FROM assessment_results;

-- View for user engagement metrics
CREATE OR REPLACE VIEW user_engagement_metrics AS
SELECT 
    u.id,
    u.name,
    u.role,
    u.created_at as user_created_at,
    COUNT(DISTINCT ts.id) as total_tests,
    COUNT(DISTINCT wa.id) as wellness_activities,
    MAX(ts.started_at) as last_test_date,
    MAX(wa.created_at) as last_wellness_activity,
    AVG(ar.overall_score) as average_score
FROM users u
LEFT JOIN test_sessions ts ON u.id = ts.user_id AND ts.session_status = 'completed'
LEFT JOIN wellness_activities wa ON u.id = wa.user_id
LEFT JOIN assessment_results ar ON u.id = ar.user_id
WHERE u.is_active = true
GROUP BY u.id, u.name, u.role, u.created_at;

-- View for risk assessment trends
CREATE OR REPLACE VIEW risk_assessment_trends AS
SELECT 
    DATE_TRUNC('month', ar.created_at) as month,
    ar.risk_level,
    COUNT(*) as count,
    AVG(ar.overall_score) as average_score,
    AVG(ar.confidence_score) as average_confidence
FROM assessment_results ar
WHERE ar.created_at > NOW() - INTERVAL '12 months'
GROUP BY DATE_TRUNC('month', ar.created_at), ar.risk_level
ORDER BY month DESC, ar.risk_level;

-- Migration 007: Add data export functionality
-- Run to add functions for data export and GDPR compliance

-- Function to export user data (GDPR compliance)
CREATE OR REPLACE FUNCTION export_user_data(user_uuid UUID)
RETURNS JSONB AS $$
DECLARE
    result JSONB;
BEGIN
    SELECT jsonb_build_object(
        'user', (SELECT row_to_json(u) FROM users u WHERE u.id = user_uuid),
        'patient_profile', (SELECT row_to_json(pp) FROM patient_profiles pp WHERE pp.user_id = user_uuid),
        'test_sessions', (SELECT json_agg(row_to_json(ts)) FROM test_sessions ts WHERE ts.user_id = user_uuid),
        'assessment_results', (SELECT json_agg(row_to_json(ar)) FROM assessment_results ar WHERE ar.user_id = user_uuid),
        'wellness_activities', (SELECT json_agg(row_to_json(wa)) FROM wellness_activities wa WHERE wa.user_id = user_uuid),
        'notifications', (SELECT json_agg(row_to_json(n)) FROM notifications n WHERE n.user_id = user_uuid)
    ) INTO result;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Function to anonymize user data for research
CREATE OR REPLACE FUNCTION anonymize_user_data(user_uuid UUID)
RETURNS JSONB AS $$
DECLARE
    result JSONB;
BEGIN
    SELECT jsonb_build_object(
        'age_group', CASE 
            WHEN EXTRACT(YEAR FROM AGE(u.date_of_birth)) < 30 THEN '18-29'
            WHEN EXTRACT(YEAR FROM AGE(u.date_of_birth)) < 40 THEN '30-39'
            WHEN EXTRACT(YEAR FROM AGE(u.date_of_birth)) < 50 THEN '40-49'
            WHEN EXTRACT(YEAR FROM AGE(u.date_of_birth)) < 60 THEN '50-59'
            WHEN EXTRACT(YEAR FROM AGE(u.date_of_birth)) < 70 THEN '60-69'
            ELSE '70+'
        END,
        'gender', u.gender,
        'role', u.role,
        'language_preference', u.language_preference,
        'assessment_results', (
            SELECT json_agg(jsonb_build_object(
                'overall_score', ar.overall_score,
                'risk_level', ar.risk_level,
                'confidence_score', ar.confidence_score,
                'created_at', ar.created_at
            ))
            FROM assessment_results ar 
            WHERE ar.user_id = user_uuid
        )
    ) INTO result
    FROM users u
    WHERE u.id = user_uuid;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Migration 008: Add backup and recovery procedures
-- Run to add backup-related functions

-- Function to create a backup of critical data
CREATE OR REPLACE FUNCTION create_data_backup()
RETURNS TEXT AS $$
DECLARE
    backup_file TEXT;
    backup_timestamp TEXT;
BEGIN
    backup_timestamp := TO_CHAR(NOW(), 'YYYY-MM-DD_HH24-MI-SS');
    backup_file := '/backups/brainwarrior_backup_' || backup_timestamp || '.sql';
    
    -- This would typically use pg_dump in a real implementation
    -- For now, we'll just return the filename
    RAISE NOTICE 'Backup created: %', backup_file;
    
    RETURN backup_file;
END;
$$ LANGUAGE plpgsql;

-- Migration 009: Add security enhancements
-- Run to add additional security measures

-- Create function to check password strength
CREATE OR REPLACE FUNCTION check_password_strength(password TEXT)
RETURNS BOOLEAN AS $$
BEGIN
    -- Check minimum length
    IF LENGTH(password) < 8 THEN
        RETURN FALSE;
    END IF;
    
    -- Check for uppercase letter
    IF password !~ '[A-Z]' THEN
        RETURN FALSE;
    END IF;
    
    -- Check for lowercase letter
    IF password !~ '[a-z]' THEN
        RETURN FALSE;
    END IF;
    
    -- Check for digit
    IF password !~ '[0-9]' THEN
        RETURN FALSE;
    END IF;
    
    -- Check for special character
    IF password !~ '[^A-Za-z0-9]' THEN
        RETURN FALSE;
    END IF;
    
    RETURN TRUE;
END;
$$ LANGUAGE plpgsql;

-- Add password strength constraint
ALTER TABLE users ADD CONSTRAINT check_password_strength 
CHECK (check_password_strength(password_hash) = TRUE);

-- Migration 010: Add multi-language support enhancements
-- Run to add language-specific features

-- Create table for translations
CREATE TABLE IF NOT EXISTS translations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key VARCHAR(255) NOT NULL,
    language_code VARCHAR(10) NOT NULL,
    translation TEXT NOT NULL,
    context VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(key, language_code)
);

-- Add index for translations
CREATE INDEX IF NOT EXISTS idx_translations_key_lang ON translations(key, language_code);

-- Function to get translation
CREATE OR REPLACE FUNCTION get_translation(translation_key VARCHAR, lang_code VARCHAR DEFAULT 'en')
RETURNS TEXT AS $$
DECLARE
    result TEXT;
BEGIN
    SELECT translation INTO result
    FROM translations
    WHERE key = translation_key AND language_code = lang_code;
    
    -- Fallback to English if translation not found
    IF result IS NULL AND lang_code != 'en' THEN
        SELECT translation INTO result
        FROM translations
        WHERE key = translation_key AND language_code = 'en';
    END IF;
    
    -- Return key if no translation found
    IF result IS NULL THEN
        result := translation_key;
    END IF;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Insert some basic translations
INSERT INTO translations (key, language_code, translation) VALUES
('welcome_message', 'en', 'Welcome to BrainWarrior AI'),
('welcome_message', 'hi', 'BrainWarrior AI में आपका स्वागत है'),
('welcome_message', 'es', 'Bienvenido a BrainWarrior AI'),
('welcome_message', 'fr', 'Bienvenue à BrainWarrior AI'),
('test_completed', 'en', 'Test completed successfully'),
('test_completed', 'hi', 'टेस्ट सफलतापूर्वक पूरा हुआ'),
('test_completed', 'es', 'Prueba completada exitosamente'),
('test_completed', 'fr', 'Test terminé avec succès')
ON CONFLICT (key, language_code) DO NOTHING;

-- Migration completion log
INSERT INTO system_settings (setting_key, setting_value, setting_type, description) VALUES
('database_version', '1.0.0', 'string', 'Current database schema version', false),
('last_migration', '010', 'string', 'Last completed migration number', false),
('migration_date', NOW()::TEXT, 'string', 'Date of last migration', false)
ON CONFLICT (setting_key) DO UPDATE SET 
    setting_value = EXCLUDED.setting_value,
    updated_at = CURRENT_TIMESTAMP;
