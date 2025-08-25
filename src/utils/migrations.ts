import { query } from './database';

export const runMigrations = async () => {
  try {
    await query(`CREATE TABLE IF NOT EXISTS migrations (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      run_on TIMESTAMP NOT NULL DEFAULT now()
    );`);

    const migrations = await getPendingMigrations();

    for (const migration of migrations) {
      await migration.up();
      await query('INSERT INTO migrations (name) VALUES ($1)', [migration.name]);
      console.log(`Migration ${migration.name} executed successfully.`);
    }
  } catch (err) {
    console.error('Migration error:', err);
    throw err;
  }
};

const getPendingMigrations = async () => {
  // Logic to fetch pending migrations
  return [];
};