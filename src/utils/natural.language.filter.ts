import { NLParseResult, ParsedFilters } from "@/@types/interface";

export const parseNaturalLanguageQuery = (query: string): NLParseResult => {
  const lowerQuery = query.toLowerCase().trim();
  const parsed_filters: ParsedFilters = {};
  const conflicts: string[] = [];

  if (/\b(single|one)\s+word\b/i.test(lowerQuery)) {
    parsed_filters.word_count = 1;
  }

  const twoWordMatch = lowerQuery.match(/\b(two|2)\s+words?\b/);
  if (twoWordMatch) {
    if (parsed_filters.word_count && parsed_filters.word_count !== 2) {
      conflicts.push("Multiple conflicting word count specifications");
    }
    parsed_filters.word_count = 2;
  }

  const threeWordMatch = lowerQuery.match(/\b(three|3)\s+words?\b/);
  if (threeWordMatch) {
    if (parsed_filters.word_count && parsed_filters.word_count !== 3) {
      conflicts.push("Multiple conflicting word count specifications");
    }
    parsed_filters.word_count = 3;
  }

  const wordCountMatch = lowerQuery.match(/\b(\d+)\s+words?\b/);
  if (wordCountMatch) {
    const count = parseInt(wordCountMatch[1], 10);
    if (parsed_filters.word_count && parsed_filters.word_count !== count) {
      conflicts.push("Multiple conflicting word count specifications");
    }
    parsed_filters.word_count = count;
  }

  if (/\b(palindrome|palindromic)\b/i.test(lowerQuery)) {
    parsed_filters.is_palindrome = true;
  }

  const longerThanMatch = lowerQuery.match(
    /\b(?:longer|more)\s+than\s+(\d+)\s+characters?\b/
  );
  if (longerThanMatch) {
    const length = parseInt(longerThanMatch[1], 10);
    parsed_filters.min_length = length + 1;
  }

  const shorterThanMatch = lowerQuery.match(
    /\b(?:shorter|less)\s+than\s+(\d+)\s+characters?\b/
  );
  if (shorterThanMatch) {
    const length = parseInt(shorterThanMatch[1], 10);
    parsed_filters.max_length = length - 1;
  }

  const atLeastMatch = lowerQuery.match(/\bat\s+least\s+(\d+)\s+characters?\b/);
  if (atLeastMatch) {
    const length = parseInt(atLeastMatch[1], 10);
    if (parsed_filters.min_length && parsed_filters.min_length !== length) {
      conflicts.push("Multiple conflicting minimum length specifications");
    }
    parsed_filters.min_length = length;
  }

  const atMostMatch = lowerQuery.match(/\bat\s+most\s+(\d+)\s+characters?\b/);
  if (atMostMatch) {
    const length = parseInt(atMostMatch[1], 10);
    if (parsed_filters.max_length && parsed_filters.max_length !== length) {
      conflicts.push("Multiple conflicting maximum length specifications");
    }
    parsed_filters.max_length = length;
  }

  const exactlyMatch = lowerQuery.match(/\bexactly\s+(\d+)\s+characters?\b/);
  if (exactlyMatch) {
    const length = parseInt(exactlyMatch[1], 10);
    parsed_filters.min_length = length;
    parsed_filters.max_length = length;
  }

  const containsLetterMatch = lowerQuery.match(
    /\bcontain(?:ing|s)?\s+(?:the\s+)?(?:letter\s+|character\s+)?([a-z])\b/
  );
  if (containsLetterMatch) {
    parsed_filters.contains_character = containsLetterMatch[1];
  }

  const withLetterMatch = lowerQuery.match(
    /\b(?:with|has)\s+(?:the\s+)?(?:letter\s+|character\s+)?([a-z])\b/
  );
  if (withLetterMatch && !parsed_filters.contains_character) {
    parsed_filters.contains_character = withLetterMatch[1];
  }

  if (/\bfirst\s+vowel\b/i.test(lowerQuery)) {
    if (parsed_filters.contains_character && parsed_filters.contains_character !== 'a') {
      conflicts.push("Multiple conflicting character specifications");
    }
    parsed_filters.contains_character = 'a';
  }

  if (/\bsecond\s+vowel\b/i.test(lowerQuery)) {
    if (parsed_filters.contains_character && parsed_filters.contains_character !== 'e') {
      conflicts.push("Multiple conflicting character specifications");
    }
    parsed_filters.contains_character = 'e';
  }

  if (/\blast\s+vowel\b/i.test(lowerQuery)) {
    if (parsed_filters.contains_character && parsed_filters.contains_character !== 'u') {
      conflicts.push("Multiple conflicting character specifications");
    }
    parsed_filters.contains_character = 'u';
  }

  if (parsed_filters.min_length && parsed_filters.max_length) {
    if (parsed_filters.min_length > parsed_filters.max_length) {
      conflicts.push("Minimum length cannot be greater than maximum length");
    }
  }

  return {
    parsed_filters,
    conflicts: conflicts.length > 0 ? conflicts : undefined,
  };
};