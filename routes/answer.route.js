import express from "express";
const router = express.Router();

import {
  postAnswer,
  getAnswerByQuestionId,
} from "../controller/answer.controller.js";
router.post("/answerQuestion", postAnswer);
router.get("/getAnswer/:questionId", getAnswerByQuestionId);

export default router;
