"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function simulateDraw(formData: FormData) {
  const drawType = formData.get("drawType") as 'random' | 'algorithmic'
  const jackpotAmount = Number(formData.get("jackpotAmount"))
  const supabase = await createClient()

  // 1. Get active users with exactly 5 scores
  // Note: Since Supabase JS doesn't easily let us group by user_id and filter by count=5, 
  // we'll fetch active users and their scores, then filter in memory for simplicity.
  // In a real huge app, this would be an RPC or materialized view.
  
  const { data: usersData, error: fetchError } = await supabase
    .from("profiles")
    .select(`
      id, 
      subscription_status,
      scores ( id, score_value )
    `)

  if (fetchError || !usersData) {
    console.error("Fetch users error:", fetchError)
    return { error: fetchError?.message || "Failed to fetch users" }
  }

  const eligibleUsers = usersData.filter(u => u.scores && u.scores.length === 5)
  
  // 2. Generate Winning Numbers
  let winningNumbers: number[] = []
  
  if (drawType === 'random') {
    while(winningNumbers.length < 5) {
      const r = Math.floor(Math.random() * 45) + 1
      if(winningNumbers.indexOf(r) === -1) winningNumbers.push(r)
    }
  } else {
    // Algorithmic: Count frequency
    const freq: Record<number, number> = {}
    eligibleUsers.forEach(u => {
      u.scores.forEach(s => {
        freq[s.score_value] = (freq[s.score_value] || 0) + 1
      })
    })
    
    // Create weighted array
    const weightedArray: number[] = []
    for (let i = 1; i <= 45; i++) {
      const count = freq[i] || 1 // Base weight 1
      for (let j = 0; j < count; j++) weightedArray.push(i)
    }
    
    while(winningNumbers.length < 5) {
      const idx = Math.floor(Math.random() * weightedArray.length)
      const num = weightedArray[idx]
      if (!winningNumbers.includes(num)) winningNumbers.push(num)
    }
  }
  
  // Sort winning numbers
  winningNumbers.sort((a,b) => a-b)

  // 3. Find Winners
  const winners: { userId: string, matchCount: number, scoreIds: string[] }[] = []
  
  eligibleUsers.forEach(u => {
    const userNums = u.scores.map(s => s.score_value)
    let matchCount = 0
    userNums.forEach(n => {
      if (winningNumbers.includes(n)) matchCount++
    })
    
    if (matchCount >= 3) {
      winners.push({
        userId: u.id,
        matchCount,
        scoreIds: u.scores.map(s => s.id)
      })
    }
  })

  // 4. Calculate Prizes
  const match5Count = winners.filter(w => w.matchCount === 5).length
  const match4Count = winners.filter(w => w.matchCount === 4).length
  const match3Count = winners.filter(w => w.matchCount === 3).length
  
  const pool5 = jackpotAmount * 0.40
  const pool4 = jackpotAmount * 0.35
  const pool3 = jackpotAmount * 0.25
  
  const payout5 = match5Count > 0 ? pool5 / match5Count : 0
  const payout4 = match4Count > 0 ? pool4 / match4Count : 0
  const payout3 = match3Count > 0 ? pool3 / match3Count : 0

  // 5. Save Draw as Draft/Simulated
  const { data: drawData, error: drawError } = await supabase
    .from("draws")
    .insert({
      draw_date: new Date().toISOString(),
      draw_type: drawType,
      status: 'simulated',
      winning_numbers: winningNumbers,
      jackpot_amount: jackpotAmount,
      total_prize_pool: jackpotAmount // simplified
    })
    .select()
    .single()

  if (drawError || !drawData) return { error: drawError?.message || "Failed to create draw" }

  // 6. Save Draw Entries
  const entries = eligibleUsers.map(u => {
    const winData = winners.find(w => w.userId === u.id)
    return {
      draw_id: drawData.id,
      user_id: u.id,
      score_ids: u.scores.map(s => s.id),
      is_winner: !!winData,
      match_type: winData ? winData.matchCount : null
    }
  })
  
  if (entries.length > 0) {
    await supabase.from("draw_entries").insert(entries)
  }

  // 7. Save Winnings (Pending)
  const winningsRecords = winners.map(w => {
    let amount = 0
    if (w.matchCount === 5) amount = payout5
    if (w.matchCount === 4) amount = payout4
    if (w.matchCount === 3) amount = payout3
    
    return {
      user_id: w.userId,
      draw_id: drawData.id,
      amount,
      match_type: w.matchCount,
      status: 'pending'
    }
  })

  if (winningsRecords.length > 0) {
    await supabase.from("winnings").insert(winningsRecords)
  }

  revalidatePath("/admin/draws")
  return { success: true, drawId: drawData.id }
}

export async function publishDraw(drawId: string) {
  const supabase = await createClient()
  
  const { error } = await supabase
    .from("draws")
    .update({ status: 'published' })
    .eq("id", drawId)

  if (error) return { error: error.message }
  
  revalidatePath("/admin/draws")
  return { success: true }
}
