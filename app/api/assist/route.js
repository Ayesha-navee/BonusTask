import { NextResponse } from "next/server";

const ENHANCEMENTS = [
  "soft natural light, shallow depth of field",
  "warm tungsten tones, subtle film grain",
  "cinematic composition, professional photo shoot quality",
  "rich amber highlights, enclosed darkroom mood",
  "85mm lens, creamy bokeh, intimate framing",
];

/**
 * POST /api/assist — mock safelight prompt refinement (Magnific AI prompt assist).
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const { prompt } = body;

    if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
      return NextResponse.json(
        { success: false, error: "Load some film before asking for assist." },
        { status: 400 }
      );
    }

    await new Promise((resolve) => setTimeout(resolve, 600 + Math.random() * 400));

    const trimmed = prompt.trim();
    const hash = trimmed.length + trimmed.charCodeAt(0);
    const enhancement = ENHANCEMENTS[hash % ENHANCEMENTS.length];
    const enhanced = trimmed.endsWith(".")
      ? `${trimmed.slice(0, -1)}, ${enhancement}.`
      : `${trimmed}, ${enhancement}.`;

    return NextResponse.json({ success: true, data: { prompt: enhanced } });
  } catch {
    return NextResponse.json(
      { success: false, error: "Safelight assist flickered out. Try again." },
      { status: 500 }
    );
  }
}
