import { FilterQuery, FilterResult, FiltersApplied } from "../@types/interface";


export const stringFilters = (queryParams: any): FilterResult => {
  const {
    is_palindrome,
    min_length,
    max_length,
    word_count,
    contains_character,
  } = queryParams;

  const filter: FilterQuery = {};
  const filtersApplied: FiltersApplied = {};

  if (is_palindrome !== undefined) {
    if (is_palindrome !== "true" && is_palindrome !== "false") {
      return {
        filter: {},
        filtersApplied: {},
        error: "Invalid query parameter: is_palindrome must be 'true' or 'false'",
      };
    }
    const isPalindromeValue = is_palindrome === "true";
    filter["properties.is_palindrome"] = isPalindromeValue;
    filtersApplied.is_palindrome = isPalindromeValue;
  }

  if (min_length !== undefined) {
    const minLengthNum = parseInt(min_length as string, 10);
    if (isNaN(minLengthNum) || minLengthNum < 0) {
      return {
        filter: {},
        filtersApplied: {},
        error: "Invalid query parameter: min_length must be a non-negative integer",
      };
    }
    filter["properties.length"] = {
      ...filter["properties.length"],
      $gte: minLengthNum,
    };
    filtersApplied.min_length = minLengthNum;
  }

  if (max_length !== undefined) {
    const maxLengthNum = parseInt(max_length as string, 10);
    if (isNaN(maxLengthNum) || maxLengthNum < 0) {
      return {
        filter: {},
        filtersApplied: {},
        error: "Invalid query parameter: max_length must be a non-negative integer",
      };
    }
    filter["properties.length"] = {
      ...filter["properties.length"],
      $lte: maxLengthNum,
    };
    filtersApplied.max_length = maxLengthNum;
  }


  if (min_length !== undefined && max_length !== undefined) {
    const minLengthNum = parseInt(min_length as string, 10);
    const maxLengthNum = parseInt(max_length as string, 10);
    if (minLengthNum > maxLengthNum) {
      return {
        filter: {},
        filtersApplied: {},
        error: "Invalid query parameters: min_length cannot be greater than max_length",
      };
    }
  }

  if (word_count !== undefined) {
    const wordCountNum = parseInt(word_count as string, 10);
    if (isNaN(wordCountNum) || wordCountNum < 0) {
      return {
        filter: {},
        filtersApplied: {},
        error: "Invalid query parameter: word_count must be a non-negative integer",
      };
    }
    filter["properties.word_count"] = wordCountNum;
    filtersApplied.word_count = wordCountNum;
  }

  if (contains_character !== undefined) {
    const char = contains_character as string;
    if (char.length !== 1) {
      return {
        filter: {},
        filtersApplied: {},
        error: "Invalid query parameter: contains_character must be a single character",
      };
    }

    filter.value = {
      $regex: char.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      $options: "i",
    };
    filtersApplied.contains_character = char;
  }

  return {
    filter,
    filtersApplied,
  };
};