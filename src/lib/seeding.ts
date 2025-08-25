import { seedDatabase } from '../utils/seeding';

export const executeSeeding = async () => {
  try {
    await seedDatabase();
    console.log('Database seeding executed.');
  } catch (err) {
    console.error('Failed to execute seeding:', err);
  }
};