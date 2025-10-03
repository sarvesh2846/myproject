// Database Configuration for BrainWarrior AI
// This file contains database connection settings and utilities

const { Pool } = require('pg');

// Database configuration
const dbConfig = {
  development: {
    user: process.env.DB_USER || 'brainwarrior_user',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'brainwarrior_ai',
    password: process.env.DB_PASSWORD || 'secure_password',
    port: process.env.DB_PORT || 5432,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
    max: 20, // Maximum number of clients in the pool
    idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
    connectionTimeoutMillis: 2000, // Return an error after 2 seconds if connection could not be established
  },
  production: {
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT || 5432,
    ssl: { rejectUnauthorized: false },
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
  },
  test: {
    user: process.env.DB_USER || 'brainwarrior_test',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'brainwarrior_ai_test',
    password: process.env.DB_PASSWORD || 'test_password',
    port: process.env.DB_PORT || 5432,
    ssl: false,
    max: 5,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
  }
};

// Create database pool
const environment = process.env.NODE_ENV || 'development';
const pool = new Pool(dbConfig[environment]);

// Database utility functions
class DatabaseService {
  constructor() {
    this.pool = pool;
  }

  // Execute a query with parameters
  async query(text, params) {
    const start = Date.now();
    try {
      const res = await this.pool.query(text, params);
      const duration = Date.now() - start;
      console.log('Executed query', { text, duration, rows: res.rowCount });
      return res;
    } catch (error) {
      console.error('Database query error:', error);
      throw error;
    }
  }

  // Get a client from the pool
  async getClient() {
    return await this.pool.connect();
  }

  // Begin a transaction
  async beginTransaction() {
    const client = await this.getClient();
    await client.query('BEGIN');
    return client;
  }

  // Commit a transaction
  async commitTransaction(client) {
    await client.query('COMMIT');
    client.release();
  }

  // Rollback a transaction
  async rollbackTransaction(client) {
    await client.query('ROLLBACK');
    client.release();
  }

  // Health check
  async healthCheck() {
    try {
      const result = await this.query('SELECT NOW()');
      return { status: 'healthy', timestamp: result.rows[0].now };
    } catch (error) {
      return { status: 'unhealthy', error: error.message };
    }
  }

  // Close the pool
  async close() {
    await this.pool.end();
  }
}

// User-related database operations
class UserService extends DatabaseService {
  // Create a new user
  async createUser(userData) {
    const { email, password_hash, name, role, language_preference, date_of_birth, gender, phone, address } = userData;
    
    const query = `
      INSERT INTO users (email, password_hash, name, role, language_preference, date_of_birth, gender, phone, address)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING id, email, name, role, language_preference, created_at
    `;
    
    const values = [email, password_hash, name, role, language_preference, date_of_birth, gender, phone, address];
    const result = await this.query(query, values);
    return result.rows[0];
  }

  // Get user by email
  async getUserByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = $1 AND is_active = true';
    const result = await this.query(query, [email]);
    return result.rows[0];
  }

  // Get user by ID
  async getUserById(id) {
    const query = 'SELECT * FROM users WHERE id = $1 AND is_active = true';
    const result = await this.query(query, [id]);
    return result.rows[0];
  }

  // Update user profile
  async updateUser(id, updateData) {
    const fields = Object.keys(updateData);
    const values = Object.values(updateData);
    const setClause = fields.map((field, index) => `${field} = $${index + 2}`).join(', ');
    
    const query = `
      UPDATE users 
      SET ${setClause}, updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING *
    `;
    
    const result = await this.query(query, [id, ...values]);
    return result.rows[0];
  }

  // Create patient profile
  async createPatientProfile(patientData) {
    const { user_id, medical_history, current_medications, allergies, family_history, guardian_id } = patientData;
    
    const query = `
      INSERT INTO patient_profiles (user_id, medical_history, current_medications, allergies, family_history, guardian_id)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    
    const values = [user_id, medical_history, current_medications, allergies, family_history, guardian_id];
    const result = await this.query(query, values);
    return result.rows[0];
  }
}

// Test session operations
class TestSessionService extends DatabaseService {
  // Create a new test session
  async createTestSession(sessionData) {
    const { user_id, test_type, device_info, browser_info, ip_address, user_agent } = sessionData;
    
    const query = `
      INSERT INTO test_sessions (user_id, test_type, device_info, browser_info, ip_address, user_agent)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    
    const values = [user_id, test_type, device_info, browser_info, ip_address, user_agent];
    const result = await this.query(query, values);
    return result.rows[0];
  }

  // Complete a test session
  async completeTestSession(sessionId, duration) {
    const query = `
      UPDATE test_sessions 
      SET session_status = 'completed', completed_at = CURRENT_TIMESTAMP, total_duration_seconds = $2
      WHERE id = $1
      RETURNING *
    `;
    
    const result = await this.query(query, [sessionId, duration]);
    return result.rows[0];
  }

  // Get user's test history
  async getUserTestHistory(userId, limit = 10) {
    const query = `
      SELECT ts.*, ar.overall_score, ar.risk_level
      FROM test_sessions ts
      LEFT JOIN assessment_results ar ON ts.id = ar.session_id
      WHERE ts.user_id = $1 AND ts.session_status = 'completed'
      ORDER BY ts.started_at DESC
      LIMIT $2
    `;
    
    const result = await this.query(query, [userId, limit]);
    return result.rows;
  }
}

// Assessment results operations
class AssessmentService extends DatabaseService {
  // Save cognitive test results
  async saveCognitiveResults(resultsData) {
    const { session_id, test_category, subtest_name, raw_score, normalized_score, time_taken_seconds, response_data, ai_analysis } = resultsData;
    
    const query = `
      INSERT INTO cognitive_test_results (session_id, test_category, subtest_name, raw_score, normalized_score, time_taken_seconds, response_data, ai_analysis)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
    `;
    
    const values = [session_id, test_category, subtest_name, raw_score, normalized_score, time_taken_seconds, response_data, ai_analysis];
    const result = await this.query(query, values);
    return result.rows[0];
  }

  // Save speech analysis results
  async saveSpeechResults(resultsData) {
    const { session_id, audio_file_url, transcription, speech_rate, voice_quality_score, ai_insights } = resultsData;
    
    const query = `
      INSERT INTO speech_analysis_results (session_id, audio_file_url, transcription, speech_rate, voice_quality_score, ai_insights)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    
    const values = [session_id, audio_file_url, transcription, speech_rate, voice_quality_score, ai_insights];
    const result = await this.query(query, values);
    return result.rows[0];
  }

  // Save overall assessment results
  async saveAssessmentResults(assessmentData) {
    const { user_id, session_id, overall_score, risk_level, confidence_score, domain_scores, recommendations, ai_summary } = assessmentData;
    
    const query = `
      INSERT INTO assessment_results (user_id, session_id, overall_score, risk_level, confidence_score, domain_scores, recommendations, ai_summary)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
    `;
    
    const values = [user_id, session_id, overall_score, risk_level, confidence_score, domain_scores, recommendations, ai_summary];
    const result = await this.query(query, values);
    return result.rows[0];
  }

  // Get user's assessment history
  async getUserAssessmentHistory(userId) {
    const query = `
      SELECT ar.*, ts.test_type, ts.started_at
      FROM assessment_results ar
      JOIN test_sessions ts ON ar.session_id = ts.id
      WHERE ar.user_id = $1
      ORDER BY ar.created_at DESC
    `;
    
    const result = await this.query(query, [userId]);
    return result.rows;
  }
}

// Wellness activities operations
class WellnessService extends DatabaseService {
  // Record wellness activity
  async recordWellnessActivity(activityData) {
    const { user_id, activity_type, activity_name, duration_minutes, completion_status, notes, mood_rating, energy_level } = activityData;
    
    const query = `
      INSERT INTO wellness_activities (user_id, activity_type, activity_name, duration_minutes, completion_status, notes, mood_rating, energy_level)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
    `;
    
    const values = [user_id, activity_type, activity_name, duration_minutes, completion_status, notes, mood_rating, energy_level];
    const result = await this.query(query, values);
    return result.rows[0];
  }

  // Get wellness tips
  async getWellnessTips(category = null, limit = 10) {
    let query = 'SELECT * FROM wellness_tips WHERE is_active = true';
    const values = [];
    
    if (category) {
      query += ' AND category = $1';
      values.push(category);
    }
    
    query += ' ORDER BY created_at DESC LIMIT $' + (values.length + 1);
    values.push(limit);
    
    const result = await this.query(query, values);
    return result.rows;
  }

  // Get user's wellness activity history
  async getUserWellnessHistory(userId, limit = 20) {
    const query = `
      SELECT * FROM wellness_activities 
      WHERE user_id = $1 
      ORDER BY created_at DESC 
      LIMIT $2
    `;
    
    const result = await this.query(query, [userId, limit]);
    return result.rows;
  }
}

// Notification operations
class NotificationService extends DatabaseService {
  // Create notification
  async createNotification(notificationData) {
    const { user_id, title, message, notification_type, priority, action_url, expires_at } = notificationData;
    
    const query = `
      INSERT INTO notifications (user_id, title, message, notification_type, priority, action_url, expires_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `;
    
    const values = [user_id, title, message, notification_type, priority, action_url, expires_at];
    const result = await this.query(query, values);
    return result.rows[0];
  }

  // Get user notifications
  async getUserNotifications(userId, unreadOnly = false) {
    let query = 'SELECT * FROM notifications WHERE user_id = $1';
    const values = [userId];
    
    if (unreadOnly) {
      query += ' AND is_read = false';
    }
    
    query += ' ORDER BY created_at DESC';
    
    const result = await this.query(query, values);
    return result.rows;
  }

  // Mark notification as read
  async markNotificationAsRead(notificationId) {
    const query = `
      UPDATE notifications 
      SET is_read = true, read_at = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING *
    `;
    
    const result = await this.query(query, [notificationId]);
    return result.rows[0];
  }
}

// Guardian relationship operations
class GuardianService extends DatabaseService {
  // Create guardian relationship
  async createGuardianRelationship(relationshipData) {
    const { guardian_id, patient_id, relationship_type, access_level, is_primary } = relationshipData;
    
    const query = `
      INSERT INTO guardian_relationships (guardian_id, patient_id, relationship_type, access_level, is_primary)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    
    const values = [guardian_id, patient_id, relationship_type, access_level, is_primary];
    const result = await this.query(query, values);
    return result.rows[0];
  }

  // Get guardian's patients
  async getGuardianPatients(guardianId) {
    const query = `
      SELECT u.*, pp.medical_history, gr.relationship_type, gr.access_level, gr.is_primary
      FROM guardian_relationships gr
      JOIN users u ON gr.patient_id = u.id
      LEFT JOIN patient_profiles pp ON u.id = pp.user_id
      WHERE gr.guardian_id = $1 AND u.is_active = true
      ORDER BY gr.is_primary DESC, u.name
    `;
    
    const result = await this.query(query, [guardianId]);
    return result.rows;
  }

  // Get patient's guardians
  async getPatientGuardians(patientId) {
    const query = `
      SELECT u.*, gr.relationship_type, gr.access_level, gr.is_primary
      FROM guardian_relationships gr
      JOIN users u ON gr.guardian_id = u.id
      WHERE gr.patient_id = $1 AND u.is_active = true
      ORDER BY gr.is_primary DESC, u.name
    `;
    
    const result = await this.query(query, [patientId]);
    return result.rows;
  }
}

// Export services
module.exports = {
  DatabaseService,
  UserService,
  TestSessionService,
  AssessmentService,
  WellnessService,
  NotificationService,
  GuardianService,
  pool
};

// Environment variables needed:
// DB_USER - Database username
// DB_HOST - Database host
// DB_NAME - Database name
// DB_PASSWORD - Database password
// DB_PORT - Database port (default: 5432)
// NODE_ENV - Environment (development, production, test)
