import { readFile } from "node:fs/promises";
import path from "node:path";
import { invitationSchema, sectionsSchema } from "@/lib/schemas";

async function readJsonFile(relativePath: string) {
  const fullPath = path.join(
    /* turbopackIgnore: true */ process.cwd(),
    relativePath,
  );
  const raw = await readFile(fullPath, "utf-8");
  return JSON.parse(raw) as unknown;
}

export async function loadInvitationConfig() {
  const json = await readJsonFile("data/invitation.json");
  return invitationSchema.parse(json);
}

export async function loadSectionsConfig() {
  const json = await readJsonFile("data/sections.json");
  return sectionsSchema.parse(json);
}

