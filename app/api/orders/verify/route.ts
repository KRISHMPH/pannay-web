import { NextResponse } from "next/server";
import crypto from "crypto";
import { createAdminClient } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await req.json();

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json({ error: "Missing payment details" }, { status: 400 });
    }

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
    }

    const supabaseAdmin = createAdminClient();

    // Mark order as paid
    const { data: order, error: updateErr } = await supabaseAdmin
      .from("orders")
      .update({
        razorpay_payment_id,
        status: "paid",
      })
      .eq("razorpay_order_id", razorpay_order_id)
      .select("id, note_id")
      .single();

    if (updateErr || !order) {
      return NextResponse.json({ error: "Order update failed" }, { status: 500 });
    }

    return NextResponse.json({ success: true, noteId: order.note_id });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Verification error" }, { status: 500 });
  }
}
