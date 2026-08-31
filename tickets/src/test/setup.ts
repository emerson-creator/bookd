import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import { natsWrapper } from "../nats-wrapper";

jest.setTimeout(30000);

const mockNatsClient = {
  publish: jest.fn((_subject: string, _data: string, callback?: () => void) => {
    if (callback) callback();
  }),
  on: jest.fn(),
  close: jest.fn(),
  subscribe: jest.fn(),
};

global.signin = () => {
  // Build a JWT payload. { id, email }
  const payload = {
    id: new mongoose.Types.ObjectId().toHexString(),
    email: "test@test.com",
  };
  // Create the JWT!
  const token = jwt.sign(payload, process.env.JWT_KEY!);

  // Build session Object. { jwt: MY_JWT }
  const session = { jwt: token };

  // Turn that session into JSON
  const sessionJSON = JSON.stringify(session);

  // Take JSON and encode it as base64
  const base64 = Buffer.from(sessionJSON).toString("base64");

  // Return the cookie-session cookie format expected by this service
  return [`session=${base64}`];
};
let mongo: MongoMemoryServer;

beforeAll(async () => {
  process.env.JWT_KEY = "test_jwt_key";
  (natsWrapper as any)._client = mockNatsClient;

  mongo = await MongoMemoryServer.create();
  const mongoUri = mongo.getUri();
  await mongoose.connect(mongoUri);
});

beforeEach(async () => {
  jest.clearAllMocks();

  (natsWrapper as any)._client = mockNatsClient;

  if (mongoose.connection.db) {
    const collections = await mongoose.connection.db.collections();
    for (let collection of collections) {
      await collection.deleteMany({});
    }
  }
});

afterAll(async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
    await mongoose.disconnect();
  }

  if (mongo) {
    await mongo.stop();
  }
});
