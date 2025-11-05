import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
  .then(() => {
    console.log(" Connected to MongoDB");
  })
  .catch((e) => {
    console.error(" Error connecting to MongoDB", e);
  });


const questionSchema = new mongoose.Schema({
  question: String,   
  options: [String],
  answer: Number,      
});

const Question = mongoose.model("Question", questionSchema);

app.get("/questions", async (req, res) => {
  try {
    const questions = await Question.find();
    res.json(questions);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch questions" });
  }
});


app.post("/questions", async (req, res) => {
  try {
    const { question, options, answer } = req.body;

    const newQ = new Question({ question, options, answer });
    await newQ.save();

    res.json({ message: " Question added" });
  } catch (e) {
    res.status(500).json({ error: "Failed to add question" });
  }
});


app.listen(4000, () => {
  console.log(" Server is running on port 4000");
});
