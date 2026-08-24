import nats = require("node-nats-streaming");
console.clear();
const stan = nats.connect("bookd", "abc", {
  url: "nats://localhost:4222",
});

stan.on("connect", () => {
  console.log("Publisher connected to NATS");

  const data = JSON.stringify({
    id: "123",
    title: "Book Title",
    price: 19.99,
  });

  stan.publish("books", data);
});
