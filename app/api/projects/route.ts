import { apiError, json, readJson } from "@/lib/api";
import { connectDB } from "@/lib/db";
import { projectCreateSchema } from "@/lib/schemas";
import { createProject, listProjects } from "@/lib/services/project-service";

export async function GET() { try { await connectDB(); return json({ projects: await listProjects() }); } catch (error) { return apiError(error); } }
export async function POST(request: Request) { try { const body = projectCreateSchema.parse(await readJson(request)); await connectDB(); return json({ project: await createProject(body.name) }, 201); } catch (error) { return apiError(error); } }
