import { z } from "zod";

export const elementSchema = z.object({
  id: z.string().min(1), type: z.enum(["section", "text", "image", "button"]), name: z.string().max(80),
  content: z.string().max(2000), x: z.number().min(0).max(2000), y: z.number().min(0).max(3000),
  width: z.number().min(40).max(1400), height: z.number().min(24).max(1600),
  styles: z.object({ color: z.string().max(40), background: z.string().max(60), fontSize: z.number().min(8).max(100), fontWeight: z.string().max(20), padding: z.number().min(0).max(120), borderRadius: z.number().min(0).max(80), textAlign: z.enum(["left", "center", "right"]) }).default({ color: "#1c1c25", background: "transparent", fontSize: 16, fontWeight: "400", padding: 16, borderRadius: 12, textAlign: "left" }),
});
export const pageSchema = z.object({ name: z.string().trim().min(1).max(60), path: z.string().trim().min(1).max(100), elements: z.array(elementSchema).max(100) });
export const projectCreateSchema = z.object({ name: z.string().trim().min(2).max(80) });
export const projectUpdateSchema = z.object({ name: z.string().trim().min(2).max(80).optional(), description: z.string().max(240).optional() });
export const collectionCreateSchema = z.object({ name: z.string().trim().min(2).max(80) });
export const collectionUpdateSchema = z.object({ name: z.string().trim().min(2).max(80).optional(), slug: z.string().trim().min(1).max(80).optional() });
export const itemSchema = z.object({ values: z.record(z.string(), z.string().max(2000)) });
