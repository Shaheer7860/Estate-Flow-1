require('dotenv').config({ path: '.env.local' });
const mysql = require('mysql2/promise');

async function migrate() {
  const url = process.env.DATABASE_URL;
  const m = url.match(/mysql:\/\/([^:]+):([^@]*)@([^:/]+):?(\d+)?\/(\w+)/);
  if (!m) { console.error('Could not parse DATABASE_URL'); process.exit(1); }

  const conn = await mysql.createConnection({
    host: m[3], port: parseInt(m[4] || '3306'),
    user: m[1], password: m[2], database: m[5],
    multipleStatements: true,
  });

  console.log('Connected to', m[5], 'at', m[3]);

  // 1. Add buyer_id to properties
  const [propCols] = await conn.execute(
    `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'properties' AND COLUMN_NAME = 'buyer_id'`,
    [m[5]]
  );
  if (propCols.length === 0) {
    await conn.execute(`ALTER TABLE properties ADD COLUMN buyer_id INT NULL`);
    await conn.execute(`ALTER TABLE properties ADD INDEX idx_properties_buyer (buyer_id)`);
    console.log('✓ buyer_id column added to properties.');
  } else {
    console.log('  buyer_id already exists on properties, skipping.');
  }

  // 2. Create sale_payments table
  const [tables] = await conn.execute(
    `SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'sale_payments'`,
    [m[5]]
  );
  if (tables.length === 0) {
    await conn.execute(`
      CREATE TABLE sale_payments (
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
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
    console.log('✓ sale_payments table created.');
  } else {
    console.log('  sale_payments already exists, skipping.');
  }

  console.log('✓ Migration completed successfully.');
  await conn.end();
}

migrate().catch(err => { console.error('Migration failed:', err.message); process.exit(1); });
