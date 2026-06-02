import type { Request, Response } from "express";
import sendResponse from "../../utils/sendResponse.js";
import { userService } from "./user.service.js";

const getAlluses = async (req: Request, res: Response) => {
  console.log(req);
  try {
    const result = await userService.getAllUsersFromDB();

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "user retrieved uscessfully",
      data: result.rows,
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: error.message,
      data: error,
    });
  }
};

export const userController = { getAlluses };
