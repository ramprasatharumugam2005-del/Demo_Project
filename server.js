import express from "express";
import cors from "cors";
import "dotenv/config";
import authRouter from "./routes/auth.js";


const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());
app.use(cors());

app.use("/api/auth", authRouter);


app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

