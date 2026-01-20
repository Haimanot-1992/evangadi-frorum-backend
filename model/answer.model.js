import db from "../db/dbConfig.js";
export const getAnswersByQuestionId = (questionid) => {
  const sql = `
    SELECT u.username, a.answer 
    FROM users U
    JOIN answers a ON u.userid = a.userid
    WHERE a.questionid = ?
    `;
  return db.query(sql, [questionid]);
};
export const createAnswer = (questionid, userid, answer) => {
  const sql = `
    INSERT INTO answers (questionid, userid, answer) VALUES (?, ?, ?)
    `;
  return db.query(sql, [questionid, userid, answer]);
};
