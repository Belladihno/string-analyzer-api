import { createString } from "@/controller/create.string";
import { Router } from "express";

const router = Router();

router.post("/", createString);

export default router;
