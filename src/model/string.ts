import { IStringAnalysis } from "../@types/interface";
import { Schema, model } from "mongoose";

const stringSchema = new Schema<IStringAnalysis>(
  {
    id: {
      type: String,
      required: true,
      unique: true,
    },
    value: {
      type: String,
      required: true,
    },
    properties: {
      length: { type: Number, required: true },
      is_palindrome: { type: Boolean, required: true },
      unique_characters: { type: Number, required: true },
      word_count: { type: Number, required: true },
      sha256_hash: { type: String, required: true },
      character_frequency_map: {
        type: Map,
        of: Number,
        required: true,
      },
    },
    created_at: {
      type: Date,
      default: Date.now,
    },
  },
  {
    versionKey: false,
  }
);

stringSchema.index({ value: 1 });
stringSchema.index({ id: 1 });

export default model<IStringAnalysis>("String", stringSchema);
