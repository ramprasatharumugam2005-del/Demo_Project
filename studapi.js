import express from "express"
import cors from "cors"
import pool from "./db.js"

const app = express()
const PORT = Number(process.env.PORT) || 3000

app.use(express.json())
app.use(cors())

app.get("/api/students", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM students"
    )
    res.status(200).json(rows)
  } catch (error) {
    res.status(500).json({ err: error.message })
  }
})

app.get("/api/students/:id", async (req, res) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: "Invalid Id" })
  }
  try {
    const [rows] = await pool.query(
      "SELECT sid,Sname,Department,Year,Email,Contactno FROM students WHERE sid=?",
      [id]
    )
    if (rows.length === 0) {
      res.status(404).json({ message: "Data not Found" })
    }
    res.status(200).json(rows[0])
  } catch (error) {
    res.status(500).json({ err: error.message })
  }
})

app.post("/api/students",async(req,res)=>{
  const {Sname,Department,Year,Email,Contactno}=req.body
  try {
    const [results]=await pool.query(
      "INSERT INTO students (Sname,Department,Year,Email,Contactno) VALUES(?,?,?,?,?)",
      [Sname,Department,Year,Email,Contactno]
    )
    res.status(200).json({
      sid:results.insertId,
      Sname,
      Department,
      Year,
      Email,
      Contactno
    })
  } catch (error) {
    res.status(400).json({err:error.message})
  }
})

app.put("/api/students/:id",async(req,res)=>{
  const id =Number(req.params.id)

  if(!Number.isInteger(id)||id<=0){
    return res.status(400).json("Invalid Id")
  }

  const Sname =String(req.body.Sname ?? "").trim()
  const Department=String(req.body.Department ?? "").trim()
  const Year=Number(req.body.Year ?? "")
  const Email=String(req.body.Email ?? "").trim()
  const Contactno=String(req.body.Contactno ?? "").trim()

  if(!Sname||!Department||!Year||!Email||!Contactno){
    res.status(400).json({message:"All Fields are Required"})
  }
  try {
    const[results]=await pool.query(
      "UPDATE students SET Sname=?,Department=?,Year=?,Email=?,Contactno=? WHERE sid=?",
      [Sname,Department,Year,Email,Contactno,id]
    )

    if(results.affectedRows===0){
      return res.status(404).json({error:"Data not Found"})
    }

    return res.status(200).json({
      sid:id,
      Sname,
      Department,
      Year,
      Email,
      Contactno
    })
    
  } catch (error) {
    if(error.code==="ER_DUP_ENTRY"){
      return res.status(409).json({error:"Duplicate email or contact number"})
    }
      res.status(500).json({err:error.message})  
  }
})

app.delete("/api/students/:id",async(req,res)=>{
  const id =Number(req.params.id)
  if(!Number.isInteger(id)||id<=0){
    return res.status(400).json({error:"Invalid Id"})
  }
  try {
    const [results]=await pool.query(
      "DELETE FROM students WHERE sid=?",
      [id]
    )
    if(results.affectedRows===0){
     return res.status(404).json("Data not Found")
    } 
    return res.status(200).json({message:'Successfully Deleted',id})
  } catch (error) {
    return res.status(500).json({err:error.message})
  }
})


app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`)
})