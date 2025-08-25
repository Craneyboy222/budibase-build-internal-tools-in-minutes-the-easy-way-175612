import request from 'supertest';
import app from '../src/app';

describe('API Endpoints', () => {
  it('should fetch applications', async () => {
    const res = await request(app).get('/api/applications');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toBeInstanceOf(Array);
  });

  it('should create a new application', async () => {
    const res = await request(app)
      .post('/api/applications')
      .send({ name: 'New App' });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
  });
});