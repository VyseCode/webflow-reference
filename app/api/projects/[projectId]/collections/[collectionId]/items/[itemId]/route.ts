import { apiError, json, readJson } from "@/lib/api";
import { connectDB } from "@/lib/db";
import { itemSchema } from "@/lib/schemas";
import { deleteItem, updateItem } from "@/lib/services/cms-service";
export async function PATCH(request: Request, { params }: { params: Promise<{ collectionId: string; itemId: string }> }) { try { const body = itemSchema.parse(await readJson(request)); await connectDB(); const { collectionId, itemId } = await params; return json({ item: await updateItem(collectionId, itemId, body.values) }); } catch (error) { return apiError(error); } }
export async function DELETE(_request: Request, { params }: { params: Promise<{ collectionId: string; itemId: string }> }) { try { await connectDB(); const { collectionId, itemId } = await params; return json(await deleteItem(collectionId, itemId)); } catch (error) { return apiError(error); } }
