import { apiError, json, readJson } from "@/lib/api";
import { connectDB } from "@/lib/db";
import { pageSchema } from "@/lib/schemas";
import { deletePage, updatePage } from "@/lib/services/project-service";
export async function PUT(request: Request, { params }: { params: Promise<{ projectId: string; pageId: string }> }) { try { const body = pageSchema.parse(await readJson(request)); await connectDB(); const { projectId, pageId } = await params; return json(await updatePage(projectId, pageId, body)); } catch (error) { return apiError(error); } }
export async function DELETE(_request: Request, { params }: { params: Promise<{ projectId: string; pageId: string }> }) { try { await connectDB(); const { projectId, pageId } = await params; return json({ project: await deletePage(projectId, pageId) }); } catch (error) { return apiError(error); } }
