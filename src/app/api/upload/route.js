import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { addPhoto } from "@/lib/db";

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!file) return NextResponse.json({ error: "No file uploaded" }, { status: 400 });

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const filename = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
    const uploadDir = path.join(process.cwd(), "public/uploads");

    try { await fs.access(uploadDir); } catch { await fs.mkdir(uploadDir, { recursive: true }); }

    const filepath = path.join(uploadDir, filename);
    await fs.writeFile(filepath, buffer);

    const photoRecord = addPhoto({ filename, originalName: file.name, url: `/uploads/${filename}` });
    return NextResponse.json({ success: true, photo: photoRecord });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}