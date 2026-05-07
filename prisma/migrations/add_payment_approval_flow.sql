-- Migration: add_payment_approval_flow
-- Run this against your MySQL database

ALTER TABLE payments
  MODIFY COLUMN status ENUM('Pending','Partially Paid','Paid','Overdue','Pending Owner Approval') DEFAULT 'Pending',
  ADD COLUMN paid_at TIMESTAMP NULL AFTER status,
  ADD COLUMN payment_method_id INT NULL AFTER paid_at;
