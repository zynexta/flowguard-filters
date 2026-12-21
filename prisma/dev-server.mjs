import { startPrismaDevServer } from "@prisma/dev";

const server = await startPrismaDevServer({
  name: "flowguard",
  databasePort: 51214,
  port: 51213,
  shadowDatabasePort: 51215,
  streamsPort: 51216,
  persistenceMode: "stateful",
});

console.log("FLOWGUARD_PG_READY", JSON.stringify(server.database.connectionString));

process.on("SIGINT", async () => {
  await server.close();
  process.exit(0);
});
process.on("SIGTERM", async () => {
  await server.close();
  process.exit(0);
});
