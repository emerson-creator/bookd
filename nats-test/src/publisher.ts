import nats from "node-nats-streaming";

const stan = nats.connect("bookd", "abc", {
  url: "nats://localhost:4222",
});

stan.on("connect", () => {
  console.log("Publisher connected to NATS");
});
