import request from 'supertest';
import { app } from '../src/index.js'; 
import StringService from '../services/stringService.js';

describe('String Analyzer API', () => {
    let stringService;

    beforeAll(() => {
        stringService = new StringService();
    });

    describe('POST /strings', () => {
        it('should analyze and store a string', async () => {
            const response = await request(app)
                .post('/strings')
                .send({ value: 'hello' });
            expect(response.status).toBe(201);
            expect(response.body).toHaveProperty('properties');
        });
    });

    describe('GET /strings/:value', () => {
        it('should retrieve a specific string\'s properties', async () => {
            const response = await request(app)
                .get('/strings/hello');
            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty('value', 'hello');
        });
    });

    describe('GET /strings', () => {
        it('should retrieve all strings', async () => {
            const response = await request(app)
                .get('/strings');
            expect(response.status).toBe(200);
            expect(Array.isArray(response.body)).toBe(true);
        });
    });

    describe('GET /strings/filter-by-natural-language', () => {
        it('should filter strings based on natural language queries', async () => {
            const response = await request(app)
                .get('/strings/filter-by-natural-language')
                .query({ query: 'find all palindromes' });
            expect(response.status).toBe(200);
            expect(Array.isArray(response.body)).toBe(true);
        });
    });

    describe('DELETE /strings/:value', () => {
        it('should remove a specific string', async () => {
            const response = await request(app)
                .delete('/strings/hello');
            expect(response.status).toBe(204);
        });
    });
});