-- Add buyer_id to properties
ALTER TABLE properties ADD COLUMN IF NOT EXISTS buyer_id INT NULL;
ALTER TABLE properties ADD INDEX IF NOT EXISTS buyer_id (buyer_id);

-- Create sale_payments table
CREATE TABLE IF NOT EXISTS sale_payments (
  id                INT           NOT NULL AUTO_INCREMENT,
  property_id       INT           NOT NULL,
  offer_id          INT           NULL,
  buyer_id          INT           NOT NULL,
  seller_id         INT           NOT NULL,
  amount            DECIMAL(12,2) NOT NULL,
  payment_type      ENUM('Card','Cash') NOT NULL DEFAULT 'Card',
  payment_method_id INT           NULL,
  status            ENUM('Pending Buyer Payment','Pending Seller Approval','Approved','Rejected')
                                  NOT NULL DEFAULT 'Pending Buyer Payment',
  notes             TEXT          NULL,
  paid_at           TIMESTAMP     NULL,
  approved_at       TIMESTAMP     NULL,
  created_at        TIMESTAMP     NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at        TIMESTAMP     NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_sp_property  (property_id),
  INDEX idx_sp_buyer     (buyer_id),
  INDEX idx_sp_seller    (seller_id),
  INDEX idx_sp_offer     (offer_id),
  CONSTRAINT sale_payments_ibfk_1 FOREIGN KEY (property_id) REFERENCES properties (id) ON DELETE CASCADE,
  CONSTRAINT sale_payments_ibfk_2 FOREIGN KEY (buyer_id)    REFERENCES users (id),
  CONSTRAINT sale_payments_ibfk_3 FOREIGN KEY (seller_id)   REFERENCES users (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
