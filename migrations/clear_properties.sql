-- ⚠️  WARNING: This permanently deletes ALL property records and all related data.
-- This cannot be undone. Take a database backup before running this.

SET FOREIGN_KEY_CHECKS = 0;

TRUNCATE TABLE property_offers;
TRUNCATE TABLE property_images;
TRUNCATE TABLE property_amenities;
TRUNCATE TABLE reviews;
TRUNCATE TABLE enquiries;
TRUNCATE TABLE maintenance_requests;
TRUNCATE TABLE payments;
TRUNCATE TABLE leases;
TRUNCATE TABLE properties;

SET FOREIGN_KEY_CHECKS = 1;
