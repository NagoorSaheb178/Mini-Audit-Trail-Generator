import { NextResponse } from "next/server";
import { getVersions } from "../../../lib/versionStore";

export async function GET() {
  const versions = getVersions();
  return NextResponse.json({ versions });
}
