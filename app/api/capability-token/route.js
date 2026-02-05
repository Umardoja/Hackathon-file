import { NextResponse } from "next/server"

export async function POST() {
  const username = process.env.AT_USERNAME
  const apiKey = process.env.AT_API_KEY
  const phoneNumber = process.env.AT_VOICE_NUMBER

  // Return demo token if credentials not configured
  if (!username || !apiKey || !phoneNumber) {
    return NextResponse.json({
      error: "API credentials not configured",
      demo: true,
    })
  }

  try {
    const response = await fetch(
      "https://webrtc.africastalking.com/capability-token/request",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          APIKEY: apiKey,
        },
        body: JSON.stringify({
          username,
          phoneNumber,
          clientName: "dialpad_client",
          incoming: "true",
          outgoing: "true",
          expire: "10800s",
        }),
      }
    )

    if (!response.ok) {
      throw new Error(`Token request failed: ${response.status}`)
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("[v0] Error generating token:", error)
    return NextResponse.json(
      { error: "Failed to generate token" },
      { status: 500 }
    )
  }
}
