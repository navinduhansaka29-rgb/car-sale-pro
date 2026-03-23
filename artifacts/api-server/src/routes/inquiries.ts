import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { inquiriesTable } from "@workspace/db/schema";
import { CreateInquiryBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/inquiries", async (req, res) => {
  const body = CreateInquiryBody.parse(req.body);
  const [inquiry] = await db
    .insert(inquiriesTable)
    .values(body)
    .returning();
  res.status(201).json(inquiry);
});

export default router;
