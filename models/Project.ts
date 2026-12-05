import { Schema, model, models, type Model, type Types } from "mongoose";

export type ElementType = "section" | "text" | "image" | "button";
export interface IElement { id: string; type: ElementType; name: string; content: string; x: number; y: number; width: number; height: number; styles: { color: string; background: string; fontSize: number; fontWeight: string; padding: number; borderRadius: number; textAlign: "left" | "center" | "right" }; }
export interface IPage { id: string; name: string; path: string; elements: IElement[]; }
export interface IProject { _id: Types.ObjectId; name: string; slug: string; description: string; status: "draft" | "published"; publishedAt?: Date; pages: IPage[]; createdAt: Date; updatedAt: Date; }

const elementSchema = new Schema<IElement>({
  id: { type: String, required: true }, type: { type: String, enum: ["section", "text", "image", "button"], required: true }, name: { type: String, required: true }, content: { type: String, default: "" },
  x: { type: Number, default: 40 }, y: { type: Number, default: 40 }, width: { type: Number, default: 240 }, height: { type: Number, default: 80 },
  styles: { color: { type: String, default: "#1c1c25" }, background: { type: String, default: "transparent" }, fontSize: { type: Number, default: 16 }, fontWeight: { type: String, default: "400" }, padding: { type: Number, default: 16 }, borderRadius: { type: Number, default: 12 }, textAlign: { type: String, default: "left" } },
}, { _id: false });
const pageSchema = new Schema<IPage>({ id: { type: String, required: true }, name: { type: String, required: true }, path: { type: String, required: true }, elements: { type: [elementSchema], default: [] } }, { _id: false });
const projectSchema = new Schema<IProject>({
  name: { type: String, required: true, trim: true }, slug: { type: String, required: true, unique: true, index: true }, description: { type: String, default: "" }, status: { type: String, enum: ["draft", "published"], default: "draft" }, publishedAt: Date, pages: { type: [pageSchema], default: [] },
}, { timestamps: true });
export const Project: Model<IProject> = (models.Project as Model<IProject>) || model<IProject>("Project", projectSchema);
