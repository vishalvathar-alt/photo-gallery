import { NextResponse } from "next/server";
import { getPhotos } from "@/lib/db";

export async function GET() {
  try { return NextResponse.json({ photos: getPhotos() }); }
  catch (error) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}