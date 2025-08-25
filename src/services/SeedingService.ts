import DatabaseService from './DatabaseService';

class SeedingService {
  public async seedDatabase(): Promise<void> {
    try {
      await DatabaseService.query('INSERT INTO Users (name, role) VALUES ($1, $2)', ['admin', 'admin']);
      console.log('Database seeded successfully');
    } catch (error) {
      console.error('Error seeding database', error);
    }
  }
}

export default new SeedingService();