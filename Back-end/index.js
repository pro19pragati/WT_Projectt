const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "travel_blog",
  password: "0319",
  port: 5432,
});

// Test
app.get("/", (req, res) => {
  res.send("Backend running");
});

// Get blogs
app.get("/blogs", async (req, res) => {
  const result = await pool.query("SELECT * FROM blog");
  res.json(result.rows);
});

// Add blog
app.post("/blogs", async (req, res) => {
  const { title, description, location, travel_type } = req.body;

  await pool.query(
    "INSERT INTO blog (title, description, location, travel_type, post_date, user_id, category_id) VALUES ($1,$2,$3,$4,CURRENT_DATE,1,1)",
    [title, description, location, travel_type]
  );

  res.send("Blog added");
});

app.listen(5000, () => console.log("Server started on 5000"));
pool.connect()
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));