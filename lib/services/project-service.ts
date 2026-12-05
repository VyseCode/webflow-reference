import { randomUUID } from "node:crypto";
import { Project, type IElement, type IPage } from "@/models/Project";
import type { z } from "zod";
import type { pageSchema } from "@/lib/schemas";

type PageInput = z.infer<typeof pageSchema>;
export class ServiceError extends Error { constructor(message: string, public status = 400) { super(message); } }
function makeStarterPage(): IPage {
  const sectionId = randomUUID();
  const textId = randomUUID();
  const buttonId = randomUUID();
  const elements: IElement[] = [
    { id: sectionId, type: "section", name: "Hero section", content: "", x: 54, y: 58, width: 850, height: 378, styles: { color: "#24251f", background: "#f0f3e8", fontSize: 16, fontWeight: "400", padding: 38, borderRadius: 22, textAlign: "left" } },
    { id: textId, type: "text", name: "Headline", content: "Thoughtful spaces, made to feel like home.", x: 100, y: 142, width: 460, height: 114, styles: { color: "#24251f", background: "transparent", fontSize: 42, fontWeight: "700", padding: 0, borderRadius: 0, textAlign: "left" } },
    { id: buttonId, type: "button", name: "Primary button", content: "Explore the collection", x: 102, y: 290, width: 192, height: 46, styles: { color: "#ffffff", background: "#303d2d", fontSize: 13, fontWeight: "600", padding: 12, borderRadius: 7, textAlign: "center" } },
  ];
  return { id: randomUUID(), name: "Home", path: "/", elements };
}
export function slugify(value: string) { return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "untitled-site"; }
export async function listProjects() { return Project.find().sort({ updatedAt: -1 }).lean(); }
export async function createProject(name: string) {
  const slug = slugify(name) + "-" + randomUUID().slice(0, 5);
  const project = await Project.create({ name, slug, description: "A new visual canvas for your next big idea.", pages: [makeStarterPage()] });
  return project.toObject();
}
export async function findProject(id: string) { const project = await Project.findById(id).lean(); if (!project) throw new ServiceError("Project not found.", 404); return project; }
export async function updateProject(id: string, changes: { name?: string; description?: string }) { const project = await Project.findByIdAndUpdate(id, { $set: changes }, { new: true, runValidators: true }).lean(); if (!project) throw new ServiceError("Project not found.", 404); return project; }
export async function createPage(projectId: string, name: string, duplicateFrom?: string) {
  const project = await Project.findById(projectId); if (!project) throw new ServiceError("Project not found.", 404);
  const source = duplicateFrom ? project.pages.find((item) => item.id === duplicateFrom) : undefined;
  if (duplicateFrom && !source) throw new ServiceError("Page to duplicate was not found.", 404);
  const page: IPage = source ? { id: randomUUID(), name, path: "/" + slugify(name), elements: source.elements.map((element) => ({ ...(element as unknown as { toObject(): IElement }).toObject(), id: randomUUID() })) } : { id: randomUUID(), name, path: "/" + slugify(name), elements: [] };
  project.pages.push(page); await project.save(); return { page, project: project.toObject() };
}
export async function updatePage(projectId: string, pageId: string, data: PageInput) {
  const project = await Project.findById(projectId); if (!project) throw new ServiceError("Project not found.", 404);
  const index = project.pages.findIndex((item) => item.id === pageId); if (index < 0) throw new ServiceError("Page not found.", 404);
  const pageDocument = project.pages[index] as typeof project.pages[number] & { set: (value: PageInput) => void; toObject: () => IPage };
  pageDocument.set(data); await project.save();
  return { page: pageDocument.toObject(), project: project.toObject() };
}
export async function deletePage(projectId: string, pageId: string) {
  const project = await Project.findById(projectId); if (!project) throw new ServiceError("Project not found.", 404);
  if (project.pages.length <= 1) throw new ServiceError("A site needs at least one page.");
  const index = project.pages.findIndex((item) => item.id === pageId); if (index < 0) throw new ServiceError("Page not found.", 404);
  project.pages.splice(index, 1); await project.save(); return project.toObject();
}
export async function publishProject(id: string) { const project = await Project.findByIdAndUpdate(id, { $set: { status: "published", publishedAt: new Date() } }, { new: true }).lean(); if (!project) throw new ServiceError("Project not found.", 404); return project; }
