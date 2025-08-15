// app/api/upload/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    // ✅ Read the file/form data from the request
    const formData = await req.formData();

    // ✅ Forward request to Spring Boot backend with cookies
    const backendRes = await fetch("http://localhost:8080/api/upload", {
      method: "POST",
      headers: {
        cookie: req.headers.get("cookie") || "",
      },
      body: formData,
      credentials: "include",
    });

    if (!backendRes.ok) {
      const errorData = await backendRes.json();
      return NextResponse.json(errorData, { status: backendRes.status });
    }

    const data = await backendRes.json();
    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Upload failed" },
      { status: 500 }
    );
  }
}
