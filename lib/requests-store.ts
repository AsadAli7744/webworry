import { promises as fs } from "fs";
import path from "path";

/**
 * Stores website order requests as one JSON object per line (JSONL) in <DATA_DIR>/requests.jsonl.
 * - Local dev: defaults to ./data (git-ignored).
 * - Railway/any host: the filesystem is wiped on every deploy unless you attach a volume.
 *   Mount a volume (e.g. at /data) and set DATA_DIR=/data so requests survive redeploys.
 */
export type OrderRequest = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  business: string;
  industry: string;
  plan: string;
  message: string;
  links: string[];
  source: string;
};

const dir = () => process.env.DATA_DIR || path.join(process.cwd(), "data");
const file = () => path.join(dir(), "requests.jsonl");

export async function saveRequest(r: OrderRequest) {
  await fs.mkdir(dir(), { recursive: true });
  await fs.appendFile(file(), JSON.stringify(r) + "\n", "utf8");
}

export async function listRequests(): Promise<OrderRequest[]> {
  try {
    const raw = await fs.readFile(file(), "utf8");
    return raw
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as OrderRequest)
      .reverse(); // newest first
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw e;
  }
}
