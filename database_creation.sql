-- ============================================================
-- Real Estate Management System (REMS)
-- Database Creation Script (MySQL 8.0+)
-- Contains all core tables with PKs, FKs, CHECK, UNIQUE, ENUM,
-- and ON DELETE CASCADE constraints.
-- ============================================================

-- --------------------------------------------------------
-- 1. Core Dimension & Master Tables
-- --------------------------------------------------------

CREATE TABLE roles (
  role_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  role_id INT NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  phone_number VARCHAR(20),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL DEFAULT NULL,
  FOREIGN KEY (role_id) REFERENCES roles(role_id)
);

CREATE TABLE property_types (
  type_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE amenities (
  amenity_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  icon_identifier VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- --------------------------------------------------------
-- 2. Property & Catalog Tables
-- --------------------------------------------------------

CREATE TABLE properties (
  property_id INT AUTO_INCREMENT PRIMARY KEY,
  owner_id INT NOT NULL,
  manager_id INT,
  buyer_id INT,
  property_type_id INT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  street_address VARCHAR(255),
  city VARCHAR(100),
  state VARCHAR(100),
  zip_code VARCHAR(20),
  latitude DECIMAL(10,8),
  longitude DECIMAL(11,8),
  base_price DECIMAL(12,2) NOT NULL,
  bedrooms INT,
  bathrooms INT,
  area_sqft INT,
  is_furnished BOOLEAN DEFAULT FALSE,
  parking_spaces INT,
  status ENUM('Pending','Available','Leased','Sold') DEFAULT 'Pending',
  listing_type ENUM('For_Rent','For_Sale') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL DEFAULT NULL,
  FOREIGN KEY (owner_id) REFERENCES users(user_id),
  FOREIGN KEY (manager_id) REFERENCES users(user_id),
  FOREIGN KEY (buyer_id) REFERENCES users(user_id),
  FOREIGN KEY (property_type_id) REFERENCES property_types(type_id)
);

CREATE TABLE property_amenities (
  property_id INT NOT NULL,
  amenity_id INT NOT NULL,
  PRIMARY KEY (property_id, amenity_id),
  FOREIGN KEY (property_id) REFERENCES properties(property_id) ON DELETE CASCADE,
  FOREIGN KEY (amenity_id) REFERENCES amenities(amenity_id) ON DELETE CASCADE
);

CREATE TABLE property_images (
  image_id INT AUTO_INCREMENT PRIMARY KEY,
  property_id INT NOT NULL,
  url VARCHAR(500) NOT NULL,
  is_primary BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (property_id) REFERENCES properties(property_id) ON DELETE CASCADE
);

-- --------------------------------------------------------
-- 3. Lease & Financial Tables
-- --------------------------------------------------------

CREATE TABLE leases (
  lease_id INT AUTO_INCREMENT PRIMARY KEY,
  property_id INT NOT NULL,
  tenant_id INT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  monthly_rent DECIMAL(12,2) NOT NULL,
  security_deposit DECIMAL(12,2) NOT NULL,
  contract_url VARCHAR(500),
  status ENUM('Draft','Active','Expired','Terminated') DEFAULT 'Draft',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (property_id) REFERENCES properties(property_id),
  FOREIGN KEY (tenant_id) REFERENCES users(user_id),
  CHECK (end_date > start_date)
);

CREATE TABLE payments (
  payment_id INT AUTO_INCREMENT PRIMARY KEY,
  lease_id INT,
  payer_id INT NOT NULL,
  amount_due DECIMAL(12,2) NOT NULL,
  amount_paid DECIMAL(12,2) DEFAULT 0.00,
  due_date DATE NOT NULL,
  paid_at TIMESTAMP NULL,
  status ENUM('Pending','Partially_Paid','Paid','Overdue') DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lease_id) REFERENCES leases(lease_id),
  FOREIGN KEY (payer_id) REFERENCES users(user_id),
  CHECK (amount_paid <= amount_due)
);

CREATE TABLE transactions (
  transaction_id INT AUTO_INCREMENT PRIMARY KEY,
  payment_id INT NOT NULL,
  transaction_reference VARCHAR(100) NOT NULL UNIQUE,
  amount DECIMAL(12,2) NOT NULL,
  transaction_type VARCHAR(50),
  status ENUM('Pending','Completed','Failed','Refunded') DEFAULT 'Pending',
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (payment_id) REFERENCES payments(payment_id)
);

-- --------------------------------------------------------
-- 4. Enquiries, Reviews, Offers & Contracts
-- --------------------------------------------------------

CREATE TABLE enquiries (
  enquiry_id INT AUTO_INCREMENT PRIMARY KEY,
  property_id INT NOT NULL,
  prospect_id INT NOT NULL,
  message TEXT,
  status ENUM('New','Contacted','Converted','Closed') DEFAULT 'New',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (property_id) REFERENCES properties(property_id) ON DELETE CASCADE,
  FOREIGN KEY (prospect_id) REFERENCES users(user_id)
);

CREATE TABLE reviews (
  review_id INT AUTO_INCREMENT PRIMARY KEY,
  property_id INT NOT NULL,
  reviewer_id INT NOT NULL,
  rating INT NOT NULL,
  comments TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (property_id) REFERENCES properties(property_id) ON DELETE CASCADE,
  FOREIGN KEY (reviewer_id) REFERENCES users(user_id) ON DELETE CASCADE,
  CHECK (rating BETWEEN 1 AND 5)
);

CREATE TABLE property_offers (
  offer_id INT AUTO_INCREMENT PRIMARY KEY,
  property_id INT NOT NULL,
  buyer_id INT NOT NULL,
  offer_amount DECIMAL(12,2) NOT NULL,
  message TEXT,
  status ENUM('Pending','Accepted','Rejected','Withdrawn') DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (property_id) REFERENCES properties(property_id) ON DELETE CASCADE,
  FOREIGN KEY (buyer_id) REFERENCES users(user_id) ON DELETE CASCADE
);

CREATE TABLE offer_messages (
  message_id INT AUTO_INCREMENT PRIMARY KEY,
  offer_id INT NOT NULL,
  sender_id INT NOT NULL,
  content TEXT NOT NULL,
  message_type ENUM('Message','CounterOffer') DEFAULT 'Message',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (offer_id) REFERENCES property_offers(offer_id) ON DELETE CASCADE,
  FOREIGN KEY (sender_id) REFERENCES users(user_id)
);

CREATE TABLE sale_payments (
  sale_payment_id INT AUTO_INCREMENT PRIMARY KEY,
  property_id INT NOT NULL,
  buyer_id INT NOT NULL,
  seller_id INT NOT NULL,
  offer_id INT,
  amount DECIMAL(12,2) NOT NULL,
  status ENUM('Pending','In_Escrow','Completed','Disputed') DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (property_id) REFERENCES properties(property_id) ON DELETE CASCADE,
  FOREIGN KEY (buyer_id) REFERENCES users(user_id),
  FOREIGN KEY (seller_id) REFERENCES users(user_id),
  FOREIGN KEY (offer_id) REFERENCES property_offers(offer_id)
);

CREATE TABLE property_contracts (
  contract_id INT AUTO_INCREMENT PRIMARY KEY,
  property_id INT NOT NULL,
  contract_type ENUM('Sale','Lease') NOT NULL,
  status ENUM('Draft','Signed','Executed','Terminated') DEFAULT 'Draft',
  document_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (property_id) REFERENCES properties(property_id) ON DELETE CASCADE
);

-- --------------------------------------------------------
-- 5. Audit & Ledger Tables
-- --------------------------------------------------------

CREATE TABLE audit_logs (
  log_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  action VARCHAR(100) NOT NULL,
  entity_type VARCHAR(50),
  entity_id INT,
  old_values JSON,
  new_values JSON,
  ip_address VARCHAR(45),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id)
);

CREATE TABLE ledger_accounts (
  account_id INT AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(200) NOT NULL,
  account_type ENUM('Asset','Liability','Equity','Revenue','Expense') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE ledger_entries (
  entry_id INT AUTO_INCREMENT PRIMARY KEY,
  debit_account_id INT NOT NULL,
  credit_account_id INT NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  description TEXT,
  reference_type VARCHAR(50),
  reference_id INT,
  entry_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (debit_account_id) REFERENCES ledger_accounts(account_id),
  FOREIGN KEY (credit_account_id) REFERENCES ledger_accounts(account_id),
  CHECK (debit_account_id != credit_account_id)
);
