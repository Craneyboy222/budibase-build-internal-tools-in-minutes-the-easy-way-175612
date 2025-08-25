import { authenticateUser, generateToken } from '../src/auth';
import { testUser } from '../test-utils/tests';

describe('Authentication Service', () => {
  it('should authenticate user with correct credentials', async () => {
    const result = await authenticateUser(testUser.username, testUser.password);
    expect(result).toBeTruthy();
  });

  it('should not authenticate user with incorrect credentials', async () => {
    const result = await authenticateUser(testUser.username, 'wrongpassword');
    expect(result).toBeFalsy();
  });

  it('should generate a valid token', () => {
    const token = generateToken(testUser);
    expect(token).toBeDefined();
    expect(typeof token).toBe('string');
  });
});