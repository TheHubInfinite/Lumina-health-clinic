import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend working ✅");
});

app.post("/api/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const response = await axios.post(
      "https://api-inference.huggingface.co/models/google-t5/t5-base",
      { inputs: userMessage },
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json({
      reply: response.data[0]?.generated_text || "No response",
    });

  } catch (error) {
    console.error("HF Error:", error.response?.data || error.message);
    res.status(500).json({ 
      error: "Error", 
      details: error.response?.data || error.message 
    });
  }
}); // <--- These brackets were missing in your screenshot!

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});