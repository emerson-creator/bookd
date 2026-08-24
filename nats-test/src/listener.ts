import nats = require("node-nats-streaming");
import { Message } from "node-nats-streaming";
console.clear();

const stan = nats.connect("bookd", "123", {
  url: "nats://localhost:4222",
});

stan.on("connect", () => {
  console.log("Listener connected to NATS");

  const subscription = stan.subscribe("books");

  subscription.on("message", (msg: Message) => {
    const data = msg.getData();
    console.log(`Received a message: ${data}`);
  });
});
