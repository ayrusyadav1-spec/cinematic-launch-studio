import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { storeUpload } from "@/lib/storage";

const ACCEPTED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "model/gltf-binary",
  "model/gltf+json",
  "application/octet-stream"
];

export async function POST(request: Request) {
  try {
    const session = getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "File is required" }, { status: 400 });
    }

    if (!ACCEPTED_TYPES.includes(file.type) && !file.name.endsWith(".glb") && !file.name.endsWith(".gltf")) {
      return NextResponse.json({ error: "Unsupported file type" }, { status: 400 });
    }

    const url = await storeUpload(file);
    return NextResponse.json({ url });
  } catch (error) {
    console.error("Upload failed", error);
    return NextResponse.json({ error: "Failed to upload file" }, { status: 500 });
  }
}
