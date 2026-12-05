import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { ServiceError } from "@/lib/services/project-service";

export function json(data: unknown, status = 200) { return NextResponse.json(data, { status }); }
export function apiError(error: unknown) {
  if (error instanceof ZodError) return json({ error: "Please check the submitted details.", details: error.issues }, 400);
  if (error instanceof ServiceError) return json({ error: error.message }, error.status);
  if (error instanceof SyntaxError) return json({ error: "Request body must be valid JSON." }, 400);
  if (error && typeof error === "object" && "name" in error && error.name === "CastError") return json({ error: "That record could not be found." }, 404);
  console.error("API request failed", error);
  return json({ error: "We couldn't reach the site workspace. Check MongoDB and try again." }, 503);
}
export async function readJson(request: Request) { return request.json(); }
