import db from "../db/dbConfig.js";

export const createQuestion = (data) => {
  const sql = `
    INSERT INTO questions (title, description, questionid, userid)
    VALUES (?, ?, ?, ?)
  `;
  return db.query(sql, data);
};

export const findAllQuestions = () => {
  const sql = `
    SELECT u.userid, u.username, q.title, q.questionid, q.description
    FROM users u
    JOIN questions q ON u.userid = q.userid
    ORDER BY q.createdAt DESC
  `;
  return db.query(sql);
};

export const findQuestionById = (questionid) => {
  const sql = `
    SELECT u.username, q.title, q.questionid, q.description
    FROM users u
    JOIN questions q ON u.userid = q.userid
    WHERE q.questionid = ?
  `;
  return db.query(sql, [questionid]);
};
