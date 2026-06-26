import express, { Request, Response } from "express";
import cors from "cors";
import users from "./routes/users";

import pg from "pg";

const { Pool } = pg;

const app = express();

app.use(cors());
app.use(express.json());

const port = Number(process.env.PORT) || 3000;
console.log("Starting server...", process.env.PORT);

const pool = new Pool({
  user: process.env.POSTGRES_USER,
  host: process.env.POSTGRES_HOST,
  database: process.env.POSTGRES_DATABASE,
  password: process.env.POSTGRES_PASSWORD,
  port: Number(process.env.POSTGRES_PORT) || 5432,
})
pool.connect().then((res)=>{
  console.log("Connected to PostgreSQL database");
}).catch((err)=>{
  console.error("Failed to connect to PostgreSQL database:", err);
  process.exit(1);
});
app.get("/", (_req: Request, res: Response) => {
  res.json({
    message: "k-storage backend is running",
  });
});

app.use('/users',users)

app.listen(port, "0.0.0.0", () => {
  console.log(`Server running on port ${port}`);
});