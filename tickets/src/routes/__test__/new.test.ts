import request from "supertest";
import { app } from "../../app";
import { Ticket } from "../../models/ticket";
import jwt from "jsonwebtoken";
import { natsWrapper } from "../../nats-wrapper";

jest.mock("../../nats-wrapper");

it("has a route handler listening to /api/tickets for post requests", async () => {
  const response = await request(app).post("/api/tickets").send({});
  expect(response.status).not.toEqual(404);
});

it("can only be accessed if the user is signed in", async () => {
  await request(app).post("/api/tickets").send({}).expect(401);
});

it("returns an error if an invalid title is provided", async () => {
  await request(app)
    .post("/api/tickets")
    .set("Cookie", global.signin())
    .send({
      title: "",
      price: 10,
    })
    .expect(400);

  await request(app)
    .post("/api/tickets")
    .set("Cookie", global.signin())
    .send({
      price: 10,
    })
    .expect(400);
});

it("returns an error if an invalid price is provided", async () => {
  await request(app)
    .post("/api/tickets")
    .set("Cookie", global.signin())
    .send({
      title: "asldkfj",
      price: -10,
    })
    .expect(400);

  await request(app)
    .post("/api/tickets")
    .set("Cookie", global.signin())
    .send({
      title: "asldkfj",
    })
    .expect(400);
});

it("creates a ticket with valid inputs", async () => {
  // add in a check to make sure a ticket was saved
  let tickets = await Ticket.find({});
  expect(tickets).toHaveLength(0);

  const cookie = global.signin();

  await request(app)
    .post("/api/tickets")
    .set("Cookie", cookie)
    .send({
      title: "asldkfj",
      price: 20,
    })
    .expect(201);

  tickets = await Ticket.find({});
  expect(tickets).toHaveLength(1);
  expect(tickets[0].price).toEqual(20);
  expect(tickets[0].title).toEqual("asldkfj");

  const cookieValue = cookie[0].split("=")[1];
  const payload = JSON.parse(
    Buffer.from(cookieValue, "base64").toString("utf8"),
  );
  const { id } = jwt.decode(payload.jwt) as { id: string };

  expect(tickets[0].userId).toEqual(id);
});

it("publishes an event", async () => {
  const cookie = global.signin();
  const natsClient = (await import("../../nats-wrapper")).natsWrapper.client;
  const publishSpy = jest.spyOn(natsClient, "publish");

  await request(app)
    .post("/api/tickets")
    .set("Cookie", cookie)
    .send({
      title: "asldkfj",
      price: 20,
    })
    .expect(201);

  expect(publishSpy).toHaveBeenCalled();
});
