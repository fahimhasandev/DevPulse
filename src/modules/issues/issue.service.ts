import { pool } from "../../db/index.js";

const getAllIssuesFromDB = async () => {
  const result = await pool.query(`SELECT * FROM users `);
  return result;
};

export const issueService = {
  getAllIssuesFromDB,
};
