"use server"

import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export async function login(formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string
  const supabase = await createClient()

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return { error: error.message }
  }

  return { success: true }
}

export async function signup(formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string
  const fullName = formData.get("fullName") as string
  const charityId = formData.get("charityId") as string
  const charityPercentage = formData.get("charityPercentage") as string
  
  const supabase = await createClient()

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/login`
    }
  })

  if (error) {
    return { error: error.message }
  }

  if (data.user && charityId) {
    // The trigger 'on_auth_user_created' creates the profile. Wait slightly to ensure it exists.
    await new Promise(r => setTimeout(r, 1000))
    const { createAdminClient } = await import("@/lib/supabase/server")
    const adminSupabase = await createAdminClient()
    await adminSupabase.from("profiles").update({
      charity_id: charityId !== 'temp-id' ? charityId : null,
      charity_percentage: Number(charityPercentage)
    }).eq("id", data.user.id)
  }

  return { success: true }
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect("/login")
}
