import { apiError, json, readJson } from "@/lib/api";
import { connectDB } from "@/lib/db";
import { collectionCreateSchema } from "@/lib/schemas";
import { createCollection, listCollections } from "@/lib/services/cms-service";
export async function GET(_request: Request, { params }: { params: Promise<{ projectId: string }> }) { try { await connectDB(); const { projectId } = await params; return json({ collections: await listCollections(projectId) }); } catch (error) { return apiError(error); } }
export async function POST(request: Request, { params }: { params: Promise<{ projectId: string }> }) { try { const body = collectionCreateSchema.parse(await readJson(request)); await connectDB(); const { projectId } = await params; return json({ collection: await createCollection(projectId, body.name) }, 201); } catch (error) { return apiError(error); } }
