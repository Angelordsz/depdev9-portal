-- DEPDev Region IX portal - MySQL / MariaDB schema
-- Follows diagrams/fig_class_diagram.png, plus tables for data the portal shows.
CREATE DATABASE IF NOT EXISTS depdev_rix CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE depdev_rix;

CREATE TABLE agencies (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  agency_code VARCHAR(60) NOT NULL UNIQUE,
  agency_name VARCHAR(200) NOT NULL,
  agency_type ENUM('DEPDev','RLA','SUC','LGU','Partner') NOT NULL,
  sector VARCHAR(40),
  logo MEDIUMTEXT,
  contact_email VARCHAR(150),
  telephone VARCHAR(40),
  mobile VARCHAR(40),
  office_address VARCHAR(255),
  location VARCHAR(100),
  status ENUM('Active','Inactive') NOT NULL DEFAULT 'Active'
);

CREATE TABLE accounts (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  agency_id INT UNSIGNED NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255),          -- set by the API; never plain text
  role ENUM('Administrator','DEPDev Validator','Agency Focal Person') NOT NULL,
  status ENUM('Active','Inactive') NOT NULL DEFAULT 'Active',
  last_login DATETIME,
  FOREIGN KEY (agency_id) REFERENCES agencies(id)
);

CREATE TABLE reporting_periods (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  label VARCHAR(60) NOT NULL UNIQUE,
  period_type ENUM('Annual','Semester','Quarter') NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  is_open BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE indicator_assignments (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  reference_no VARCHAR(40) NOT NULL UNIQUE,
  agency_id INT UNSIGNED NOT NULL,
  period_id INT UNSIGNED NOT NULL,
  indicator VARCHAR(500) NOT NULL,
  outcome VARCHAR(300),
  unit VARCHAR(40),
  baseline DECIMAL(18,2),
  target DECIMAL(18,2),
  lower_is_better BOOLEAN NOT NULL DEFAULT FALSE,
  FOREIGN KEY (agency_id) REFERENCES agencies(id),
  FOREIGN KEY (period_id) REFERENCES reporting_periods(id)
);

CREATE TABLE indicator_records (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  assignment_id INT UNSIGNED NOT NULL UNIQUE,
  accomplishment DECIMAL(18,2),
  source VARCHAR(300),
  remarks TEXT,
  status ENUM('pending','approved','returned') NOT NULL DEFAULT 'pending',
  encoded_by INT UNSIGNED,
  encoded_on DATETIME,
  validated_by INT UNSIGNED,
  validated_on DATETIME,
  return_reason TEXT,
  FOREIGN KEY (assignment_id) REFERENCES indicator_assignments(id) ON DELETE CASCADE,
  FOREIGN KEY (encoded_by) REFERENCES accounts(id),
  FOREIGN KEY (validated_by) REFERENCES accounts(id)
);

CREATE TABLE accomplishment_reports (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  reference_no VARCHAR(40) NOT NULL UNIQUE,
  agency_id INT UNSIGNED NOT NULL,
  period_id INT UNSIGNED,
  title VARCHAR(300) NOT NULL,
  report_type ENUM('Program','Project','Activity') NOT NULL,
  description TEXT,
  outcome VARCHAR(300),
  location VARCHAR(100),
  implementation_status VARCHAR(40),
  physical_progress DECIMAL(5,2),
  fund_source VARCHAR(100),
  allocated_budget DECIMAL(18,2),
  funds_utilised DECIMAL(18,2),
  beneficiaries VARCHAR(300),
  start_date DATE,
  target_completion DATE,
  remarks TEXT,
  status ENUM('pending','approved','returned') NOT NULL DEFAULT 'pending',
  encoded_on DATETIME,
  validated_on DATETIME,
  return_reason TEXT,
  FOREIGN KEY (agency_id) REFERENCES agencies(id),
  FOREIGN KEY (period_id) REFERENCES reporting_periods(id)
);

CREATE TABLE notifications (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  agency_id INT UNSIGNED,
  type VARCHAR(30) NOT NULL,
  title VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_on DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (agency_id) REFERENCES agencies(id)
);

CREATE TABLE announcements (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  title VARCHAR(250) NOT NULL,
  category VARCHAR(40) NOT NULL,
  date_posted DATE NOT NULL,
  author VARCHAR(150),
  summary VARCHAR(500),
  body TEXT,
  tags VARCHAR(300),
  status ENUM('draft','published') NOT NULL DEFAULT 'draft'
);

CREATE TABLE enquiries (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  reference VARCHAR(30) NOT NULL UNIQUE,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL,
  subject VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  received_on DATE NOT NULL
);

CREATE TABLE downloads (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(250) NOT NULL,
  category VARCHAR(40) NOT NULL,
  description TEXT,
  file_path VARCHAR(255),
  file_type VARCHAR(10),
  file_size VARCHAR(20),
  version VARCHAR(30),
  updated_on DATE
);

CREATE TABLE services (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,
  title VARCHAR(200) NOT NULL,
  summary TEXT,
  clients VARCHAR(300),
  requirements TEXT,
  processing_time VARCHAR(200),
  fee VARCHAR(200)
);

-- The client's RDP 2023-2028 results matrix (Development Data page).
-- Values stay as text because the source uses "n.d.", "Actual", ranges, etc.
CREATE TABLE rdp_indicators (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  chapter_no VARCHAR(10) NOT NULL,
  chapter_title VARCHAR(150) NOT NULL,
  outcome VARCHAR(300) NOT NULL,
  indicator VARCHAR(500) NOT NULL,
  baseline VARCHAR(40),
  baseline_year VARCHAR(20),
  means_of_verification VARCHAR(150),
  responsible_agency VARCHAR(60),
  note VARCHAR(300),
  lower_is_better BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE rdp_values (
  indicator_id INT UNSIGNED NOT NULL,
  kind ENUM('accomplishment','target') NOT NULL,
  year SMALLINT NOT NULL,
  value VARCHAR(150),
  PRIMARY KEY (indicator_id, kind, year),
  FOREIGN KEY (indicator_id) REFERENCES rdp_indicators(id) ON DELETE CASCADE
);
