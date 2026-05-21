const request = require('supertest');
const app = require('../src/index');

describe('Subscriptions API', () => {
  it('starts empty and allows adding a subscription', async () => {
    const getRes = await request(app).get('/api/subscriptions');
    expect(getRes.status).toBe(200);
    expect(Array.isArray(getRes.body)).toBe(true);

    const postRes = await request(app)
      .post('/api/subscriptions')
      .send({ url: 'https://example.com/feed' })
      .set('Accept', 'application/json');

    expect(postRes.status).toBe(201);
    expect(postRes.body.url).toBe('https://example.com/feed');
    expect(postRes.body.addedAt).toBeTruthy();

    const getRes2 = await request(app).get('/api/subscriptions');
    expect(getRes2.body.length).toBeGreaterThanOrEqual(1);
  });

  it('rejects empty url', async () => {
    const res = await request(app)
      .post('/api/subscriptions')
      .send({ url: '' })
      .set('Accept', 'application/json');

    expect(res.status).toBe(400);
  });
});
