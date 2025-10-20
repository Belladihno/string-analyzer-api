import { Request, Response } from "express";
import StringModel from "../model/string";
import { stringFilters } from "../utils/filter";

export const getAllStrings = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { filter, filtersApplied, error } = stringFilters(req.query);

    if (error) {
      res.status(400).json({ error });
      return;
    }

    const strings = await StringModel.find(filter).sort({ created_at: -1 });

    const response = {
      data: strings.map((str) => ({
        id: str.id,
        value: str.value,
        properties: str.properties,
        created_at: str.created_at,
      })),
      count: strings.length,
      filters_applied: filtersApplied,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Error retrieving strings:", error);
    res.status(500).json({ message: "Internal server error" });
    return;
  }
};