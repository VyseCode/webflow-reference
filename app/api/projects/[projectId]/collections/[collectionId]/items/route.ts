import { apiError, json, readJson } from "@/lib/api";
import { connectDB } from "@/lib/db";
import { itemSchema } from "@/lib/schemas";
import { createItem } from "@/lib/services/cms-service";
import { Collection } from "@/models/Collection";
export async function GET(_request: Request, { params }: { params: Promise<{ collectionId: string }> }) { try { await connectDB(); const { collectionId } = await params; const collection = await Collection.findById(collectionId).lean(); if (!collection) return json({ error: "Collection not found." }, 404); return json({ items: collection.items }); } catch (error) { return apiError(error); } }
export async function POST(request: Request, { params }: { params: Promise<{ collectionId: string }> }) { try { const body = itemSchema.parse(await readJson(request)); await connectDB(); const { collectionId } = await params; return json({ item: await createItem(collectionId, body.values) }, 201); } catch (error) { return apiError(error); } }
