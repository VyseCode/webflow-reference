import { apiError, json, readJson } from "@/lib/api";
import { connectDB } from "@/lib/db";
import { projectUpdateSchema } from "@/lib/schemas";
import { findProject, updateProject } from "@/lib/services/project-service";

export async function GET(_request: Request, { params }: { params: Promise<{ projectId: string }> }) { try { await connectDB(); const { projectId } = await params; return json({ project: await findProject(projectId) }); } catch (error) { return apiError(error); } }
export async function PATCH(request: Request, { params }: { params: Promise<{ projectId: string }> }) { try { const body = projectUpdateSchema.parse(await readJson(request)); await connectDB(); const { projectId } = await params; return json({ project: await updateProject(projectId, body) }); } catch (error) { return apiError(error); } }
