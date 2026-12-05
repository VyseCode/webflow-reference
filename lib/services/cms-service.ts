import { randomUUID } from "node:crypto";
import { Collection } from "@/models/Collection";
import { Project } from "@/models/Project";
import { ServiceError } from "@/lib/services/project-service";

const defaultFields = [{ key: "name", label: "Name", type: "text" as const }, { key: "slug", label: "Slug", type: "text" as const }, { key: "status", label: "Status", type: "text" as const }, { key: "summary", label: "Summary", type: "text" as const }];
function slugify(value: string) { return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "collection"; }
export async function listCollections(projectId?: string) {
  if (projectId) return Collection.find({ projectId }).sort({ createdAt: 1 }).lean();
  const project = await Project.findOne().sort({ createdAt: 1 }).select("_id").lean();
  return project ? Collection.find({ projectId: project._id }).sort({ createdAt: 1 }).lean() : [];
}
export async function createCollection(projectId: string, name: string) {
  if (!(await Project.exists({ _id: projectId }))) throw new ServiceError("Project not found.", 404);
  const baseSlug = slugify(name); const slug = baseSlug + "-" + randomUUID().slice(0, 4);
  return (await Collection.create({ projectId, name, slug, fields: defaultFields })).toObject();
}
export async function updateCollection(id: string, changes: { name?: string; slug?: string }) { const collection = await Collection.findByIdAndUpdate(id, { $set: changes }, { new: true, runValidators: true }).lean(); if (!collection) throw new ServiceError("Collection not found.", 404); return collection; }
export async function deleteCollection(id: string) { const result = await Collection.findByIdAndDelete(id); if (!result) throw new ServiceError("Collection not found.", 404); return { deleted: true }; }
export async function createItem(collectionId: string, values: Record<string, string>) { const collection = await Collection.findById(collectionId); if (!collection) throw new ServiceError("Collection not found.", 404); const item = { id: randomUUID(), values, updatedAt: new Date() }; collection.items.push(item); await collection.save(); return item; }
export async function updateItem(collectionId: string, itemId: string, values: Record<string, string>) { const collection = await Collection.findById(collectionId); if (!collection) throw new ServiceError("Collection not found.", 404); const item = collection.items.find((candidate) => candidate.id === itemId); if (!item) throw new ServiceError("Item not found.", 404); item.values = { ...item.values, ...values }; item.updatedAt = new Date(); await collection.save(); return item; }
export async function deleteItem(collectionId: string, itemId: string) { const collection = await Collection.findById(collectionId); if (!collection) throw new ServiceError("Collection not found.", 404); const index = collection.items.findIndex((item) => item.id === itemId); if (index < 0) throw new ServiceError("Item not found.", 404); collection.items.splice(index, 1); await collection.save(); return { deleted: true }; }
