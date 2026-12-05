import mongoose from "mongoose";
import { randomUUID } from "node:crypto";

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/webflow_ref";
const projectSchema = new mongoose.Schema({ name: String, slug: String, description: String, status: String, publishedAt: Date, pages: [mongoose.Schema.Types.Mixed] }, { timestamps: true, collection: "projects" });
projectSchema.index({ slug: 1 }, { unique: true });
const collectionSchema = new mongoose.Schema({ projectId: mongoose.Schema.Types.ObjectId, name: String, slug: String, fields: [mongoose.Schema.Types.Mixed], items: [mongoose.Schema.Types.Mixed] }, { timestamps: true, collection: "collections" });
collectionSchema.index({ projectId: 1, slug: 1 }, { unique: true });
const Project = mongoose.models.SeedProject || mongoose.model("SeedProject", projectSchema);
const Collection = mongoose.models.SeedCollection || mongoose.model("SeedCollection", collectionSchema);

const projectSlug = "morrow-studio";
const collectionSlug = "journal";
const newId = () => randomUUID();
const baseStyles = { color: "#24251f", background: "transparent", fontSize: 16, fontWeight: "400", padding: 0, borderRadius: 0, textAlign: "left" };

try {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  let project = await Project.findOne({ slug: projectSlug });
  if (!project) {
    const heroId = newId(); const headingId = newId(); const copyId = newId(); const buttonId = newId(); const imageId = newId();
    project = await Project.create({ name: "Morrow Studio", slug: projectSlug, description: "A slower kind of living. Furniture and objects for the everyday.", status: "draft", pages: [{ id: newId(), name: "Home", path: "/", elements: [
      { id: heroId, type: "section", name: "Hero section", content: "", x: 48, y: 44, width: 938, height: 484, styles: { ...baseStyles, background: "#f0f3e8", padding: 42, borderRadius: 22 } },
      { id: headingId, type: "text", name: "Hero headline", content: "A slower kind of living.", x: 96, y: 154, width: 430, height: 116, styles: { ...baseStyles, fontSize: 48, fontWeight: "700" } },
      { id: copyId, type: "text", name: "Intro copy", content: "Thoughtful furniture and everyday objects, made to feel at home.", x: 100, y: 290, width: 360, height: 58, styles: { ...baseStyles, color: "#777a70", fontSize: 15 } },
      { id: buttonId, type: "button", name: "Shop button", content: "Explore the collection", x: 98, y: 381, width: 192, height: 46, styles: { ...baseStyles, color: "#ffffff", background: "#303d2d", fontSize: 13, fontWeight: "600", padding: 12, borderRadius: 7, textAlign: "center" } },
      { id: imageId, type: "image", name: "Editorial image", content: "", x: 604, y: 102, width: 310, height: 362, styles: { ...baseStyles, background: "#c2cbb7", borderRadius: 14 } },
    ] }, { id: newId(), name: "Our story", path: "/our-story", elements: [{ id: newId(), type: "section", name: "Story section", content: "", x: 48, y: 44, width: 900, height: 340, styles: { ...baseStyles, background: "#f4eee6", padding: 36, borderRadius: 18 } }, { id: newId(), type: "text", name: "Story heading", content: "Made for the moments in between.", x: 86, y: 120, width: 540, height: 100, styles: { ...baseStyles, fontSize: 38, fontWeight: "700" } }] }] });
    console.log("Created starter project: Morrow Studio");
  } else console.log("Starter project already exists; left it unchanged.");
  const existingCollection = await Collection.findOne({ projectId: project._id, slug: collectionSlug });
  if (!existingCollection) {
    await Collection.create({ projectId: project._id, name: "Journal", slug: collectionSlug, fields: [{ key: "name", label: "Name", type: "text" }, { key: "slug", label: "Slug", type: "text" }, { key: "status", label: "Status", type: "text" }, { key: "summary", label: "Summary", type: "text" }], items: [
      { id: newId(), values: { name: "The art of a slower morning", slug: "slower-morning", status: "Published", summary: "Small rituals for softer starts." }, updatedAt: new Date() },
      { id: newId(), values: { name: "Materials that age with you", slug: "honest-materials", status: "Draft", summary: "Why we choose wood, linen, and time." }, updatedAt: new Date() },
      { id: newId(), values: { name: "Room to breathe", slug: "room-to-breathe", status: "Published", summary: "Creating a home around what matters." }, updatedAt: new Date() },
    ] });
    console.log("Created starter Journal collection with sample content.");
  } else console.log("Starter Journal collection already exists; left it unchanged.");
} catch (error) { console.error("Seed failed:", error instanceof Error ? error.message : error); process.exitCode = 1; } finally { await mongoose.disconnect(); }
