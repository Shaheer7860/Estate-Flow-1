-- Migration: Add listing_type to properties, add Sold status, create property_offers table
-- Run this against your MariaDB database before deploying the updated application.

-- 1. Add Sold to properties status enum
ALTER TABLE properties
  MODIFY COLUMN status ENUM('Available','Leased','Maintenance','Pending','Rejected','Sold')
  DEFAULT 'Pending';

-- 2. Add listing_type column to properties
ALTER TABLE properties
  ADD COLUMN listing_type ENUM('For_Sale','For_Rent','For_Both') NOT NULL DEFAULT 'For_Rent'
  AFTER deleted_at;

-- 3. Create property_offers table
CREATE TABLE IF NOT EXISTS property_offers (
  id            INT            AUTO_INCREMENT PRIMARY KEY,
  property_id   INT            NOT NULL,
  buyer_id      INT            NULL,
  buyer_name    VARCHAR(100)   NULL,
  buyer_email   VARCHAR(255)   NULL,
  buyer_phone   VARCHAR(20)    NULL,
  offer_amount  DECIMAL(12,2)  NOT NULL,
  message       TEXT           NULL,
  status        ENUM('Pending','Accepted','Rejected','Withdrawn') NOT NULL DEFAULT 'Pending',
  created_at    TIMESTAMP      NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP      NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT property_offers_ibfk_1 FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE,
  CONSTRAINT property_offers_ibfk_2 FOREIGN KEY (buyer_id)    REFERENCES users(id)      ON DELETE SET NULL,
  INDEX idx_offers_property (property_id),
  INDEX idx_offers_buyer    (buyer_id)
);
