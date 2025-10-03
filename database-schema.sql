-- BrainWarrior AI Database Schema
-- Comprehensive database structure for the dementia detection platform

-- Enable UUID extension for unique identifiers
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table - stores all user types (patients, guardians, doctors, faculty, admin)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('patient', 'guardian', 'doctor', 'faculty', 'admin')),
    language_preference VARCHAR(10) DEFAULT 'en',
    date_of_birth DATE,
    gender VARCHAR(20),
    phone VARCHAR(20),
    address TEXT,
    emergency_contact_name VARCHAR(255),
    emergency_contact_phone VARCHAR(20),
    profile_image_url TEXT,
    is_active BOOLEAN DEFAULT true,
    email_verified BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP WITH TIME ZONE
);

-- Patient profiles - extended information for patients
CREATE TABLE patient_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    medical_history TEXT,
    current_medications TEXT,
    allergies TEXT,
    family_history TEXT,
    baseline_cognitive_score INTEGER,
    risk_factors JSONB,
    guardian_id UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Guardian relationships - links guardians to patients
CREATE TABLE guardian_relationships (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    guardian_id UUID REFERENCES users(id) ON DELETE CASCADE,
    patient_id UUID REFERENCES users(id) ON DELETE CASCADE,
    relationship_type VARCHAR(50) NOT NULL, -- 'spouse', 'child', 'parent', 'sibling', 'friend', 'caregiver'
    access_level VARCHAR(20) DEFAULT 'view' CHECK (access_level IN ('view', 'manage', 'full')),
    is_primary BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(guardian_id, patient_id)
);

-- Test sessions - tracks each test attempt
CREATE TABLE test_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    test_type VARCHAR(50) NOT NULL, -- 'cognitive', 'speech', 'picture', 'memory', 'attention'
    session_status VARCHAR(20) DEFAULT 'in_progress' CHECK (session_status IN ('in_progress', 'completed', 'abandoned')),
    started_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP WITH TIME ZONE,
    total_duration_seconds INTEGER,
    device_info JSONB,
    browser_info JSONB,
    ip_address INET,
    user_agent TEXT
);

-- Cognitive test results
CREATE TABLE cognitive_test_results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID REFERENCES test_sessions(id) ON DELETE CASCADE,
    test_category VARCHAR(50) NOT NULL, -- 'memory', 'attention', 'executive_function', 'language', 'visuospatial'
    subtest_name VARCHAR(100),
    raw_score INTEGER,
    normalized_score DECIMAL(5,2),
    percentile_rank INTEGER,
    time_taken_seconds INTEGER,
    accuracy_percentage DECIMAL(5,2),
    response_data JSONB, -- stores detailed responses
    ai_analysis JSONB, -- stores AI-generated insights
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Speech analysis results
CREATE TABLE speech_analysis_results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID REFERENCES test_sessions(id) ON DELETE CASCADE,
    audio_file_url TEXT,
    transcription TEXT,
    speech_rate DECIMAL(5,2), -- words per minute
    pause_frequency DECIMAL(5,2),
    average_pause_duration DECIMAL(5,2),
    voice_quality_score DECIMAL(5,2),
    language_complexity_score DECIMAL(5,2),
    sentiment_analysis JSONB,
    prosody_analysis JSONB,
    ai_insights JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Picture test results
CREATE TABLE picture_test_results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID REFERENCES test_sessions(id) ON DELETE CASCADE,
    test_image_url TEXT,
    user_drawing_url TEXT,
    recognition_accuracy DECIMAL(5,2),
    spatial_accuracy DECIMAL(5,2),
    drawing_time_seconds INTEGER,
    geometric_analysis JSONB,
    symmetry_score DECIMAL(5,2),
    error_analysis JSONB,
    ai_interpretation JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Overall assessment results
CREATE TABLE assessment_results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    session_id UUID REFERENCES test_sessions(id) ON DELETE CASCADE,
    overall_score DECIMAL(5,2),
    risk_level VARCHAR(20) CHECK (risk_level IN ('low', 'mild', 'moderate', 'high')),
    confidence_score DECIMAL(5,2),
    domain_scores JSONB, -- scores for different cognitive domains
    recommendations JSONB,
    ai_summary TEXT,
    clinical_notes TEXT,
    requires_follow_up BOOLEAN DEFAULT false,
    follow_up_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Wellness activities tracking
CREATE TABLE wellness_activities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    activity_type VARCHAR(50) NOT NULL, -- 'yoga', 'exercise', 'meditation', 'reading', 'puzzle'
    activity_name VARCHAR(255),
    duration_minutes INTEGER,
    difficulty_level VARCHAR(20),
    completion_status VARCHAR(20) DEFAULT 'completed' CHECK (completion_status IN ('completed', 'partial', 'skipped')),
    notes TEXT,
    mood_rating INTEGER CHECK (mood_rating >= 1 AND mood_rating <= 10),
    energy_level INTEGER CHECK (energy_level >= 1 AND energy_level <= 10),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Daily wellness tips and user interactions
CREATE TABLE wellness_tips (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    category VARCHAR(50), -- 'exercise', 'nutrition', 'mental_health', 'social', 'sleep'
    difficulty_level VARCHAR(20),
    estimated_time_minutes INTEGER,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE user_wellness_tips (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    tip_id UUID REFERENCES wellness_tips(id) ON DELETE CASCADE,
    is_completed BOOLEAN DEFAULT false,
    completed_at TIMESTAMP WITH TIME ZONE,
    user_rating INTEGER CHECK (user_rating >= 1 AND user_rating <= 5),
    user_feedback TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, tip_id)
);

-- Notifications and alerts
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    notification_type VARCHAR(50) NOT NULL, -- 'test_reminder', 'result_ready', 'wellness_tip', 'system'
    priority VARCHAR(20) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
    is_read BOOLEAN DEFAULT false,
    read_at TIMESTAMP WITH TIME ZONE,
    action_url TEXT,
    expires_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- System settings and configuration
CREATE TABLE system_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    setting_type VARCHAR(50) DEFAULT 'string', -- 'string', 'number', 'boolean', 'json'
    description TEXT,
    is_public BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Audit log for tracking important actions
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    resource_type VARCHAR(50),
    resource_id UUID,
    old_values JSONB,
    new_values JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- API usage tracking
CREATE TABLE api_usage (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    endpoint VARCHAR(255) NOT NULL,
    method VARCHAR(10) NOT NULL,
    status_code INTEGER,
    response_time_ms INTEGER,
    request_size_bytes INTEGER,
    response_size_bytes INTEGER,
    ip_address INET,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- File uploads and media
CREATE TABLE file_uploads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    file_name VARCHAR(255) NOT NULL,
    file_path TEXT NOT NULL,
    file_size_bytes BIGINT,
    mime_type VARCHAR(100),
    file_type VARCHAR(50), -- 'audio', 'image', 'document', 'video'
    upload_purpose VARCHAR(50), -- 'test_audio', 'profile_image', 'document'
    is_processed BOOLEAN DEFAULT false,
    processing_status VARCHAR(50) DEFAULT 'pending',
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Research and analytics data (anonymized)
CREATE TABLE research_data (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    data_type VARCHAR(50) NOT NULL, -- 'test_result', 'demographic', 'behavioral'
    anonymized_user_id VARCHAR(100), -- hashed user ID
    data JSONB NOT NULL,
    age_group VARCHAR(20),
    gender VARCHAR(20),
    region VARCHAR(100),
    consent_given BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_created_at ON users(created_at);
CREATE INDEX idx_test_sessions_user_id ON test_sessions(user_id);
CREATE INDEX idx_test_sessions_test_type ON test_sessions(test_type);
CREATE INDEX idx_test_sessions_started_at ON test_sessions(started_at);
CREATE INDEX idx_cognitive_results_session_id ON cognitive_test_results(session_id);
CREATE INDEX idx_speech_results_session_id ON speech_analysis_results(session_id);
CREATE INDEX idx_picture_results_session_id ON picture_test_results(session_id);
CREATE INDEX idx_assessment_results_user_id ON assessment_results(user_id);
CREATE INDEX idx_assessment_results_created_at ON assessment_results(created_at);
CREATE INDEX idx_wellness_activities_user_id ON wellness_activities(user_id);
CREATE INDEX idx_wellness_activities_created_at ON wellness_activities(created_at);
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);
CREATE INDEX idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at);
CREATE INDEX idx_guardian_relationships_guardian_id ON guardian_relationships(guardian_id);
CREATE INDEX idx_guardian_relationships_patient_id ON guardian_relationships(patient_id);

-- Triggers for updating timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_patient_profiles_updated_at BEFORE UPDATE ON patient_profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_system_settings_updated_at BEFORE UPDATE ON system_settings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Sample data for testing
INSERT INTO system_settings (setting_key, setting_value, setting_type, description, is_public) VALUES
('app_name', 'BrainWarrior AI', 'string', 'Application name', true),
('app_version', '1.0.0', 'string', 'Current application version', true),
('max_test_duration_minutes', '60', 'number', 'Maximum allowed test duration', false),
('ai_model_version', 'v2.1', 'string', 'Current AI model version', false),
('supported_languages', '["en", "hi", "mr", "ta", "te", "bn", "gu", "kn", "ml", "pa", "ur", "es", "fr", "de", "zh", "ja", "ko", "ar"]', 'json', 'Supported languages', true);

-- Sample wellness tips
INSERT INTO wellness_tips (title, content, category, difficulty_level, estimated_time_minutes) VALUES
('Daily Memory Exercise', 'Spend 10 minutes each day practicing memory exercises like recalling your day or memorizing a short poem.', 'mental_health', 'easy', 10),
('Physical Activity', 'Engage in 30 minutes of moderate physical activity daily to improve blood flow to the brain.', 'exercise', 'medium', 30),
('Social Connection', 'Make time for meaningful conversations with friends or family members to maintain social connections.', 'social', 'easy', 15),
('Mindful Meditation', 'Practice 10 minutes of mindfulness meditation to reduce stress and improve focus.', 'mental_health', 'medium', 10),
('Brain-Boosting Nutrition', 'Include omega-3 rich foods like fish, nuts, and seeds in your diet for better brain health.', 'nutrition', 'easy', 5);

-- Create views for common queries
CREATE VIEW user_dashboard_stats AS
SELECT 
    u.id,
    u.name,
    u.role,
    COUNT(DISTINCT ts.id) as total_tests,
    COUNT(DISTINCT ar.id) as completed_assessments,
    AVG(ar.overall_score) as average_score,
    MAX(ar.created_at) as last_assessment_date
FROM users u
LEFT JOIN test_sessions ts ON u.id = ts.user_id AND ts.session_status = 'completed'
LEFT JOIN assessment_results ar ON u.id = ar.user_id
GROUP BY u.id, u.name, u.role;

CREATE VIEW guardian_patient_summary AS
SELECT 
    g.id as guardian_id,
    g.name as guardian_name,
    p.id as patient_id,
    p.name as patient_name,
    gr.relationship_type,
    gr.access_level,
    COUNT(DISTINCT ts.id) as patient_test_count,
    MAX(ar.created_at) as last_assessment_date,
    AVG(ar.overall_score) as patient_average_score
FROM users g
JOIN guardian_relationships gr ON g.id = gr.guardian_id
JOIN users p ON gr.patient_id = p.id
LEFT JOIN test_sessions ts ON p.id = ts.user_id AND ts.session_status = 'completed'
LEFT JOIN assessment_results ar ON p.id = ar.user_id
WHERE g.role = 'guardian' AND p.role = 'patient'
GROUP BY g.id, g.name, p.id, p.name, gr.relationship_type, gr.access_level;

-- Comments and documentation
COMMENT ON TABLE users IS 'Main users table storing all user types with authentication and profile information';
COMMENT ON TABLE patient_profiles IS 'Extended profile information specific to patients including medical history';
COMMENT ON TABLE guardian_relationships IS 'Defines relationships between guardians and patients with access levels';
COMMENT ON TABLE test_sessions IS 'Tracks each test attempt with session metadata';
COMMENT ON TABLE cognitive_test_results IS 'Detailed results from cognitive assessments';
COMMENT ON TABLE speech_analysis_results IS 'Results from speech pattern analysis tests';
COMMENT ON TABLE picture_test_results IS 'Results from visual recognition and drawing tests';
COMMENT ON TABLE assessment_results IS 'Overall assessment results combining all test types';
COMMENT ON TABLE wellness_activities IS 'Tracks user engagement with wellness activities';
COMMENT ON TABLE notifications IS 'System notifications and alerts for users';
COMMENT ON TABLE audit_logs IS 'Audit trail for important system actions';
COMMENT ON TABLE research_data IS 'Anonymized data for research and analytics purposes';

-- Security considerations
-- 1. All sensitive data should be encrypted at rest
-- 2. PII should be masked in logs and exports
-- 3. Regular backups should be maintained
-- 4. Access controls should be implemented at the application level
-- 5. GDPR compliance measures should be in place for EU users
