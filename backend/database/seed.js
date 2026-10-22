import bcrypt from 'bcryptjs';
import { pool, checkDatabaseConnection } from '../src/config/database.js';

export async function runSeeds() {
  console.log('----------------------------------------------------');
  console.log('SmartSplit Database Seeder');
  console.log('Branch: feature/Chinthani');
  console.log('----------------------------------------------------');

  const connection = await checkDatabaseConnection();
  if (!connection.isConnected) {
    console.error('\x1b[31m[Seed Error]\x1b[0m Cannot connect to database. Run migrations first.');
    return false;
  }

  const client = await pool.connect();
  try {
    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || '12', 10);
    const defaultPassword = 'Password123!';
    const passwordHash = await bcrypt.hash(defaultPassword, saltRounds);

    const initialUsers = [
      {
        name: 'Chinthani Munasinghe',
        email: 'chinthani@example.com',
        avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
      },
      {
        name: 'Ashan Jayawardena',
        email: 'ashan@example.com',
        avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
      },
      {
        name: 'Daham Perera',
        email: 'daham@example.com',
        avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'
      },
      {
        name: 'Kayoothini Balasubramaniam',
        email: 'kayoothini@example.com',
        avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
      }
    ];

    console.log(`Seeding ${initialUsers.length} default team users...`);

    for (const u of initialUsers) {
      await client.query(
        `INSERT INTO users (name, email, password_hash, avatar_url)
         VALUES ($1, LOWER($2), $3, $4)
         ON CONFLICT (LOWER(email)) DO UPDATE
         SET name = EXCLUDED.name,
             avatar_url = EXCLUDED.avatar_url,
             updated_at = CURRENT_TIMESTAMP`,
        [u.name, u.email, passwordHash, u.avatar_url]
      );
      console.log(`\x1b[32m✔\x1b[0m Seeded user: ${u.email}`);
    }

    console.log(`\nDefault password for all seeded users is: "${defaultPassword}"`);
    console.log('\x1b[32m✔ Seeding completed successfully!\x1b[0m');
    return true;
  } catch (err) {
    console.error('\x1b[31m[Seed Error]\x1b[0m', err.message);
    return false;
  } finally {
    client.release();
  }
}

import { fileURLToPath } from 'url';
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  runSeeds()
    .then((success) => {
      pool.end();
      process.exit(success ? 0 : 1);
    })
    .catch((err) => {
      console.error('Fatal error during seed:', err);
      pool.end();
      process.exit(1);
    });
}
