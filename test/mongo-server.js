import { MongoMemoryServer } from 'mongodb-memory-server';

let server;

// Starts one in-memory MongoDB for the whole run. Each test file
// connects to its own database on it (see setup.js).
export async function setup(project) {
  server = await MongoMemoryServer.create();
  project.provide('mongoUri', server.getUri());
}

export async function teardown() {
  await server.stop();
}
