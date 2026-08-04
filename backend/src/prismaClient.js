const { PrismaClient } = require('@prisma/client');
const { PrismaMariaDb } = require('@prisma/adapter-mariadb');

const dbUrl = new URL(process.env.DATABASE_URL);
const host = dbUrl.hostname === 'localhost' ? '127.0.0.1' : dbUrl.hostname;

const adapter = new PrismaMariaDb({
  host: host,
  user: decodeURIComponent(dbUrl.username),
  password: decodeURIComponent(dbUrl.password),
  database: dbUrl.pathname.slice(1),
  port: Number(dbUrl.port) || 3306,
  connectionLimit: 25,
  connectTimeout: 10000,
});

if (!global.prisma) {
  global.prisma = new PrismaClient({ adapter });
}

module.exports = global.prisma;

