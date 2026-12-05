import { apiError, json } from "@/lib/api";
import { connectDB } from "@/lib/db";
import { publishProject } from "@/lib/services/project-service";
export async function POST(_request: Request, { params }: { params: Promise<{ projectId: string }> }) { try { await connectDB(); const { projectId } = await params; return json({ project: await publishProject(projectId), notice: "Local demo published. No external deployment was performed." }); } catch (error) { return apiError(error); } }
