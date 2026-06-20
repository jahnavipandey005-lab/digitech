"use server"

import { createAdminClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function updateUserAdmin(formData: FormData) {
  const userId = formData.get("userId") as string
  const fullName = formData.get("fullName") as string
  const subscriptionStatus = formData.get("subscriptionStatus") as string
  const subscriptionTier = formData.get("subscriptionTier") as string
  const isAdmin = formData.get("isAdmin") === "true"

  const adminSupabase = await createAdminClient()

  const { error } = await adminSupabase
    .from("profiles")
    .update({
      full_name: fullName,
      subscription_status: subscriptionStatus,
      subscription_tier: subscriptionTier,
      is_admin: isAdmin
    })
    .eq("id", userId)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/admin/users")
  return { success: true }
}

export async function assignFakeWin(userId: string) {
  const adminSupabase = await createAdminClient()

  let { data: draw } = await adminSupabase.from("draws").select("id").limit(1).single()
  
  if (!draw) {
    const { data: newDraw, error: createError } = await adminSupabase.from("draws").insert({
      draw_date: new Date().toISOString(),
      draw_type: 'random',
      status: 'published',
      winning_numbers: [1, 2, 3, 4, 5],
      jackpot_amount: 50000,
      total_prize_pool: 50000
    }).select("id").single()
    
    if (createError) return { error: createError.message }
    draw = newDraw
  }

  // Insert a fake win
  const { error } = await adminSupabase.from("winnings").insert({
    user_id: userId,
    draw_id: draw?.id,
    amount: 50000,
    match_type: 5,
    status: 'paid'
  })

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/admin/users")
  revalidatePath("/admin")
  revalidatePath("/dashboard")
  return { success: true }
}

