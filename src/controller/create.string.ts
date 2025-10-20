import { Request, Response } from "express";
import StringModel from "../model/string";
import {
  countUniqueCharacters,
  getCharacterFrequency,
  getSHA256Hash,
  getWordCount,
  isPalindrome,
} from "../utils/index";

export const createString = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { value } = req.body;
    if (value === undefined || value === null) {
      res.status(400).json({ error: 'Missing "value" field' });
      return;
    }
    if (typeof value !== "string") {
      res.status(422).json({ error: '"value" must be a string' });
      return;
    }

    const existingString = await StringModel.findOne({ value });
    if (existingString) {
      res.status(409).json({ error: "String already exists in the system" });
      return;
    }

    const properties = {
      length: value.length,
      is_palindrome: isPalindrome(value),
      unique_characters: countUniqueCharacters(value),
      word_count: getWordCount(value),
      sha256_hash: getSHA256Hash(value),
      character_frequency_map: getCharacterFrequency(value),
    };

    const newString = await StringModel.create({
      id: properties.sha256_hash,
      value,
      properties,
    });

    res.status(201).json({
      id: newString.id,
      value: newString.value,
      properties: newString.properties,
      created_at: newString.created_at,
    });
  } catch (error) {
    console.error("Error creating string:", error);
    res.status(500).json({ message: "Internal server error" });
    return;
  }
};
