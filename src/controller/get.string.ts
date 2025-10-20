import { Request, Response } from "express";
import StringModel from "../model/string";

export const getStringByValue = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { string_value } = req.params;
    if (!string_value) {
      res.status(400).json({ error: "String value parameter is required" });
      return;
    }

    const existing_string_value = await StringModel.findOne({
      value: string_value,
    });
    if (!existing_string_value) {
      res.status(404).json({ error: "String does not exist in the system" });
      return;
    }

    res.status(200).json({
      id: existing_string_value.id,
      value: existing_string_value.value,
      properties: existing_string_value.properties,
      created_at: existing_string_value.created_at,
    });
  } catch (error) {
    console.error("Error retrieving string:", error);
    res.status(500).json({ message: "Internal server error" });
    return;
  }
};
