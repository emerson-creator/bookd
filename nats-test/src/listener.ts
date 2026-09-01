import nats = require("node-nats-streaming");
import { Message } from "node-nats-streaming";
import { Stan } from "node-nats-streaming";
console.clear();

const stan = nats.connect("bookd", "123", {
  url: "nats://localhost:4222",
});

stan.on("connect", () => {
  console.log("Listener connected to NATS");

  stan.on("close", () => {
    console.log("NATS connection closed");
    process.exit();
  });

  const options = stan.subscriptionOptions().setManualAckMode(true);
  const subscription = stan.subscribe("ticket:created", options);

  subscription.on("message", (msg: Message) => {
    const data = msg.getData();
    console.log(`Received a message: ${data}`);
  });
});

process.on("SIGINT", () => stan.close());
process.on("SIGTERM", () => stan.close());
