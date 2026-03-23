import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { carsTable, insertCarSchema } from "@workspace/db/schema";
import { eq, and, gte, lte, ilike, or } from "drizzle-orm";
import { GetCarsQueryParams, CreateCarBody, GetCarByIdParams } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/cars", async (req, res) => {
  const query = GetCarsQueryParams.parse(req.query);

  const conditions = [];

  if (query.make) {
    conditions.push(ilike(carsTable.make, `%${query.make}%`));
  }
  if (query.condition) {
    conditions.push(eq(carsTable.condition, query.condition));
  }
  if (query.minYear !== undefined) {
    conditions.push(gte(carsTable.year, query.minYear));
  }
  if (query.maxYear !== undefined) {
    conditions.push(lte(carsTable.year, query.maxYear));
  }
  if (query.search) {
    conditions.push(
      or(
        ilike(carsTable.make, `%${query.search}%`),
        ilike(carsTable.model, `%${query.search}%`),
        ilike(carsTable.description, `%${query.search}%`)
      )!
    );
  }

  const cars = await db
    .select()
    .from(carsTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(carsTable.createdAt);

  const result = cars.map((car) => {
    let include = true;
    if (query.minPrice !== undefined && parseFloat(car.price) < query.minPrice) include = false;
    if (query.maxPrice !== undefined && parseFloat(car.price) > query.maxPrice) include = false;
    return include ? {
      ...car,
      price: parseFloat(car.price),
    } : null;
  }).filter(Boolean);

  res.json(result);
});

router.get("/cars/:id", async (req, res) => {
  const { id } = GetCarByIdParams.parse({ id: parseInt(req.params.id) });
  const [car] = await db.select().from(carsTable).where(eq(carsTable.id, id));
  if (!car) {
    res.status(404).json({ error: "Car not found" });
    return;
  }
  res.json({ ...car, price: parseFloat(car.price) });
});

router.post("/cars", async (req, res) => {
  const body = CreateCarBody.parse(req.body);
  const [car] = await db
    .insert(carsTable)
    .values({
      ...body,
      price: String(body.price),
      featured: body.featured ?? false,
    })
    .returning();
  res.status(201).json({ ...car, price: parseFloat(car.price) });
});

export default router;
