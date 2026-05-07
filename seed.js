require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const { PrismaMariaDb } = require('@prisma/adapter-mariadb');

// Parse DATABASE_URL
const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL environment variable is required');
}
const url = new URL(connectionString);

const adapter = new PrismaMariaDb({
  host: url.hostname,
  user: url.username,
  password: url.password,
  database: url.pathname.slice(1),
  port: url.port ? parseInt(url.port) : 3306,
  connectionLimit: 5,
});

const prisma = new PrismaClient({
  adapter,
  log: ['query'],
});

async function main() {
  console.log('🌱 Seeding fresh database with minimal data...');

  // Create essential roles only
  const roles = await Promise.all([
    prisma.roles.create({ data: { name: 'Admin' } }),
    prisma.roles.create({ data: { name: 'Tenant' } }),
    prisma.roles.create({ data: { name: 'Owner' } }),
  ]);

  console.log('✅ Created essential roles');

  // Create property types
  const propertyTypes = await Promise.all([
    prisma.property_types.create({ data: { name: 'Apartment' } }),
    prisma.property_types.create({ data: { name: 'House' } }),
    prisma.property_types.create({ data: { name: 'Villa' } }),
    prisma.property_types.create({ data: { name: 'Condo' } }),
    prisma.property_types.create({ data: { name: 'Studio' } }),
    prisma.property_types.create({ data: { name: 'Penthouse' } }),
  ]);

  console.log('✅ Created property types');

  // Create basic amenities
  const amenities = await Promise.all([
    prisma.amenities.create({ data: { name: 'WiFi', icon_identifier: 'wifi' } }),
    prisma.amenities.create({ data: { name: 'Parking', icon_identifier: 'parking' } }),
    prisma.amenities.create({ data: { name: 'Air Conditioning', icon_identifier: 'ac' } }),
    prisma.amenities.create({ data: { name: 'Heating', icon_identifier: 'heating' } }),
    prisma.amenities.create({ data: { name: 'Kitchen', icon_identifier: 'kitchen' } }),
    prisma.amenities.create({ data: { name: 'Laundry', icon_identifier: 'laundry' } }),
    prisma.amenities.create({ data: { name: 'Gym', icon_identifier: 'gym' } }),
    prisma.amenities.create({ data: { name: 'Pool', icon_identifier: 'pool' } }),
    prisma.amenities.create({ data: { name: 'Security', icon_identifier: 'security' } }),
    prisma.amenities.create({ data: { name: 'Elevator', icon_identifier: 'elevator' } }),
  ]);

  console.log('✅ Created basic amenities');

  // Create admin account with proper password hash
  const bcrypt = require('bcryptjs');
  const adminPassword = await bcrypt.hash('admin123', 10);
  
  const admin = await prisma.users.create({
    data: {
      first_name: 'System',
      last_name: 'Administrator',
      email: 'admin@estateflow.com',
      password_hash: adminPassword,
      phone_number: '+92-300-0000000',
      role_id: roles[0].id,
      is_active: true
    }
  });

  console.log('✅ Created admin account');

  console.log('🎉 Fresh database seeded successfully!');
  console.log('');
  console.log('📋 Login Credentials:');
  console.log('🔵 Admin: admin@estateflow.com / admin123');
  console.log('');
  console.log('💡 Database is ready for real data entry!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
