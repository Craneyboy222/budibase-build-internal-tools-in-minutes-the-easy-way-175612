import { setupDatabase, teardownDatabase } from './helpers';

beforeAll(async () => {
  await setupDatabase();
});

afterAll(async () => {
  await teardownDatabase();
});