import { query } from './database';

export const seedDatabase = async () => {
  try {
    await query('BEGIN');
    await seedUsers();
    await seedRoles();
    await query('COMMIT');
    console.log('Seeding completed successfully.');
  } catch (err) {
    await query('ROLLBACK');
    console.error('Seeding error:', err);
    throw err;
  }
};

const seedUsers = async () => {
  await query('INSERT INTO users (name, email) VALUES ($1, $2)', ['Admin', 'admin@example.com']);
};

const seedRoles = async () => {
  await query('INSERT INTO roles (name) VALUES ($1)', ['Administrator']);
};