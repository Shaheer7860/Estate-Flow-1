require('dotenv').config();
const mysql = require('mysql2/promise');

async function migrate() {
  const url = process.env.DATABASE_URL;
  const m = url.match(/mysql:\/\/([^:]+):([^@]*)@([^:/]+):?(\d+)?\/(\w+)/);
  if (!m) { console.error('Could not parse DATABASE_URL'); process.exit(1); }

  const conn = await mysql.createConnection({
    host: m[3], port: parseInt(m[4] || '3306'),
    user: m[1], password: m[2], database: m[5],
  });

  console.log('Connected to', m[5], 'at', m[3]);

  await conn.execute(`
    ALTER TABLE payments
      MODIFY COLUMN status ENUM('Pending','Partially Paid','Paid','Overdue','Pending Owner Approval') DEFAULT 'Pending'
  `);
  console.log('✓ status enum updated.');

  const [cols] = await conn.execute(
    `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'payments' AND COLUMN_NAME IN ('paid_at','payment_method_id')`,
    [m[5]]
  );
  const existing = cols.map(c => c.COLUMN_NAME);

  if (!existing.includes('paid_at')) {
    await conn.execute(`ALTER TABLE payments ADD COLUMN paid_at TIMESTAMP NULL`);
    console.log('✓ paid_at column added.');
  } else {
    console.log('  paid_at already exists, skipping.');
  }

  if (!existing.includes('payment_method_id')) {
    await conn.execute(`ALTER TABLE payments ADD COLUMN payment_method_id INT NULL`);
    console.log('✓ payment_method_id column added.');
  } else {
    console.log('  payment_method_id already exists, skipping.');
  }

  console.log('✓ Migration applied successfully.');
  await conn.end();
}

migrate().catch(err => { console.error('Migration failed:', err.message); process.exit(1); });
