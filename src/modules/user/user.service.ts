import { pool } from "../../db/index.js";

const getAllUsersFromDB = async () => {
  const result = await pool.query(`SELECT * FROM users `);
  return result;
};

export const userService = {
  getAllUsersFromDB,
};
