import { apiError, json, readJson } from "@/lib/api";
import { connectDB } from "@/lib/db";
import { collectionUpdateSchema } from "@/lib/schemas";
import { deleteCollection, updateCollection } from "@/lib/services/cms-service";
export async function PATCH(request: Request, { params }: { params: Promise<{ collectionId: string }> }) { try { const body = collectionUpdateSchema.parse(await readJson(request)); await connectDB(); const { collectionId } = await params; return json({ collection: await updateCollection(collectionId, body) }); } catch (error) { return apiError(error); } }
export async function DELETE(_request: Request, { params }: { params: Promise<{ collectionId: string }> }) { try { await connectDB(); const { collectionId } = await params; return json(await deleteCollection(collectionId)); } catch (error) { return apiError(error); } }
