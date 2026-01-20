import express from "express";
import {
  askQuestion,
  getAllQuestions,
  getSingleQuestion,
} from "../controller/question.controller.js";
const router = express.Router();
//Route to submit a question
router.post("/askquestion", askQuestion);
//Route to get all questions
router.get("/getallquestions", getAllQuestions);
//Route to get a single question by id
router.get("/getsinglequestion/:questionid", getSingleQuestion);
export default router;
