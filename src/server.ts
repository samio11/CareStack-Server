import { Server } from "http";
import app from "./app";
import config from "./app/config";

let server: Server;

async function startServer() {
  server = app.listen(config.PORT, () => {
    console.log(`Server runs at PORT:- http://localhost:${config.PORT}`);
  });

  process.on("unhandledRejection", (err) => {
    console.log("UnHandled Rejection", err);
    if (server) {
      server.close(() => {
        console.log("Server is Shutting Down");
        process.exit(1);
      });
    }
    process.exit(1);
  });
  process.on("uncaughtException", (err) => {
    console.log("UnCaught Rejection", err);
    if (server) {
      server.close(() => {
        console.log("Server is Shutting Down");
        process.exit(1);
      });
    }
    process.exit(1);
  });
  process.on("SIGTERM", () => {
    console.log("Signal Termination");
    if (server) {
      server.close(() => {
        console.log("Server is Shutting Down");
        process.exit(1);
      });
    }
    process.exit(1);
  });
}

startServer();
