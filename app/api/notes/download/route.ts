import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const { noteId, buyerId } = await req.json();

    if (!noteId || !buyerId) {
      return NextResponse.json({ error: "Missing noteId or buyerId" }, { status: 400 });
    }

    const supabaseAdmin = createAdminClient();

    // Verify buyer has paid for this note
    const { data: order } = await supabaseAdmin
      .from("orders")
      .select("id")
      .eq("buyer_id", buyerId)
      .eq("note_id", noteId)
      .eq("status", "paid")
      .maybeSingle();

    if (!order) {
      return NextResponse.json({ error: "Access denied. Purchase required." }, { status: 403 });
    }

    // Fetch private PDF path
    const { data: note } = await supabaseAdmin
      .from("notes")
      .select("pdf_path")
      .eq("id", noteId)
      .single();

    if (!note?.pdf_path) {
      return NextResponse.json({ error: "PDF not found" }, { status: 404 });
    }

    // Generate 60-second signed download link
    const { data: signed, error: signErr } = await supabaseAdmin.storage
      .from("pannay-pdfs")
      .createSignedUrl(note.pdf_path, 60);

    if (signErr || !signed?.signedUrl) {
      return NextResponse.json({ error: "Could not generate download link" }, { status: 500 });
    }

    return NextResponse.json({ url: signed.signedUrl });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Server error" }, { status: 500 });
  }
}
