require("dotenv").config();
const db = require("./db");
const { seedDatabase } = require("./seed");

(async () => {
  await db.initDb();
  seedDatabase();
  console.log("SHRAA SQLite database seeded successfully at:", db.DB_PATH);
  process.exit(0);
})();
