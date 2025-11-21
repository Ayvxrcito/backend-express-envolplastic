import request from 'supertest';
import app from '../index.js'; 

describe('Health Check API', () => {
  it('should return 200 and service status', async () => {
    const response = await request(app)
      .get('/health')
      .expect(200);
    
    expect(response.body.status).toBe('OK');
    expect(response.body.service).toBe('backend_express_envolplastic_api');
  });
});