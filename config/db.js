const { PrismaClient } = require('@prisma/client');
const { PrismaMariaDb } = require('@prisma/adapter-mariadb');

const adapter = new PrismaMariaDb({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'VIDEOPRISMA2026'    
});

const prisma = new PrismaClient({ adapter });

module.exports = prisma;