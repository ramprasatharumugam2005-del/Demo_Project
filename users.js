import express from "express"
import cors from "cors"
import pool from "./db.js"

const PORT = process.env.PORT || 5000
const app =express()

app.use(cors())
app.use(express.json())


app.get("/api/users",async(req,res)=>{
  try {
    const [rows] = await pool.query('SELECT * FROM users')
    res.json(rows)
  } catch (error) {
    res.status(500).json({err:error.message})
  }
})
  app.post('/api/users', async (req, res) => {
  const {name,email} = req.body
  try {
    const [results] = await pool.query(
       'insert into users (name,email) values(?,?)',
       [name,email]

    )
    res.status(201).json({id:results.insertId,name,email})
  } catch (error) {
    res.status(500).json({err:error.message})
  }
})
app.listen(PORT,()=>{
  console.log(`http://localhost:${PORT}`)
})



// import express from "express";
// import mysql from "mysql2/promise"
// import cors from "cors"
// import 'dotenv/config'

// const app = express();
// app.use(cors()); // Allows React to make requests to this server
// app.use(express.json()); // Parses incoming JSON payloads

// const pool = mysql.createPool({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME,
//   waitForConnections: true,
//   connectionLimit: 10,
// });

// app.get('/api/users', async (req, res) => {
//   try {
//     const [rows] = await pool.query('SELECT * FROM users');
//     res.json(rows);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// app.post('/api/users', async (req, res) => {
//   const { name, email } = req.body;
//   try {
//     const [result] = await pool.query(
//       'INSERT INTO users (name, email) VALUES (?, ?)',
//       [name, email]
//     );
//     res.status(201).json({ id: result.insertId, name, email });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));