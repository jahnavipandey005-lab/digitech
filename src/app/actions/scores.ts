"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function addScore(formData: FormData) {
  const scoreValue = parseInt(formData.get("scoreValue") as string)
  const scoreDate = formData.get("scoreDate") as string

  if (scoreValue < 1 || scoreValue > 45) {
    return { error: "Score must be between 1 and 45" }
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return { error: "Not authenticated" }

  // Check for duplicate date
  const { data: existingDate } = await supabase
    .from("scores")
    .select("id")
    .eq("user_id", user.id)
    .eq("score_date", scoreDate)
    .single()

  if (existingDate) {
    return { error: "You already have a score logged for this date" }
  }

  // Insert the new score
  const { error: insertError } = await supabase
    .from("scores")
    .insert({
      user_id: user.id,
      score_value: scoreValue,
      score_date: scoreDate,
    })

  if (insertError) {
    return { error: insertError.message }
  }

  // Enforce latest 5 scores limit
  // Get all scores ordered by date descending
  const { data: allScores } = await supabase
    .from("scores")
    .select("id")
    .eq("user_id", user.id)
    .order("score_date", { ascending: false })

  if (allScores && allScores.length > 5) {
    // Delete all scores after the first 5
    const idsToDelete = allScores.slice(5).map(s => s.id)
    await supabase
      .from("scores")
      .delete()
      .in("id", idsToDelete)
  }

  revalidatePath("/dashboard")
  revalidatePath("/dashboard/scores")
  return { success: true }
}

export async function deleteScore(id: string) {
  const supabase = await createClient()
  
  const { error } = await supabase
    .from("scores")
    .delete()
    .eq("id", id)

  if (error) return { error: error.message }
  
  revalidatePath("/dashboard")
  revalidatePath("/dashboard/scores")
  return { success: true }
}
