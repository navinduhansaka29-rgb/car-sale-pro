import { Router, type IRouter } from "express";
import healthRouter from "./health";
import carsRouter from "./cars";
import inquiriesRouter from "./inquiries";
import geminiRouter from "./gemini";

const router: IRouter = Router();

router.use(healthRouter);
router.use(carsRouter);
router.use(inquiriesRouter);
router.use(geminiRouter);

export default router;
