import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyAccessToken } from "@/lib/access";
import fs from "fs";
import path from "path";

const MAP: Record<string, { file: string; name: string; type: string }> = {
  "sprint-pack": { file: "sprint-pack.pdf", name: "clawguru-sprint-pack.pdf", type: "application/pdf" },
  "incident-kit": { file: "incident-kit.zip", name: "clawguru-incident-kit.zip", type: "application/zip" },
};

export async function GET(req: Request) {
  const token = cookies().get("claw_access")?.value || "";
  const payload = token ? verifyAccessToken(token) : null;
  if (!payload) return NextResponse.json({ error: "not_authorized" }, { status: 401 });

  const url = new URL(req.url);
  const key = url.searchParams.get("key") || "";
  const item = MAP[key];
  if (!item) return NextResponse.json({ error: "unknown_key" }, { status: 404 });

  const fp = path.join(process.cwd(), "private_downloads", item.file);
  if (!fs.existsSync(fp)) return NextResponse.json({ error: "missing_file" }, { status: 500 });

  const stat = fs.statSync(fp);
  const stream = fs.createReadStream(fp);

  return new NextResponse(stream as any, {
    headers: {
      "content-type": item.type,
      "content-length": String(stat.size),
      "content-disposition": `attachment; filename="${item.name}"`,
      "cache-control": "no-store",
    },
  });
}
