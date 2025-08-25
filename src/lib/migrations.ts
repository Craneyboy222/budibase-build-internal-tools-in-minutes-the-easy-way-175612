import { Client } from 'pg';

export const runMigrations = async (): Promise<void> => {
  const client = new Client({
    connectionString: process.env.DATABASE_URL
  });
  await client.connect();

  try {
    // Execute migration scripts here
    console.log('Executing migration scripts');
  } catch (error) {
    console.error('Migration error', error);
    throw error;
  } finally {
    await client.end();
  }
};