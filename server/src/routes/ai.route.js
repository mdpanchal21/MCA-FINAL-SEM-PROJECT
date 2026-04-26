import express from "express";
import { getAIAdvice } from "../controllers/ai.controller.js";
import { authentication } from "../util/authentication.js";

const route = express.Router();

route.post("/ai/advice", authentication, getAIAdvice);

export default route;
