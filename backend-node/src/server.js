import http from "http";
import { Server as SocketIOServer } from "socket.io";
import { createApp } from "./app.js";
import { env } from "./config/env.js";

const app = createApp();
const server = http.createServer(app);

export const io = new SocketIOServer(server, {
  cors: {
    origin: env.clientOrigin,
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  // For now, just basic connection logging.
  // Later phases will use this for matchmaking, battles, and live metrics.
  // eslint-disable-next-line no-console
  console.log("Socket connected", socket.id);

  socket.on("disconnect", () => {
    // eslint-disable-next-line no-console
    console.log("Socket disconnected", socket.id);
  });
});

server.listen(env.port, () => {
  // eslint-disable-next-line no-console
  console.log(`Game backend listening on port ${env.port}`);
});

