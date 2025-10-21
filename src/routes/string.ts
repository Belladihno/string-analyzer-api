import { filterByNaturalLanguage } from "../controller/natural.language.filter";
import { createString } from "../controller/create.string";
import { deleteString } from "../controller/delete.string";
import { getStringByValue } from "../controller/get.string";
import { getAllStrings } from "../controller/get.strings";
import { Router } from "express";

const router = Router();

router.get("/filter-by-natural-language", filterByNaturalLanguage);
router.get("/", getAllStrings);
router.get("/:string_value", getStringByValue)
router.post("/", createString);
router.delete("/:string_value", deleteString);

export default router;
