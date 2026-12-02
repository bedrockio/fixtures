import { randomUUID } from 'crypto';

import mongoose from 'mongoose';
import { afterAll, beforeAll, inject } from 'vitest';

beforeAll(async () => {
  mongoose.set('strictQuery', false);
  await mongoose.connect(inject('mongoUri'), {
    // Databases are unique per test file.
    dbName: randomUUID(),
  });
});

afterAll(async () => {
  await mongoose.disconnect();
});
