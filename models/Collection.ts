import { Schema, model, models, type Model, type Types } from "mongoose";

export interface IField { key: string; label: string; type: "text"; }
export interface IItem { id: string; values: Record<string, string>; updatedAt: Date; }
export interface ICollection { _id: Types.ObjectId; projectId: Types.ObjectId; name: string; slug: string; fields: IField[]; items: IItem[]; createdAt: Date; updatedAt: Date; }
const fieldSchema = new Schema<IField>({ key: { type: String, required: true }, label: { type: String, required: true }, type: { type: String, default: "text" } }, { _id: false });
const itemSchema = new Schema<IItem>({ id: { type: String, required: true }, values: { type: Schema.Types.Mixed, default: {} }, updatedAt: { type: Date, default: Date.now } }, { _id: false });
const collectionSchema = new Schema<ICollection>({ projectId: { type: Schema.Types.ObjectId, ref: "Project", required: true, index: true }, name: { type: String, required: true }, slug: { type: String, required: true }, fields: { type: [fieldSchema], default: [] }, items: { type: [itemSchema], default: [] } }, { timestamps: true });
collectionSchema.index({ projectId: 1, slug: 1 }, { unique: true });
export const Collection: Model<ICollection> = (models.Collection as Model<ICollection>) || model<ICollection>("Collection", collectionSchema);
