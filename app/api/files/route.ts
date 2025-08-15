import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    // ✅ Forward cookies from browser to backend
    const backendRes = await fetch("http://localhost:8080/api/files", {
      method: "GET",
      headers: {
        cookie: req.headers.get("cookie") || "",
      },
      credentials: "include", // this has to be there
    });

    if (!backendRes.ok) {
      const errorData = await backendRes.json();
      return NextResponse.json(errorData, { status: backendRes.status });
    }

    const data = await backendRes.json();
    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch files" },
      { status: 500 }
    );
  }
}
