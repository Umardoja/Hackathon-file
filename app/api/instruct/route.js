import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const xmlResponse = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say>Welcome to the service. This is a demo voice application. Goodbye.</Say>
</Response>`;

    return new NextResponse(xmlResponse, {
      status: 200,
      headers: {
        "Content-Type": "application/xml",
      },
    });
  } catch (error) {
    console.error("Error processing POST request:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
