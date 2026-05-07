import { PrismaClient } from '@prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

const globalForPrisma = global;

if (!globalForPrisma.prisma) {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error('DATABASE_URL environment variable is required');

  const url = new URL(connectionString);
  const adapter = new PrismaMariaDb({
    host:                   url.hostname,
    user:                   url.username,
    password:               url.password,
    database:               url.pathname.slice(1),
    port:                   url.port ? parseInt(url.port) : 3306,
    connectionLimit:        10,
    allowPublicKeyRetrieval: true,
  });

  globalForPrisma.prisma = new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  });
}

export const prisma = globalForPrisma.prisma;
export default prisma;