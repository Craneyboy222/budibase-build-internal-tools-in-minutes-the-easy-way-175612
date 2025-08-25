import request from 'supertest';
import app from '../src/app';
import { testUser } from '../test-utils/tests';

describe('User Integration', () => {
  it('should create user and assign role', async () => {
    const res = await request(app)
      .post('/api/users')
      .send(testUser);
    expect(res.statusCode).toEqual(201);
    expect(res.body).toMatchObject({ username: testUser.username });
  });

  it('should fetch users list', async () => {
    const res = await request(app).get('/api/users');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toBeInstanceOf(Array);
  });
});