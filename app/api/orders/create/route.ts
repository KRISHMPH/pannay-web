import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { createAdminClient } from "@/lib/supabase";

const razorpay = new Razorpay({
  key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export async function POST(req: Request) {
  try {
    const { noteId, buyerId } = await req.json();

    if (!noteId || !buyerId) {
      return NextResponse.json({ error: "Missing noteId or buyerId" }, { status: 400 });
    }

    const supabaseAdmin = createAdminClient();

    // Fetch real price from database (never trust client price)
    const { data: note, error: noteErr } = await supabaseAdmin
      .from("notes")
      .select("id, price, status")
      .eq("id", noteId)
      .eq("status", "approved")
      .single();

    if (noteErr || !note) {
      return NextResponse.json({ error: "Note not found" }, { status: 404 });
    }

    const amountPaise = note.price * 100;
    const sellerEarning = Math.round(note.price * 0.8);
    const platformFee = note.price - sellerEarning;

    // Create Razorpay order
    const rzpOrder = await razorpay.orders.create({
      amount: amountPaise,
      currency: "INR",
      receipt: `pn_${Date.now()}`,
    });

    // Save order in Supabase
    const { error: orderErr } = await supabaseAdmin.from("orders").insert({
      buyer_id: buyerId,
      note_id: note.id,
      amount: note.price,
      seller_earning: sellerEarning,
      platform_fee: platformFee,
      razorpay_order_id: rzpOrder.id,
      status: "created",
    });

    if (orderErr) {
      return NextResponse.json({ error: orderErr.message }, { status: 500 });
    }

    return NextResponse.json({
      orderId: rzpOrder.id,
      amount: amountPaise,
      currency: "INR",
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Server error" }, { status: 500 });
  }
}
