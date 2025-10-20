import { Request, Response } from "express";
import StringModel from "../model/string";

export const getStringById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { string_value } = req.params;
    if(!string_value) {
        res.status()
    }
    const 
  } catch (error) {}
};
