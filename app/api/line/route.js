import { NextResponse } from "next/server";
import { getRotationFromId } from "@/lib/utils";

const LINE_ENTRIES = [
  {
    id: "line-001-misty-pier",
    type: "image",
    prompt: "misty pier at dawn, amber fog",
    thumbnailUrl: "https://picsum.photos/seed/darkroom-line-001/200/200",
  },
  {
    id: "line-002-red-darkroom",
    type: "image",
    prompt: "safelight glow on wet prints",
    thumbnailUrl: "https://picsum.photos/seed/darkroom-line-002/200/200",
  },
  {
    id: "line-003-film-reels",
    type: "video",
    prompt: "film reels spinning in warm light",
    thumbnailUrl: "https://picsum.photos/seed/darkroom-line-003/200/200",
  },
  {
    id: "line-004-forest-path",
    type: "image",
    prompt: "forest path, golden hour",
    thumbnailUrl: "https://picsum.photos/seed/darkroom-line-004/200/200",
  },
  {
    id: "line-005-coffee-still",
    type: "image",
    prompt: "coffee cup still life, shallow depth",
    thumbnailUrl: "https://picsum.photos/seed/darkroom-line-005/200/200",
  },
  {
    id: "line-006-city-rain",
    type: "image",
    prompt: "rain on city windows at night",
    thumbnailUrl: "https://picsum.photos/seed/darkroom-line-006/200/200",
  },
  {
    id: "line-007-coastal-cliffs",
    type: "video",
    prompt: "waves against coastal cliffs",
    thumbnailUrl: "https://picsum.photos/seed/darkroom-line-007/200/200",
  },
  {
    id: "line-008-vintage-camera",
    type: "image",
    prompt: "vintage camera on wooden desk",
    thumbnailUrl: "https://picsum.photos/seed/darkroom-line-008/200/200",
  },
];

/**
 * GET /api/line — static clothesline history with deterministic rotation.
 */
export async function GET() {
  try {
    const data = LINE_ENTRIES.map((entry) => ({
      ...entry,
      rotation: getRotationFromId(entry.id),
    }));

    return NextResponse.json({ success: true, data });
  } catch {
    return NextResponse.json(
      { success: false, error: "Could not load the drying line." },
      { status: 500 }
    );
  }
}
