import { NextResponse } from "next/server";
import { addVersion, getLastContent } from "../../../lib/versionStore";

function tokenize(text) {
  if (!text) return [];
  return text
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

export async function POST(request) {
  const body = await request.json();
  const newContent = (body?.content || "").toString();

  const prevContent = getLastContent();

  const prevWords = tokenize(prevContent);
  const newWords = tokenize(newContent);

  const prevSet = new Set(prevWords);
  const newSet = new Set(newWords);

  const addedWords = [...newSet].filter((w) => !prevSet.has(w));
  const removedWords = [...prevSet].filter((w) => !newSet.has(w));

  const version = {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    addedWords,
    removedWords,
    oldLength: prevWords.length,
    newLength: newWords.length,
  };

  addVersion(version, newContent);

  return NextResponse.json({ success: true, version });
}
