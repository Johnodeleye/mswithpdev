import { NextResponse } from "next/server";

// In-memory cache to prevent duplicate Telegram messages
const processedRefs = new Set<string>();

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const txRef = searchParams.get("ref");

  if (!txRef) {
    return NextResponse.json({ error: "No reference provided" }, { status: 400 });
  }

  const secretKey = process.env.FLW_SECRET_KEY;
  const tgToken = process.env.TELEGRAM_BOT_TOKEN;
  const tgChatId = process.env.TELEGRAM_CHAT_ID;

  if (!secretKey) {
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
      
      const customer = data.data.customer;
      const amount = data.data.amount;
      const currency = data.data.currency;
      const paymentDate = new Date(data.data.created_at).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" });
      
      // 🚨 SEND TELEGRAM MESSAGE (WITH DUPLICATE PROTECTION) 🚨
      if (tgToken && tgChatId) {
        
        // Check if we already sent a message for this payment
        if (!processedRefs.has(txRef)) {
          try {
            const message = `
🚨 *NEW MASTERCLASS SALE!* 🎉

*Student Details:*
👤 Name: ${customer.name}
📧 Email: ${customer.email}
📱 WhatsApp: ${customer.phone_number || "Not provided"}

*Payment Details:*
💰 Amount: ${currency === "NGN" ? "₦" : "$"}${amount.toLocaleString()}
📅 Date: ${paymentDate}
🔖 Ref: ${data.data.tx_ref}
            `;

            const tgRes = await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                chat_id: tgChatId,
                text: message,
                parse_mode: "Markdown",
              }),
            });
            
            const tgData = await tgRes.json();
            
            // If successful, save the ref so we never send it again
            if (tgData.ok) {
              processedRefs.add(txRef);
              console.log("📨 Telegram message sent successfully!");
            }

          } catch (tgError) {
            console.error("❌ Telegram notification failed:", tgError);
          }
        } else {
           console.log("⚠️ Skipping Telegram: Message already sent for this ref.");
        }
      }

      return NextResponse.json({ 
        success: true, 
        name: customer.name,
        email: customer.email,
        amount: amount,
        currency: currency,
        date: data.data.created_at,
        txRef: data.data.tx_ref
      });
    } else {
      return NextResponse.json({ error: "Payment not successful" }, { status: 400 });
    }
  } catch (error) {
    console.error("❌ Verification Fetch Error:", error);
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}