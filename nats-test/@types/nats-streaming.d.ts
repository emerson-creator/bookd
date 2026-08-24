import { EventEmitter } from "events";

declare module "node-nats-streaming" {
  interface Stan extends EventEmitter {}
}
