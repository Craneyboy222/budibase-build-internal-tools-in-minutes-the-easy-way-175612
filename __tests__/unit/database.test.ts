import { queryDatabase } from '../src/database';
import { Users, Roles, Permissions, Applications, Components, Templates, Workflows, Integrations, Logs } from '../src/models';

describe('Database Unit Tests', () => {
  test('Users table should insert a new user', async () => {
    const newUser = await Users.create({ username: 'testuser', password: 'password123' });
    expect(newUser).toHaveProperty('id');
  });

  test('Roles table should fetch a role by ID', async () => {
    const role = await Roles.findByPk(1);
    expect(role).toHaveProperty('name');
  });

  // Add more tests for each table and major operation here
});