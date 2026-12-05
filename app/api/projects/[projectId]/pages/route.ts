import { apiError, json, readJson } from "@/lib/api";
import { connectDB } from "@/lib/db";
import { findProject, createPage } from "@/lib/services/project-service";
import { z } from "zod";
const schema = z.object({ name: z.string().trim().min(1).max(60), duplicateFrom: z.string().optional() });
export async function GET(_request: Request, { params }: { params: Promise<{ projectId: string }> }) { try { await connectDB(); const { projectId } = await params; return json({ project: await findProject(projectId) }); } catch (error) { return apiError(error); } }
export async function POST(request: Request, { params }: { params: Promise<{ projectId: string }> }) { try { const body = schema.parse(await readJson(request)); await connectDB(); const { projectId } = await params; return json(await createPage(projectId, body.name, body.duplicateFrom), 201); } catch (error) { return apiError(error); } }
