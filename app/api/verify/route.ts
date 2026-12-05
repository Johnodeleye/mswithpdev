import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const txRef = searchParams.get("ref");

  if (!txRef) {
    return NextResponse.json({ error: "No reference provided" }, { status: 400 });
  }

  const secretKey = process.env.FLW_SECRET_KEY;

  if (!secretKey) {
    console.error("❌ FLW_SECRET_KEY is missing from .env.local");
    return NextResponse.json({ error: "Configuration error" }, { status: 500 });
  }

  try {
    const response = await fetch(`https://api.flutterwave.com/v3/transactions/verify_by_reference?tx_ref=${txRef}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    if (data.status === "success" && data.data?.status === "successful") {
      // No cookies! Just return success and the name
      return NextResponse.json({ 
        success: true, 
        name: data.data.customer.name,
        email: data.data.customer.email
      });
    } else {
      console.error("❌ Payment not successful:", data);
      return NextResponse.json({ error: data.message || "Payment not successful" }, { status: 400 });
    }
  } catch (error) {
    console.error("❌ Verification Fetch Error:", error);
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}