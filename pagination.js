import express from "express"
import pool from "./db.js"
import cors from "cors"


const app =express()
const PORT= Number(process.env.PORT) || 5000

app.use(express.json())
app.use(cors())


app.get("/api/students", async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.max(1, Number(req.query.limit) || 5);
  const search = String(req.query.search ?? "").trim();
  const offset = (page - 1) * limit;

  let whereSql = "";
  const params = [];

  if (search) {
    whereSql = "WHERE Sname LIKE ? OR Email LIKE ? OR Department LIKE ?";
    const pattern = `%${search}%`;
    params.push(pattern, pattern, pattern);
  }

  try {
    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total FROM students ${whereSql}`,
      params
    );

    const [students] = await pool.query(
      `SELECT * FROM students ${whereSql} ORDER BY sid ASC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    res.json({
      students,
      total,
      page,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT,()=>{
  console.log(`http://localhost:${PORT}`)
})



// import express from "express"
// import cors from "cors"
// import pool from "./db.js"


// const app = express()
// const PORT = Number(process.env.PORT) || 5000

// app.use(express.json())
// app.use(cors())


// app.get("/api/students", async (req, res) => {
//   const pages = Math.max(1, Number(req.params.pages) || 1)
//   const limit = Math.max(1, Number(req.params.limit) || 5)
//   const search = String(req.params.search ?? "").trim()
//   const offset = (pages - 1) * limit

//   let whereSql = ""
//   const params = []


//   if (search) {
//     whereSql = "WHERE Sname LIKE ? OR Email LIKE ? OR Department ?"
//     const pattern = `$%{search}%`
//     params.push(pattern, pattern, pattern)
//   }
//   try {

//     const [students]= await pool.query(
//       `SELECT * FROM students ${whereSql} ORDER BY sid ASC LIMIT ? OFFSET ? `,
//       [...params,limit,offset]
//     )

//     res.json({
//       students,
//       pages,
//     })

//   } catch (error) {
//     res.status(500).json({ err: error.message })
//   }

// })

// app.listen(PORT, () => {
//   console.log(`http://localhost:${PORT}`)
// })
