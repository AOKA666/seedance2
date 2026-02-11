import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.SUPABASE_URL
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

const supabase =
  supabaseUrl && supabaseServiceRoleKey
    ? createClient(supabaseUrl, supabaseServiceRoleKey, {
        auth: { autoRefreshToken: false, persistSession: false },
      })
    : null

export async function POST(request: Request) {
  if (!supabase) {
    return NextResponse.json(
      { error: "Server is not configured for waitlist submissions." },
      { status: 500 },
    )
  }

  try {
    const { email } = await request.json()
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : ""

    if (!normalizedEmail) {
      return NextResponse.json({ error: "Email is required." }, { status: 400 })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(normalizedEmail)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 })
    }

    const { error } = await supabase.from("waitlist").insert({
      email: normalizedEmail,
      source: "seedance_cta_modal",
    })

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json({ success: false, error: "Email already exists." }, { status: 409 })
      }
      console.error("[subscribe] supabase error", error)
      return NextResponse.json(
        { success: false, error: error.message || "Unable to save email right now." },
        { status: 500 },
      )
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error("[subscribe] error", err)
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 })
  }
}
