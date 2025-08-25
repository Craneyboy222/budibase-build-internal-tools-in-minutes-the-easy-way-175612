import { createUser, getUser } from '../src/user';
import { testUser } from '../test-utils/tests';

describe('User Service', () => {
  it('should create a user successfully', async () => {
    const user = await createUser(testUser);
    expect(user).toMatchObject({ username: testUser.username });
  });

  it('should retrieve a user by username', async () => {
    const user = await getUser(testUser.username);
    expect(user).toMatchObject({ username: testUser.username });
  });
});