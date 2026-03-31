const request = require('supertest');
const { initialise, close } = require('../src/database');
const app = require('../src/app');

let createdTaskId;

beforeAll(async () => {
  await initialise(':memory:');
});

afterAll(() => {
  close();
});

describe('Health Check', () => {
  test('GET /api/health returns 200', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('POST /api/tasks', () => {
  test('should create a task with valid data', async () => {
    const taskData = {
      title: 'Review case file 12345',
      description: 'Review all documents submitted for case 12345',
      status: 'TODO',
      due_date: '2026-04-15T10:00:00.000Z',
    };

    const res = await request(app).post('/api/tasks').send(taskData);

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.title).toBe(taskData.title);
    expect(res.body.description).toBe(taskData.description);
    expect(res.body.status).toBe('TODO');
    expect(res.body.due_date).toBe(taskData.due_date);

    createdTaskId = res.body.id;
  });

  test('should create a task without description', async () => {
    const res = await request(app).post('/api/tasks').send({
      title: 'Send correspondence',
      due_date: '2026-04-20T09:00:00.000Z',
    });

    expect(res.status).toBe(201);
    expect(res.body.description).toBeNull();
  });

  test('should return 400 when title is missing', async () => {
    const res = await request(app).post('/api/tasks').send({
      due_date: '2026-04-15T10:00:00.000Z',
    });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Validation failed');
    expect(res.body.details).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'title' }),
      ])
    );
  });

  test('should return 400 when due_date is missing', async () => {
    const res = await request(app).post('/api/tasks').send({
      title: 'Test task',
    });

    expect(res.status).toBe(400);
    expect(res.body.details).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'due_date' }),
      ])
    );
  });

  test('should return 400 for invalid due_date format', async () => {
    const res = await request(app).post('/api/tasks').send({
      title: 'Test task',
      due_date: 'not-a-date',
    });

    expect(res.status).toBe(400);
  });

  test('should return 400 for invalid status', async () => {
    const res = await request(app).post('/api/tasks').send({
      title: 'Test task',
      due_date: '2026-04-15T10:00:00.000Z',
      status: 'INVALID',
    });

    expect(res.status).toBe(400);
  });
});

describe('GET /api/tasks', () => {
  test('should return an array of tasks', async () => {
    const res = await request(app).get('/api/tasks');

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(1);
  });
});

describe('GET /api/tasks/:id', () => {
  test('should return a task by ID', async () => {
    const res = await request(app).get(`/api/tasks/${createdTaskId}`);

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(createdTaskId);
    expect(res.body.title).toBe('Review case file 12345');
  });

  test('should return 404 for non-existent task', async () => {
    const fakeId = '00000000-0000-0000-0000-000000000000';
    const res = await request(app).get(`/api/tasks/${fakeId}`);

    expect(res.status).toBe(404);
    expect(res.body.error).toBe('Task not found');
  });

  test('should return 400 for invalid UUID', async () => {
    const res = await request(app).get('/api/tasks/not-a-uuid');

    expect(res.status).toBe(400);
  });
});

describe('PATCH /api/tasks/:id/status', () => {
  test('should update task status to IN_PROGRESS', async () => {
    const res = await request(app)
      .patch(`/api/tasks/${createdTaskId}/status`)
      .send({ status: 'IN_PROGRESS' });

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('IN_PROGRESS');
  });

  test('should update task status to DONE', async () => {
    const res = await request(app)
      .patch(`/api/tasks/${createdTaskId}/status`)
      .send({ status: 'DONE' });

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('DONE');
  });

  test('should return 400 for invalid status', async () => {
    const res = await request(app)
      .patch(`/api/tasks/${createdTaskId}/status`)
      .send({ status: 'INVALID' });

    expect(res.status).toBe(400);
  });

  test('should return 404 for non-existent task', async () => {
    const fakeId = '00000000-0000-0000-0000-000000000000';
    const res = await request(app)
      .patch(`/api/tasks/${fakeId}/status`)
      .send({ status: 'DONE' });

    expect(res.status).toBe(404);
  });
});

describe('PUT /api/tasks/:id', () => {
  test('should update task fields', async () => {
    const res = await request(app)
      .put(`/api/tasks/${createdTaskId}`)
      .send({
        title: 'Updated case review',
        description: 'Updated description',
        status: 'TODO',
        due_date: '2026-05-01T12:00:00.000Z',
      });

    expect(res.status).toBe(200);
    expect(res.body.title).toBe('Updated case review');
    expect(res.body.description).toBe('Updated description');
    expect(res.body.due_date).toBe('2026-05-01T12:00:00.000Z');
  });

  test('should allow partial updates', async () => {
    const res = await request(app)
      .put(`/api/tasks/${createdTaskId}`)
      .send({ title: 'Partially updated title' });

    expect(res.status).toBe(200);
    expect(res.body.title).toBe('Partially updated title');
    expect(res.body.description).toBe('Updated description');
  });

  test('should return 404 for non-existent task', async () => {
    const fakeId = '00000000-0000-0000-0000-000000000000';
    const res = await request(app)
      .put(`/api/tasks/${fakeId}`)
      .send({ title: 'Does not exist' });

    expect(res.status).toBe(404);
  });
});

describe('DELETE /api/tasks/:id', () => {
  test('should delete a task', async () => {
    const res = await request(app).delete(`/api/tasks/${createdTaskId}`);
    expect(res.status).toBe(204);
  });

  test('should return 404 when deleting non-existent task', async () => {
    const res = await request(app).delete(`/api/tasks/${createdTaskId}`);
    expect(res.status).toBe(404);
  });

  test('should confirm task is gone after deletion', async () => {
    const res = await request(app).get(`/api/tasks/${createdTaskId}`);
    expect(res.status).toBe(404);
  });
});

describe('404 handler', () => {
  test('should return 404 for unknown routes', async () => {
    const res = await request(app).get('/api/nonexistent');
    expect(res.status).toBe(404);
    expect(res.body.error).toBe('Endpoint not found');
  });
});
