import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return NextResponse.json(
      { connected: false, message: "Environment variables missing" },
      { status: 500 }
    );
  }

  const supabase = createClient(url, key);

  const { error } = await supabase
    .from("products")
    .select("id")
    .eq("active", true)
    .limit(1);

  if (error) {
    return NextResponse.json(
      { connected: false, message: "Database query failed" },
      { status: 500 }
    );
  }

  return NextResponse.json({
    connected: true,
    message: "Supabase connection successful"
  });
}
