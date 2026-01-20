import { v4 as uuidv4 } from "uuid";
import {
  createQuestion,
  findAllQuestions,
  findQuestionById,
} from "../model/question.model.js";

export const askQuestion = async (req, res) => {
  try {
    const { title, desc } = req.body;

    // userid come from JWT
    const userid = req.user.userid;

    if (!userid) {
      return res.status(401).json({
        message: "Unauthorized: user not found in token",
      });
    }

    const questionid = uuidv4();

    await createQuestion([title, desc, questionid, userid]);

    res.status(201).json({
      message: "Question created successfully",
      questionid,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getAllQuestions = async (req, res) => {
  const [rows] = await findAllQuestions();
  res.json(rows);
};

export const getSingleQuestion = async (req, res) => {
  const { questionid } = req.params;
  const [rows] = await findQuestionById(questionid);

  if (!rows.length) {
    return res.status(404).json({ message: "Question not found" });
  }

  res.json(rows[0]);
};
