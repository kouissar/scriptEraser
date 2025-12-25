import { NextRequest, NextResponse } from "next/server";
import { Jimp } from "jimp";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const image = await Jimp.read(buffer);

    // Heuristic Approach: "Keep Darkest Neutral"
    // 1. Printed text is typically black/dark gray (Low Luminance) and neutral (Low Saturation).
    // 2. Handwriting usually varies:
    //    - Blue/Red ink (High Saturation)
    //    - Pencil/Light Pen (High Luminance)
    // 3. We simply erase anything that isn't "Dark Neutral Text".

    const imageWidth = image.bitmap.width;
    const imageHeight = image.bitmap.height;

    image.scan(0, 0, imageWidth, imageHeight, (x, y, idx) => {
      const r = image.bitmap.data[idx + 0];
      const g = image.bitmap.data[idx + 1];
      const b = image.bitmap.data[idx + 2];

      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const saturation = max - min;
      // Perceived luminance (standard formula)
      const luminance = 0.299 * r + 0.587 * g + 0.114 * b;

      // Thresholds - Stricter to remove shadows
      // Text is very dark: limit < 90 helps remove shadows which are usually grayish (100-130)
      // Text is strictly neutral: saturation < 20
      const isDark = luminance < 90;
      const isNeutral = saturation < 20;

      if (isDark && isNeutral) {
        // It's likely printed text. Keep it.
        return;
      }

      // Erase everything else (Handwriting, Paper texture, Noise)
      image.bitmap.data[idx + 0] = 255;
      image.bitmap.data[idx + 1] = 255;
      image.bitmap.data[idx + 2] = 255;
    });

    const processedBuffer = await image.getBuffer("image/png");

    return new NextResponse(processedBuffer as any, {
      headers: {
        "Content-Type": "image/png",
      },
    });
  } catch (error: any) {
    console.error("Error processing image:", error);
    return NextResponse.json(
      { error: "Failed to process image: " + error.message },
      { status: 500 }
    );
  }
}
