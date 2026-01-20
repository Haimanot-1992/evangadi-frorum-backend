import StatusCodes from "http-status-codes";
import {
  getAnswersByQuestionId,
  createAnswer,
} from "../model/answer.model.js";

export const getAnswerByQuestionId = async (req, res) => {
  try {
    const { questionId } = req.params; // From route: /getAnswer/:questionId

    const [rows] = await getAnswersByQuestionId(questionId);

    if (!rows.length) {
      return res.status(StatusCodes.NOT_FOUND).json({
        message: "No answers found for this question",
      });
    }

    return res.status(StatusCodes.OK).json(rows);
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message: "An unexpected error occurred",
      err: error.message,
    });
  }
};

export const postAnswer = async (req, res) => {
  try {
    const { questionid, answer } = req.body;

    // Get userid from JWT middleware
    const userid = req.user.userid;

    if (!answer) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        msg: "Please provide an answer",
      });
    }

    if (!userid) {
      return res.status(StatusCodes.UNAUTHORIZED).json({
        msg: "User not authenticated",
      });
    }

    await createAnswer(questionid, userid, answer);

    res.status(StatusCodes.CREATED).json({
      msg: "Answer posted successfully",
    });
  } catch (err) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: err.message,
    });
  }
};
