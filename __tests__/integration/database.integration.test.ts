import request from 'supertest';
import app from '../src/app';

describe('Database Integration Tests', () => {
  test('GET /api/users should return a list of users', async () => {
    const response = await request(app).get('/api/users');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });

  test('POST /api/applications should create a new application', async () => {
    const response = await request(app)
      .post('/api/applications')
      .send({ name: 'New App' });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });

  // Add more integration tests for each endpoint here
});