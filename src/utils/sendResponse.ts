import type { Response } from "express";
import type { IResponseData } from "../interfaces/response.interface";

export const sendResponse = <T>(
  res: Response,
  statusCode: number,
  payload: IResponseData<T>,
): Response => {
  return res.status(statusCode).json(payload);
};
