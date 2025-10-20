import crypto from "crypto";

export const isPalindrome = (str: string): boolean => {
  const strInput = str.toLowerCase().replace(/\s+/g, "");
  return strInput === strInput.split("").reverse().join("");
};

export const countUniqueCharacters = (str: string): number => {
  return new Set(str).size;
};

export const getSHA256Hash = (str: string): string => {
  return crypto.createHash("sha256").update(str).digest("hex");
};

export const getWordCount = (str: string): number => {
  const words = str.trim().split(/\s+/);
  return str.trim() ? words.length : 0;
};

export const getCharacterFrequency = (str: string): Record<string, number> => {
  const freq: Record<string, number> = {};

  for (let i = 0; i < str.length; i++) {
    const char = str[i];

    if (freq[char]) {
      freq[char] = freq[char] + 1;
    } else {
      freq[char] = 1;
    }
  }

  return freq;
};


