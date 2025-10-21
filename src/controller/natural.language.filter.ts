import { Request, Response } from "express";
import StringModel from "../model/string";
import { parseNaturalLanguageQuery } from "../utils/natural.language.filter";
import { stringFilters } from "../utils/filter";

export const filterByNaturalLanguage = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { query } = req.query;

    if (!query || typeof query !== "string") {
      res.status(400).json({
        error: "Missing or invalid 'query' parameter. Expected a natural language string.",
      });
      return;
    }

    const trimmedQuery = query.trim();
    if (!trimmedQuery) {
      res.status(400).json({
        error: "Query parameter cannot be empty.",
      });
      return;
    }

    const { parsed_filters, conflicts } = parseNaturalLanguageQuery(trimmedQuery);

    if (Object.keys(parsed_filters).length === 0) {
      res.status(400).json({
        error: "Unable to parse natural language query. No recognizable filters found.",
        hint: "Try queries like 'all single word palindromic strings' or 'strings longer than 10 characters'",
      });
      return;
    }

    if (conflicts && conflicts.length > 0) {
      res.status(422).json({
        error: "Query parsed but resulted in conflicting filters",
        conflicts: conflicts,
        parsed_filters: parsed_filters,
      });
      return;
    }

    const { filter, filtersApplied, error } = stringFilters(parsed_filters);

    if (error) {
      res.status(400).json({
        error: error,
        parsed_filters: parsed_filters,
      });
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
      interpreted_query: {
        original: trimmedQuery,
        parsed_filters: filtersApplied,
      },
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Error processing natural language query:", error);
    res.status(500).json({ error: "Internal server error" });
    return;
  }
};