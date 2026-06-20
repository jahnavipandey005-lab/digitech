import { headers } from "next/headers"
import { NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import { createAdminClient } from "@/lib/supabase/server"

export async function POST(req: Request) {
  const body = await req.text()
  const headerList = await headers()
  const signature = headerList.get("Stripe-Signature") as string

  let event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  const supabase = await createAdminClient()

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as any

    const userId = session.metadata.userId
    const tier = session.metadata.tier
    const charityId = session.metadata.charityId
    const charityPercentage = session.metadata.charityPercentage

    if (!userId) return NextResponse.json({ error: "No user ID" }, { status: 400 })

    // Update profile subscription status
    const endDate = new Date()
    if (tier === "yearly") {
      endDate.setFullYear(endDate.getFullYear() + 1)
    } else {
      endDate.setMonth(endDate.getMonth() + 1)
    }

    await supabase
      .from("profiles")
      .update({
        subscription_status: "active",
        subscription_tier: tier,
        subscription_end_date: endDate.toISOString(),
      })
      .eq("id", userId)

    // Insert payment record
    const amountPaid = session.amount_total ? session.amount_total / 100 : 0
    const donationAmount = (amountPaid * Number(charityPercentage)) / 100

    await supabase.from("payments").insert({
      user_id: userId,
      stripe_payment_intent_id: session.payment_intent,
      amount: amountPaid,
      subscription_tier: tier,
      charity_id: charityId || null,
      charity_donation_amount: donationAmount,
    })
    
    // Update charity total donations
    if (charityId) {
       // Using an RPC call or simple select + update for simplicity since we don't have RPC
       const { data: charity } = await supabase.from("charities").select("total_donations").eq("id", charityId).single()
       if (charity) {
         await supabase.from("charities").update({
           total_donations: Number(charity.total_donations) + donationAmount
         }).eq("id", charityId)
       }
    }
  }

  if (event.type === "invoice.payment_failed") {
    const invoice = event.data.object as any
    const customerEmail = invoice.customer_email
    
    if (customerEmail) {
      const { data: profile } = await supabase.from("profiles").select("id").eq("email", customerEmail).single()
      if (profile) {
        await supabase
          .from("profiles")
          .update({ subscription_status: "past_due" })
          .eq("id", profile.id)
      }
    }
  }

  return NextResponse.json({ received: true })
}
