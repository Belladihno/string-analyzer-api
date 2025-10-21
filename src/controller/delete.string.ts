import { Request, Response } from "express";
import StringModel from "../model/string";
export const deleteString = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { string_value } = req.params;
    if (!string_value) {
      res.status(400).json({ error: "String value parameter is required" });
      return;
    }

    const stringToDelete = await StringModel.findOneAndDelete({
      value: string_value,
    });
    if (!stringToDelete) {
      res.status(404).json({ error: "String does not exist in the system" });
      return;
    }

    res.status(204).send();
  } catch (error) {
    console.error("Error deleting string:", error);
    res.status(500).json({ error: "Internal server error" });
    return;
  }
};
