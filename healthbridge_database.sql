-- HealthBridge Database Schema
-- Created for: Nupur Ingale, Anjali Mare, Payal Choudhary
-- St John College of Engineering and Management

-- Create Database
CREATE DATABASE IF NOT EXISTS healthbridge;
USE healthbridge;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    password_hash VARCHAR(255) NOT NULL,
    user_type ENUM('patient', 'family', 'volunteer', 'provider') DEFAULT 'patient',
    profile_image VARCHAR(255),
    date_of_birth DATE,
    gender ENUM('male', 'female', 'other', 'prefer_not_to_say'),
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    zip_code VARCHAR(20),
    country VARCHAR(100) DEFAULT 'USA',
    is_active BOOLEAN DEFAULT TRUE,
    is_verified BOOLEAN DEFAULT FALSE,
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_user_type (user_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Health Profiles Table
CREATE TABLE IF NOT EXISTS health_profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    blood_type ENUM('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'),
    height_cm DECIMAL(5,2),
    weight_kg DECIMAL(5,2),
    allergies TEXT,
    medications TEXT,
    medical_conditions TEXT,
    emergency_contact_name VARCHAR(200),
    emergency_contact_phone VARCHAR(20),
    emergency_contact_relationship VARCHAR(50),
    insurance_provider VARCHAR(200),
    insurance_policy_number VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Volunteers Table
CREATE TABLE IF NOT EXISTS volunteers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    skills TEXT,
    availability ENUM('weekdays', 'weekends', 'evenings', 'flexible') DEFAULT 'flexible',
    background_check_status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    background_check_date TIMESTAMP NULL,
    training_completed BOOLEAN DEFAULT FALSE,
    training_date TIMESTAMP NULL,
    volunteer_hours_total INT DEFAULT 0,
    patients_helped INT DEFAULT 0,
    rating DECIMAL(2,1) DEFAULT 5.0,
    is_available BOOLEAN DEFAULT TRUE,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_availability (is_available),
    INDEX idx_location (latitude, longitude)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Healthcare Providers Table
CREATE TABLE IF NOT EXISTS healthcare_providers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    license_number VARCHAR(100) NOT NULL,
    specialty VARCHAR(200),
    qualifications TEXT,
    years_of_experience INT,
    hospital_affiliation VARCHAR(200),
    consultation_fee DECIMAL(10,2),
    is_available_for_telemedicine BOOLEAN DEFAULT TRUE,
    rating DECIMAL(2,1) DEFAULT 5.0,
    total_consultations INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_specialty (specialty)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Appointments Table
CREATE TABLE IF NOT EXISTS appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    provider_id INT,
    volunteer_id INT,
    appointment_type ENUM('telemedicine', 'in_person', 'volunteer_visit') NOT NULL,
    scheduled_date DATE NOT NULL,
    scheduled_time TIME NOT NULL,
    duration_minutes INT DEFAULT 30,
    status ENUM('scheduled', 'confirmed', 'in_progress', 'completed', 'cancelled', 'no_show') DEFAULT 'scheduled',
    symptoms TEXT,
    notes TEXT,
    prescription TEXT,
    follow_up_required BOOLEAN DEFAULT FALSE,
    follow_up_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (provider_id) REFERENCES healthcare_providers(id) ON DELETE SET NULL,
    FOREIGN KEY (volunteer_id) REFERENCES volunteers(id) ON DELETE SET NULL,
    INDEX idx_patient_id (patient_id),
    INDEX idx_provider_id (provider_id),
    INDEX idx_scheduled_date (scheduled_date),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Emergency Alerts Table
CREATE TABLE IF NOT EXISTS emergency_alerts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    alert_type ENUM('medical', 'fall', 'other') DEFAULT 'medical',
    location_latitude DECIMAL(10, 8),
    location_longitude DECIMAL(11, 8),
    location_address TEXT,
    status ENUM('active', 'responded', 'resolved', 'false_alarm') DEFAULT 'active',
    responded_by INT,
    response_time TIMESTAMP NULL,
    resolution_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (responded_by) REFERENCES volunteers(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- AI Chat History Table
CREATE TABLE IF NOT EXISTS ai_chat_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    session_id VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    message_type ENUM('user', 'ai') NOT NULL,
    intent VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_session_id (session_id),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Health Metrics Table
CREATE TABLE IF NOT EXISTS health_metrics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    metric_type ENUM('heart_rate', 'blood_pressure_systolic', 'blood_pressure_diastolic', 'blood_sugar', 'weight', 'temperature', 'oxygen_saturation', 'steps') NOT NULL,
    value DECIMAL(8,2) NOT NULL,
    unit VARCHAR(20),
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    notes TEXT,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_metric_type (metric_type),
    INDEX idx_recorded_at (recorded_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Medications Table
CREATE TABLE IF NOT EXISTS medications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    medication_name VARCHAR(200) NOT NULL,
    dosage VARCHAR(100),
    frequency VARCHAR(100),
    prescribed_by INT,
    start_date DATE,
    end_date DATE,
    is_active BOOLEAN DEFAULT TRUE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (prescribed_by) REFERENCES healthcare_providers(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_is_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Medication Reminders Table
CREATE TABLE IF NOT EXISTS medication_reminders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    medication_id INT NOT NULL,
    reminder_time TIME NOT NULL,
    days_of_week VARCHAR(20), -- JSON array of days
    is_active BOOLEAN DEFAULT TRUE,
    last_triggered TIMESTAMP NULL,
    FOREIGN KEY (medication_id) REFERENCES medications(id) ON DELETE CASCADE,
    INDEX idx_medication_id (medication_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Testimonials Table
CREATE TABLE IF NOT EXISTS testimonials (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    name VARCHAR(200) NOT NULL,
    role VARCHAR(100),
    quote TEXT NOT NULL,
    rating INT DEFAULT 5,
    is_approved BOOLEAN DEFAULT FALSE,
    is_featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_is_approved (is_approved),
    INDEX idx_is_featured (is_featured)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Contact Messages Table
CREATE TABLE IF NOT EXISTS contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    subject VARCHAR(200),
    message TEXT NOT NULL,
    status ENUM('new', 'in_progress', 'resolved') DEFAULT 'new',
    assigned_to INT,
    response TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    responded_at TIMESTAMP NULL,
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Volunteer Applications Table
CREATE TABLE IF NOT EXISTS volunteer_applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    skills TEXT,
    availability ENUM('weekdays', 'weekends', 'evenings', 'flexible') DEFAULT 'flexible',
    background_check_consent BOOLEAN DEFAULT FALSE,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    reviewed_by INT,
    review_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reviewed_at TIMESTAMP NULL,
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Activity Logs Table
CREATE TABLE IF NOT EXISTS activity_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50),
    entity_id INT,
    details TEXT,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_action (action),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert Sample Data

-- Sample Users
INSERT INTO users (first_name, last_name, email, phone, password_hash, user_type, is_verified) VALUES
('John', 'Doe', 'john.doe@example.com', '+1234567890', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'patient', TRUE),
('Jane', 'Smith', 'jane.smith@example.com', '+1234567891', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'volunteer', TRUE),
('Dr. Michael', 'Chen', 'dr.chen@example.com', '+1234567892', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'provider', TRUE);

-- Sample Health Profiles
INSERT INTO health_profiles (user_id, blood_type, height_cm, weight_kg, allergies, emergency_contact_name, emergency_contact_phone) VALUES
(1, 'O+', 175.5, 70.0, 'Penicillin', 'Mary Doe', '+1234567899');

-- Sample Volunteers
INSERT INTO volunteers (user_id, skills, availability, background_check_status, training_completed, is_available) VALUES
(2, 'Companion Care, Transportation', 'flexible', 'approved', TRUE, TRUE);

-- Sample Healthcare Providers
INSERT INTO healthcare_providers (user_id, license_number, specialty, qualifications, years_of_experience, is_available_for_telemedicine) VALUES
(3, 'MD123456', 'General Practice', 'MD, Board Certified', 15, TRUE);

-- Sample Testimonials
INSERT INTO testimonials (name, role, quote, rating, is_approved, is_featured) VALUES
('Sarah Johnson', 'Patient', 'HealthBridge changed how I manage my health. The AI symptom checker helped me catch an issue early.', 5, TRUE, TRUE),
('Dr. Michael Chen', 'Healthcare Provider', 'This platform has streamlined my practice. I can reach more patients and provide better care.', 5, TRUE, TRUE),
('Maria Rodriguez', 'Volunteer', 'Being a HealthBridge volunteer has been incredibly rewarding. I love helping my community.', 5, TRUE, TRUE);

-- Create Views for Common Queries

-- View: Active Volunteers with User Details
CREATE VIEW view_active_volunteers AS
SELECT 
    v.id,
    u.first_name,
    u.last_name,
    u.email,
    u.phone,
    v.skills,
    v.availability,
    v.volunteer_hours_total,
    v.patients_helped,
    v.rating,
    v.latitude,
    v.longitude
FROM volunteers v
JOIN users u ON v.user_id = u.id
WHERE v.is_available = TRUE AND u.is_active = TRUE;

-- View: Upcoming Appointments
CREATE VIEW view_upcoming_appointments AS
SELECT 
    a.id,
    p.first_name AS patient_first_name,
    p.last_name AS patient_last_name,
    hp.specialty,
    a.appointment_type,
    a.scheduled_date,
    a.scheduled_time,
    a.status,
    a.symptoms
FROM appointments a
JOIN users p ON a.patient_id = p.id
LEFT JOIN healthcare_providers hp ON a.provider_id = hp.id
WHERE a.scheduled_date >= CURDATE()
AND a.status IN ('scheduled', 'confirmed')
ORDER BY a.scheduled_date, a.scheduled_time;

-- View: User Health Summary
CREATE VIEW view_user_health_summary AS
SELECT 
    u.id AS user_id,
    u.first_name,
    u.last_name,
    u.email,
    hp.blood_type,
    hp.height_cm,
    hp.weight_kg,
    hp.allergies,
    hp.medical_conditions,
    hp.emergency_contact_name,
    hp.emergency_contact_phone
FROM users u
LEFT JOIN health_profiles hp ON u.id = hp.user_id
WHERE u.is_active = TRUE;

-- Stored Procedures

-- Procedure: Log User Activity
DELIMITER //
CREATE PROCEDURE sp_log_activity(
    IN p_user_id INT,
    IN p_action VARCHAR(100),
    IN p_entity_type VARCHAR(50),
    IN p_entity_id INT,
    IN p_details TEXT,
    IN p_ip_address VARCHAR(45),
    IN p_user_agent TEXT
)
BEGIN
    INSERT INTO activity_logs (user_id, action, entity_type, entity_id, details, ip_address, user_agent)
    VALUES (p_user_id, p_action, p_entity_type, p_entity_id, p_details, p_ip_address, p_user_agent);
END //
DELIMITER ;

-- Procedure: Get Volunteer Statistics
DELIMITER //
CREATE PROCEDURE sp_get_volunteer_stats()
BEGIN
    SELECT 
        COUNT(*) AS total_volunteers,
        SUM(CASE WHEN is_available = TRUE THEN 1 ELSE 0 END) AS active_volunteers,
        SUM(volunteer_hours_total) AS total_hours,
        SUM(patients_helped) AS total_patients_helped,
        AVG(rating) AS average_rating
    FROM volunteers v
    JOIN users u ON v.user_id = u.id
    WHERE u.is_active = TRUE;
END //
DELIMITER ;

-- Triggers

-- Trigger: Update User Last Login
DELIMITER //
CREATE TRIGGER trg_update_last_login
AFTER UPDATE ON users
FOR EACH ROW
BEGIN
    IF OLD.last_login IS NULL OR NEW.last_login != OLD.last_login THEN
        INSERT INTO activity_logs (user_id, action, details)
        VALUES (NEW.id, 'user_login', CONCAT('User logged in: ', NEW.email));
    END IF;
END //
DELIMITER ;

-- Grant Permissions (adjust as needed for your setup)
-- CREATE USER 'healthbridge_user'@'localhost' IDENTIFIED BY 'your_secure_password';
-- GRANT SELECT, INSERT, UPDATE, DELETE ON healthbridge.* TO 'healthbridge_user'@'localhost';
-- FLUSH PRIVILEGES;

-- Database Documentation
/*
HealthBridge Database Schema
===========================

Tables:
-------
1. users - Main user accounts table
2. health_profiles - Extended health information for users
3. volunteers - Volunteer-specific information
4. healthcare_providers - Healthcare provider details
5. appointments - Appointment scheduling
6. emergency_alerts - Emergency SOS alerts
7. ai_chat_history - AI assistant conversation history
8. health_metrics - User health measurements
9. medications - User medications
10. medication_reminders - Medication reminder settings
11. testimonials - User testimonials
12. contact_messages - Contact form submissions
13. volunteer_applications - Volunteer signup applications
14. activity_logs - System activity logging

Views:
------
- view_active_volunteers: List of available volunteers
- view_upcoming_appointments: Future appointments
- view_user_health_summary: Comprehensive user health info

Stored Procedures:
------------------
- sp_log_activity: Log user actions
- sp_get_volunteer_stats: Get volunteer statistics

Notes:
------
- All tables use InnoDB engine for transaction support
- UTF8MB4 charset for full Unicode support
- Foreign key constraints for data integrity
- Indexes on frequently queried columns
- Soft deletes not implemented - use is_active flag

Developed by: Nupur Ingale, Anjali Mare, Payal Choudhary
Institution: St John College of Engineering and Management
*/
