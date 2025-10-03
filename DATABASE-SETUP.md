# BrainWarrior AI Database Setup Guide

This guide provides comprehensive instructions for setting up the database for the BrainWarrior AI platform.

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Database Installation](#database-installation)
3. [Schema Setup](#schema-setup)
4. [Configuration](#configuration)
5. [Migrations](#migrations)
6. [Security](#security)
7. [Backup & Recovery](#backup--recovery)
8. [Monitoring](#monitoring)
9. [Troubleshooting](#troubleshooting)

## 🔧 Prerequisites

### Required Software
- PostgreSQL 13+ (recommended: PostgreSQL 15)
- Node.js 18+ (for database configuration)
- pgAdmin (optional, for GUI management)

### System Requirements
- Minimum 4GB RAM
- 20GB free disk space
- Network access for remote connections (if needed)

## 🗄️ Database Installation

### 1. Install PostgreSQL

#### Ubuntu/Debian
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

#### macOS (using Homebrew)
```bash
brew install postgresql
brew services start postgresql
```

#### Windows
Download and install from [PostgreSQL Official Website](https://www.postgresql.org/download/windows/)

### 2. Create Database and User

```bash
# Switch to postgres user
sudo -u postgres psql

# Create database
CREATE DATABASE brainwarrior_ai;

# Create user
CREATE USER brainwarrior_user WITH PASSWORD 'secure_password';

# Grant privileges
GRANT ALL PRIVILEGES ON DATABASE brainwarrior_ai TO brainwarrior_user;

# Exit psql
\q
```

## 🏗️ Schema Setup

### 1. Run Initial Schema

```bash
# Connect to the database
psql -U brainwarrior_user -d brainwarrior_ai -f database-schema.sql
```

### 2. Run Migrations

```bash
# Run all migrations
psql -U brainwarrior_user -d brainwarrior_ai -f database-migrations.sql
```

### 3. Verify Installation

```bash
# Connect and check tables
psql -U brainwarrior_user -d brainwarrior_ai

# List all tables
\dt

# Check system settings
SELECT * FROM system_settings;

# Exit
\q
```

## ⚙️ Configuration

### 1. Environment Variables

Create a `.env` file in your project root:

```env
# Database Configuration
DB_USER=brainwarrior_user
DB_HOST=localhost
DB_NAME=brainwarrior_ai
DB_PASSWORD=secure_password
DB_PORT=5432

# Application Configuration
NODE_ENV=development
JWT_SECRET=your_jwt_secret_here
ENCRYPTION_KEY=your_encryption_key_here

# Google Translate API
GOOGLE_TRANSLATE_API_KEY=your_google_translate_key

# File Upload Configuration
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=10485760

# Email Configuration (for notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

### 2. Database Connection Test

```javascript
// test-db-connection.js
const { pool } = require('./database-config');

async function testConnection() {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT NOW()');
    console.log('Database connected successfully:', result.rows[0]);
    client.release();
  } catch (error) {
    console.error('Database connection failed:', error);
  } finally {
    await pool.end();
  }
}

testConnection();
```

## 🔄 Migrations

### Running Migrations

```bash
# Run specific migration
psql -U brainwarrior_user -d brainwarrior_ai -f migration-001.sql

# Run all migrations in order
for file in migration-*.sql; do
  echo "Running $file..."
  psql -U brainwarrior_user -d brainwarrior_ai -f "$file"
done
```

### Creating New Migrations

1. Create a new migration file: `migration-011-description.sql`
2. Add your SQL changes
3. Update the migration log in `system_settings`
4. Test the migration on a development database first

## 🔒 Security

### 1. Database Security

```sql
-- Create read-only user for reporting
CREATE USER brainwarrior_readonly WITH PASSWORD 'readonly_password';
GRANT CONNECT ON DATABASE brainwarrior_ai TO brainwarrior_readonly;
GRANT USAGE ON SCHEMA public TO brainwarrior_readonly;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO brainwarrior_readonly;

-- Set up row-level security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE patient_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessment_results ENABLE ROW LEVEL SECURITY;

-- Create policies (example for users table)
CREATE POLICY user_access_policy ON users
  FOR ALL TO brainwarrior_user
  USING (id = current_setting('app.current_user_id')::uuid);
```

### 2. Connection Security

```javascript
// Use SSL in production
const dbConfig = {
  ssl: process.env.NODE_ENV === 'production' ? {
    rejectUnauthorized: false,
    ca: fs.readFileSync('path/to/ca-cert.pem').toString()
  } : false
};
```

### 3. Data Encryption

```sql
-- Enable encryption for sensitive columns
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Example: Encrypt sensitive data
UPDATE users SET 
  phone = pgp_sym_encrypt(phone, 'encryption_key'),
  address = pgp_sym_encrypt(address, 'encryption_key')
WHERE phone IS NOT NULL;
```

## 💾 Backup & Recovery

### 1. Automated Backups

```bash
#!/bin/bash
# backup-database.sh

BACKUP_DIR="/backups"
DB_NAME="brainwarrior_ai"
DB_USER="brainwarrior_user"
DATE=$(date +%Y%m%d_%H%M%S)

# Create backup
pg_dump -U $DB_USER -h localhost $DB_NAME | gzip > $BACKUP_DIR/brainwarrior_backup_$DATE.sql.gz

# Keep only last 7 days of backups
find $BACKUP_DIR -name "brainwarrior_backup_*.sql.gz" -mtime +7 -delete

echo "Backup completed: brainwarrior_backup_$DATE.sql.gz"
```

### 2. Restore from Backup

```bash
# Restore from backup
gunzip -c brainwarrior_backup_20240115_120000.sql.gz | psql -U brainwarrior_user -d brainwarrior_ai
```

### 3. Point-in-Time Recovery

```bash
# Enable WAL archiving in postgresql.conf
wal_level = replica
archive_mode = on
archive_command = 'cp %p /backups/wal/%f'

# Create base backup
pg_basebackup -D /backups/base -Ft -z -P

# Restore to specific point in time
pg_recovery_target_time = '2024-01-15 12:00:00'
```

## 📊 Monitoring

### 1. Performance Monitoring

```sql
-- Check database size
SELECT pg_size_pretty(pg_database_size('brainwarrior_ai'));

-- Check table sizes
SELECT 
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size
FROM pg_tables 
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;

-- Check slow queries
SELECT query, mean_time, calls, total_time
FROM pg_stat_statements
ORDER BY mean_time DESC
LIMIT 10;
```

### 2. Health Checks

```javascript
// health-check.js
const { DatabaseService } = require('./database-config');

async function healthCheck() {
  const db = new DatabaseService();
  
  try {
    // Check connection
    const health = await db.healthCheck();
    console.log('Database Health:', health);
    
    // Check table counts
    const result = await db.query(`
      SELECT 
        (SELECT COUNT(*) FROM users) as users,
        (SELECT COUNT(*) FROM test_sessions) as test_sessions,
        (SELECT COUNT(*) FROM assessment_results) as assessments
    `);
    
    console.log('Table Counts:', result.rows[0]);
    
  } catch (error) {
    console.error('Health check failed:', error);
  }
}

healthCheck();
```

## 🐛 Troubleshooting

### Common Issues

#### 1. Connection Refused
```bash
# Check if PostgreSQL is running
sudo systemctl status postgresql

# Check port
netstat -tlnp | grep 5432

# Check firewall
sudo ufw status
```

#### 2. Authentication Failed
```bash
# Check pg_hba.conf
sudo nano /etc/postgresql/15/main/pg_hba.conf

# Restart PostgreSQL
sudo systemctl restart postgresql
```

#### 3. Permission Denied
```sql
-- Grant necessary permissions
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO brainwarrior_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO brainwarrior_user;
```

#### 4. Out of Disk Space
```bash
# Check disk usage
df -h

# Clean up old logs
sudo journalctl --vacuum-time=7d

# Clean up old backups
find /backups -name "*.sql.gz" -mtime +30 -delete
```

### Performance Issues

#### 1. Slow Queries
```sql
-- Enable query logging
ALTER SYSTEM SET log_statement = 'all';
ALTER SYSTEM SET log_min_duration_statement = 1000;
SELECT pg_reload_conf();

-- Check for missing indexes
SELECT schemaname, tablename, attname, n_distinct, correlation
FROM pg_stats
WHERE schemaname = 'public'
ORDER BY n_distinct DESC;
```

#### 2. High Memory Usage
```sql
-- Check active connections
SELECT count(*) FROM pg_stat_activity;

-- Check memory settings
SHOW shared_buffers;
SHOW work_mem;
SHOW maintenance_work_mem;
```

## 📚 Additional Resources

### Documentation
- [PostgreSQL Official Documentation](https://www.postgresql.org/docs/)
- [Node.js PostgreSQL Driver](https://node-postgres.com/)
- [Database Design Best Practices](https://www.postgresql.org/docs/current/ddl.html)

### Tools
- [pgAdmin](https://www.pgadmin.org/) - GUI for PostgreSQL
- [DBeaver](https://dbeaver.io/) - Universal database tool
- [PostgREST](https://postgrest.org/) - Auto-generated REST API

### Monitoring Tools
- [pg_stat_statements](https://www.postgresql.org/docs/current/pgstatstatements.html)
- [pgAdmin Dashboard](https://www.pgadmin.org/docs/pgadmin4/latest/dashboard.html)
- [Prometheus PostgreSQL Exporter](https://github.com/prometheus-community/postgres_exporter)

## 🚀 Production Deployment

### 1. Production Checklist
- [ ] SSL/TLS encryption enabled
- [ ] Strong passwords and authentication
- [ ] Regular backups configured
- [ ] Monitoring and alerting set up
- [ ] Performance tuning completed
- [ ] Security policies implemented
- [ ] Disaster recovery plan in place

### 2. Scaling Considerations
- Connection pooling (PgBouncer)
- Read replicas for reporting
- Partitioning for large tables
- Caching layer (Redis)
- Load balancing

### 3. Maintenance Schedule
- Daily: Automated backups
- Weekly: Performance monitoring
- Monthly: Security updates
- Quarterly: Capacity planning

---

For additional support or questions, please refer to the main project documentation or contact the development team.
