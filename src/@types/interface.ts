export interface IStringAnalysis {
  id: string;
  value: string;
  properties: {
    length: number;
    is_palindrome: boolean;
    unique_characters: number;
    word_count: number;
    sha256_hash: string;
    character_frequency_map: Record<string, number>;
  };
  created_at: Date;
}

export interface FilterQuery {
  [key: string]: any;
}

export interface FiltersApplied {
  is_palindrome?: boolean;
  min_length?: number;
  max_length?: number;
  word_count?: number;
  contains_character?: string;
}

export interface FilterResult {
  filter: FilterQuery;
  filtersApplied: FiltersApplied;
  error?: string;
}

export interface ParsedFilters {
  word_count?: number;
  is_palindrome?: boolean;
  min_length?: number;
  max_length?: number;
  contains_character?: string;
}

export interface NLParseResult {
  parsed_filters: ParsedFilters;
  conflicts?: string[];
}